"""Import only public story fields from a reviewed episode."""
import json, sys, tempfile, re
from pathlib import Path
from datetime import date

def convert_image(src, dest):
    """Convert art PNG to the article JPEG.

    Crop to the player-visible window first: rows [0.1484375*W, 0.9296875*W]
    of the source (1024-wide art: rows 152-952; 1254-wide: rows 186-1166).
    That band is verified 100% real picture; the stretched fill above and
    below it shows as a blurry band on article pages, which display the
    whole image (seen 2026-12-27 on the baboon story). Then fit within
    1200px and save JPEG quality 82, 4:4:4. Pillow is required: sips cannot
    express this crop, so a sips fallback would silently bring the blur back.
    """
    try:
        from PIL import Image
    except ImportError:
        raise RuntimeError('文章圖裁切需要 Pillow，請 pip install Pillow 後再跑')
    im = Image.open(src).convert('RGB')
    w, h = im.size
    top = int(0.1484375 * w)
    bottom = min(int(0.9296875 * w), h)
    im = im.crop((0, top, w, bottom))
    im.thumbnail((1200, 1200), Image.LANCZOS)
    im.save(dest, 'JPEG', quality=82, subsampling=0)
    return im.size


folder = Path(__file__).resolve().parent
repo = Path(sys.argv[1]).resolve()
day = date.fromisoformat(sys.argv[2]).isoformat()
episode = repo/'episodes'/day
issue = json.loads((episode/'issue.json').read_text())
extras = episode/'web.json'
edits = json.loads(Path(sys.argv[3]).read_text()) if len(sys.argv)>3 else json.loads(extras.read_text()) if extras.exists() else {}
if issue['date'] != day or len(issue['stories']) != 3:
    raise ValueError('請核對日期和三則故事')
assets = folder.parents[1]/'assets/listen'
assets.mkdir(parents=True,exist_ok=True)
records = []
with tempfile.TemporaryDirectory(dir=folder) as tmp:
    for i,story in enumerate(issue['stories'],1):
        art = story['art']
        if not re.fullmatch(r'[\w.-]+\.png',art):
            raise ValueError(art)
        web = edits.get(art,story.get('web',{}))
        record = {key:story[key] for key in ['title','question','source_url','source_name','published']}
        for key in ['topic','seo_title','primary_keyword','tags','short_answer','image_alt']:
            record[key] = web[key] if key in web else story[key]
        words=web.get('taigi')
        if not isinstance(words,list) or len(words)!=3 or any(
            not isinstance(w,list) or len(w)!=4 or
            not all(isinstance(t,str) and t.strip() for t in w[:3]) or
            type(w[3]) is not int or w[3]<=0 for w in words) or len({w[3] for w in words})!=3:
            raise ValueError(art+' 需三個已核音及查辭典的詞彙')
        record['taigi']=words
        record['tell']=web['tell'].strip()
        record['ask']=web['ask'].strip()
        record['paragraphs'] = web.get('paragraphs',[story['news'],story['knowledge']])
        record['description'] = web.get('summary',record['short_answer'])
        if not re.match(r'^https://[^/]+/',record['source_url']) or not all(record.values()):
            raise ValueError(art)
        image = Path(tmp)/f'{day}-{i}.jpg'
        record['width'], record['height'] = convert_image(repo/'dist/client'/art, image)
        records.append(record)
    for image in Path(tmp).glob('*.jpg'):
        image.replace(assets/image.name)
    data = Path(tmp)/(day+'.json')
    data.write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
    data.replace(folder/data.name)

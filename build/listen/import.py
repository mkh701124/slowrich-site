"""Import only public story fields from a reviewed episode."""
import json, sys, subprocess, tempfile, re
from pathlib import Path
from datetime import date

def convert_image(src, dest):
    """Convert art PNG to JPEG (max 1200px, quality 82), same output as sips.

    Prefer Pillow (works on Linux and macOS); fall back to sips on macOS
    when Pillow is unavailable. Verified 2026-12-27: Pillow output matches
    sips output (PSNR 37-39 dB, same 1200px dimensions, visually identical)
    on the 12/26 art, so daily publishing no longer needs a Mac.
    """
    try:
        from PIL import Image
    except ImportError:
        Image = None
    if Image is not None:
        im = Image.open(src).convert('RGB')
        im.thumbnail((1200, 1200), Image.LANCZOS)
        im.save(dest, 'JPEG', quality=82, subsampling=0)
        return im.size
    subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', '1200', src, '--out', dest], check=True, stdout=subprocess.DEVNULL)
    info = subprocess.check_output(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', dest], text=True)
    return tuple(map(int, re.findall(r'pixel\w+: (\d+)', info)))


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

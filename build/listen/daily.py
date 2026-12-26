"""Build in isolation so unrelated generated pages remain untouched."""
import shutil, subprocess, sys, tempfile
from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parents[1]
with tempfile.TemporaryDirectory() as tmp:
    stage = Path(tmp)/'site'
    shutil.copytree(root,stage,ignore=shutil.ignore_patterns('.git','node_modules'))
    imported = []
    if len(sys.argv)>1:
        subprocess.run([sys.executable,stage/'build/listen/import.py',*sys.argv[1:]],check=True)
        day = sys.argv[2]
        imported = [stage/'build/listen'/(day+'.json'),*(stage/'assets/listen').glob(day+'-*.jpg')]
    subprocess.run(['node','build/build.js'],cwd=stage,check=True)
    header = (root/'family/index.html').read_text().split('<head>',1)[1].split('<!-- Google tag',1)[0]
    if 'serviceWorker.register' not in header or len(header)>1500:
        raise ValueError('請檢查親子首頁的 PWA 標記')
    pages = [stage/'index.html',stage/'family/storybooks/index.html',stage/'family/index.html',*(stage/'family/listen').rglob('index.html')]
    for page in pages:
        text = page.read_text()
        if 'serviceWorker.register' not in text:
            page.write_text(text.replace('<head>\n','<head>'+header.rstrip('\n')+'\n\n',1))
    subprocess.run(['node','build/listen/test.js'],cwd=stage,check=True)
    for item in [*imported,*pages,stage/'assets/library.json',stage/'sitemap.xml']:
        target = root/item.relative_to(stage)
        target.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(item,target)

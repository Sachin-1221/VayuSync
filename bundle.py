"""Build a single-file offline demo with no additional dependencies."""
import base64
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
def data(path, mime):
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()

html = (root / 'index.html').read_text()
css = (root / 'style.css').read_text()
for path in (root / 'assets').iterdir():
    if path.suffix in ('.woff2', '.webp'):
        mime = 'font/woff2' if path.suffix == '.woff2' else 'image/webp'
        css = css.replace(f'url(assets/{path.name})', f'url({data(path, mime)})')
html = html.replace('<link rel="stylesheet" href="style.css">', f'<style>{css}</style>')
voices = {p.stem: data(p, 'audio/mpeg') for p in sorted((root / 'assets/voice').glob('*.mp3'))}
for js in ['assets/icons.js', 'engine.js', 'app.js']:
    code = (root / js).read_text()
    if js == 'app.js':
        code = 'const voices=' + json.dumps(voices) + ';\n' + code.replace(
            "'assets/voice/'+prefix+tip+'.mp3'", 'voices[prefix+tip]')
    html = html.replace(f'<script src="{js}"></script>', f'<script>{code}</script>')
licenses = '\n'.join(p.read_text() for p in sorted((root / 'assets').glob('*-LICENSE')))
html = html.replace('</body>', '<!--\n' + licenses.replace('--', '- -') + '\n-->\n</body>')
assert not re.search(r'(?:src="|url\()?assets/', html)
Path(sys.argv[1] if len(sys.argv)>1 else 'VayuSync.html').write_text(html)

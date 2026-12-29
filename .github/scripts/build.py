"""Erzeuge ausschließlich die freigegebenen statischen Portfolio-Dateien."""
from hashlib import sha256
from pathlib import Path
import shutil

source = Path('site')
out = Path('_site')
out.mkdir()
html = (source / 'index.html').read_text(encoding='utf-8')
for name in ['content.js', 'app.js', 'style.css']:
    data = (source / name).read_bytes()
    version = sha256(data).hexdigest()[:20]
    path = Path(name)
    asset = f'{path.stem}.{version}{path.suffix}'
    if html.count(f'"{name}"') != 1:
        raise ValueError(f'Unerwarteter Verweis auf {name}')
    html = html.replace(f'"{name}"', f'"{asset}"')
    (out / asset).write_bytes(data)
    # Bereits gecachte HTML-Dokumente verwenden weiterhin die alten URLs.
    (out / name).write_bytes(data)
    print(name, asset)
(out / 'index.html').write_text(html, encoding='utf-8')
if (source / 'media').is_dir():
    shutil.copytree(source / 'media', out / 'media', ignore=shutil.ignore_patterns('.*'))

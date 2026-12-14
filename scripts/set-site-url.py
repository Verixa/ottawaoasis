"""Update search/share metadata after configuring a custom domain on Pages."""
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

ROOT=Path(__file__).resolve().parents[1]
if len(sys.argv)!=2:
    raise SystemExit('Usage: python scripts/set-site-url.py https://ottawaoasis.verixa.ca/')
target=sys.argv[1].rstrip('/')+'/'
url=urlsplit(target)
if url.scheme!='https' or not url.hostname or url.username or url.password or url.query or url.fragment:
    raise SystemExit('Provide a plain HTTPS site URL without credentials, query parameters or fragments.')
html=(ROOT/'index.html').read_text(encoding='utf-8')
current=re.search(r'<link rel="canonical" href="([^"]+)"',html).group(1)
for name in ['index.html','sitemap.xml','robots.txt']:
    path=ROOT/name
    path.write_text(path.read_text(encoding='utf-8').replace(current,target),encoding='utf-8')
print(f'Updated canonical, social, schema and sitemap URLs: {current} -> {target}')

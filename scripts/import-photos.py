"""Download the owner's public listing photos; raw listing state stays local."""
import concurrent.futures
import html
import json
from pathlib import Path
import re
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
source = (ROOT / '.local/listing.html').read_text(encoding='utf-8')
scripts = re.findall(r'<script[^>]*>(.*?)</script>', source, re.S)
data = next(json.loads(s) for s in scripts if s.startswith('{"niobeClientData'))
(ROOT / '.local/niobe.json').write_text(json.dumps(data, indent=2), encoding='utf-8')
photos = {}

def walk(value):
    if isinstance(value, dict):
        image_url = value.get('uri', value.get('baseUrl', ''))
        if isinstance(image_url, str) and 'muscache.com/im/pictures' in image_url:
            url = html.unescape(image_url).split('?')[0]
            caption = value.get('caption') or ''
            photos.setdefault(url, {'url': url, 'caption': caption})
        for item in value.values():
            walk(item)
    elif isinstance(value, list):
        for item in value:
            walk(item)

walk(data)
items = list(photos.values())
for i, item in enumerate(items):
    item['file'] = f'assets/photo-{i+1:02d}.jpg'
    print(i+1, item['caption'])
(ROOT / '.local/photo-index.json').write_text(json.dumps(items, indent=2), encoding='utf-8')

def download(item):
    target = ROOT / item['file']
    if not target.exists():
        req = urllib.request.Request(item['url'] + '?im_w=1440', headers={'User-Agent': 'Mozilla/5.0'})
        target.write_bytes(urllib.request.urlopen(req, timeout=45).read())
    return target.name, target.stat().st_size

with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    for name, size in pool.map(download, items):
        print(name, size)

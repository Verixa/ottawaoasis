"""Dependency-free structural checks for the published static site."""
from html.parser import HTMLParser
import json
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
class Check(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids=set(); self.anchors=[]; self.local=[]; self.forms=[]
    def handle_starttag(self,tag,attributes):
        a=dict(attributes)
        if 'id' in a:
            assert a['id'] not in self.ids, f'Duplicate ID: {a["id"]}'
            self.ids.add(a['id'])
        if tag=='img': assert 'alt' in a, 'Missing image alt attribute'
        if tag=='form': self.forms.append(a)
        for key in ['src','href']:
            value=a.get(key,'')
            if value.startswith('#') and len(value)>1: self.anchors.append(value[1:])
            elif value and not value.startswith(('http:','https:','mailto:','data:','#')): self.local.append(value)

html=(ROOT/'index.html').read_text(encoding='utf-8')
parser=Check(); parser.feed(html)
for anchor in parser.anchors: assert anchor in parser.ids, f'Missing anchor: {anchor}'
for path in parser.local: assert (ROOT/path).is_file(), f'Missing asset: {path}'
for form in parser.forms: assert form.get('method')=='dialog', 'Forms must not make a native GET/POST request'
data=json.loads((ROOT/'assets/property.json').read_text(encoding='utf-8'))
assert len(data['photos'])==31
for photo in data['photos']:
    assert (ROOT/photo['file']).stat().st_size>1000
    assert photo['caption']
assert sum(len(g['items']) for g in data['amenities'])==65
ET.parse(ROOT/'sitemap.xml')
assert (ROOT/'.nojekyll').is_file()
assert 'STR-830-322' in html and 'Maximum 9 overnight guests' in html
assert 'markoueis@gmail.com' not in html
print(f'PASS: {len(parser.ids)} unique IDs, internal anchors, local assets, safe forms, 31 photos, 65 amenities, sitemap and permit.')

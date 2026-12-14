"""Dependency-free structural checks for the published static site."""
from html.parser import HTMLParser
import json
import re
from pathlib import Path
import xml.etree.ElementTree as ET
from urllib.parse import parse_qs, urlsplit

ROOT=Path(__file__).resolve().parents[1]
class Check(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids=set(); self.anchors=[]; self.local=[]; self.forms=[]; self.maps=[]
    def handle_starttag(self,tag,attributes):
        a=dict(attributes)
        if 'id' in a:
            assert a['id'] not in self.ids, f'Duplicate ID: {a["id"]}'
            self.ids.add(a['id'])
        if tag=='img': assert 'alt' in a, 'Missing image alt attribute'
        if tag=='form': self.forms.append(a)
        if tag=='iframe': self.maps.append(a)
        for key in ['src','href']:
            value=a.get(key,'')
            if value.startswith('#') and len(value)>1: self.anchors.append(value[1:])
            elif value and not value.startswith(('http:','https:','mailto:','data:','#')): self.local.append(urlsplit(value).path)

html=(ROOT/'index.html').read_text(encoding='utf-8')
parser=Check(); parser.feed(html)
for anchor in parser.anchors: assert anchor in parser.ids, f'Missing anchor: {anchor}'
for path in parser.local: assert (ROOT/path).is_file(), f'Missing asset: {path}'
assert not parser.forms, 'The contact dialog should have no forms'
assert 'type="date"' not in html and '<select' not in html and '<textarea' not in html
assert 'contact-dialog' in parser.ids and 'Show our contact info' in html
data=json.loads((ROOT/'assets/property.json').read_text(encoding='utf-8'))
assert len(data['photos'])==31
for photo in data['photos']:
    assert (ROOT/photo['file']).stat().st_size>1000
    assert photo['caption']
summary=json.loads((ROOT/'content/summary.json').read_text(encoding='utf-8'))
assert len(data['highlights'])==6
assert data['highlights']==summary['highlights']
assert 'amenities' not in data and 'not_included' not in data
assert not re.search(r'\bpool\b|price\s+negotiable',html+json.dumps(data)+json.dumps(summary),re.I)
class PlainText(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.parts=[]
    def handle_data(self, value): self.parts.append(value)
    def handle_starttag(self, tag, attrs):
        if tag=='br': self.parts.append(' ')
for field in ['description','home_note','neighborhood','contact']:
    match=re.search(r'<p data-summary-text="'+field+r'">(.*?)</p>',html,re.S)
    assert match, f'Missing summary section: {field}'
    text=PlainText(); text.feed(match.group(1))
    assert ' '.join(''.join(text.parts).split())==' '.join(summary[field].split()), f'Summary differs from approved content: {field}'
listing=json.loads((ROOT/'content/listing.json').read_text(encoding='utf-8'))
for summary_key,listing_key in [('description','description'),('home_note','the_space'),('neighborhood','neighborhood')]:
    assert summary[summary_key]==listing[listing_key], f'Original wording changed: {listing_key}'
for field in ['guest_access','additional_rules','host_bio','getting_around']:
    match=re.search(r'<div data-listing-text="'+field+r'">(.*?)</div>',html,re.S)
    assert match, f'Missing original text: {field}'
    paragraphs=re.findall(r'<p>(.*?)</p>',match.group(1),re.S)
    text=PlainText()
    for paragraph in paragraphs: text.feed(paragraph+' ')
    assert ' '.join(''.join(text.parts).split())==' '.join(listing[field].split()), f'Original wording differs: {field}'
assert not re.search(r'\bpool\b|price\s+negotiable',json.dumps(listing),re.I)
assert len(parser.maps)==1
frame=parser.maps[0]
assert frame['title'] and frame['aria-describedby'] in parser.ids
assert frame['loading']=='lazy' and 'allowfullscreen' in frame
assert frame['referrerpolicy']=='strict-origin-when-cross-origin'
src=urlsplit(frame['src'])
assert (src.scheme,src.netloc,src.path)==('https','www.google.com','/maps/embed')
payload,=parse_qs(src.query)['pb']
# Only the selected Google neighbourhood is approved for public display.
assert re.findall(r'!1s(0x[^!]+)!2s([^!]+)',payload)==[
    ('0x4cce061fec9770e5:0x76fbd5aae83d75de','Riverside Park South, Ottawa, ON K1V 8K6')]
assert 'https://policies.google.com/privacy' in html and 'OpenStreetMap' not in html
assert 'postalCode' not in html, 'Do not publish a full postcode in structured data'
assert 'amenities-dialog' not in html
ET.parse(ROOT/'sitemap.xml')
assert (ROOT/'.nojekyll').is_file()
assert 'Registration Details' not in html
assert 'ottawa oasis' not in html and html.count('>Ottawa Oasis<span') == 2
assert 'STR-830-322' in html.split('<body>')[1] and 'Maximum 9 overnight guests' in html
assert 'facebook.com/' not in html
assert f'<title>{summary["title"]}</title>' in html and f'<h1>{summary["title"]}</h1>' in html
assert f'property="og:title" content="{summary["title"]}"' in html
assert re.findall(r'<script src="([^"?]+)(?:\?[^"]+)?" defer>', html) == ['contact.js', 'app.js']
assert (ROOT/'assets/contact.dat').stat().st_size > 28
assert {'contact-links','reveal-contact','contact-error'} <= parser.ids
assert 'name="website" autocomplete="off" tabindex="-1"' in html
assert not re.search(r'(?:mailto|tel):',html,re.I)
sources = html + ''.join((ROOT/name).read_text(encoding='utf-8') for name in
    ['contact.js','app.js','assets/property.json','content/summary.json','scripts/pack-contact.mjs'])
assert not re.search(r'[\w.+-]+@[\w.-]+\.[a-z]{2,}',sources,re.I), 'Remove literal email addresses'
assert not re.search(r'(?<!\d)(?:\+?1[ .-]?)?\(?[2-9]\d{2}\)?[ .-]?[2-9]\d{2}[ .-]?\d{4}(?!\d)',sources), 'Remove literal phone numbers'
assert not re.search(r'facebook\.com/[a-zA-Z0-9.]',sources), 'Keep the profile behind the reveal button'
assert 'atob(' not in sources
print(f'PASS: concise summary, six highlights, removed excluded copy, {len(parser.ids)} unique IDs, anchors, assets, form-free contact, 31 photos, map, sitemap and permit.')

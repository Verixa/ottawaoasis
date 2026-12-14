"""Prepare public data without rewriting the owner's listing text."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
listing = json.loads((ROOT / 'content/listing.json').read_text(encoding='utf-8'))
photos = json.loads((ROOT / '.local/photo-index.json').read_text(encoding='utf-8'))
for i, photo in enumerate(photos, 1):
    caption = photo['caption']
    if isinstance(caption, dict):
        caption = caption.get('user', {}).get('localizedString', '')
    photo['caption'] = caption or f'Photo {i}'
    del photo['url']
amenities = listing['amenities']
public = {'name':'Ottawa Oasis','photos':photos,'amenities':amenities,'not_included':listing['not_included']}
(ROOT / 'assets/property.json').write_text(json.dumps(public,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Prepared {len(photos)} photos and {sum(len(g["items"]) for g in amenities)} amenities')

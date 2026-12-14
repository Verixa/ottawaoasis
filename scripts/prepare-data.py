"""Prepare public property content from the owner's saved listing and photos."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
listing = json.loads((ROOT.parent / 'listings/22389523/listing.json').read_text(encoding='utf-8'))
photos = json.loads((ROOT / '.local/photo-index.json').read_text(encoding='utf-8'))
fallbacks = {1:'Renovated kitchen with island seating',2:'Open-plan kitchen and dining space',4:'Kitchen with stainless steel appliances'}
for i, photo in enumerate(photos, 1):
    caption = photo['caption']
    if isinstance(caption, dict):
        caption = caption.get('user', {}).get('localizedString', '')
    photo['caption'] = caption or fallbacks.get(i, 'Ottawa Oasis family home')
    del photo['url']
amenities = listing['amenities']['categories']
for group in amenities:
    for item in group['items']:
        if item['name'] == 'Single level home':
            item['name'] = 'Main-floor bedrooms and living spaces'
            item['description'] = 'An additional bedroom and living area are downstairs, accessed by stairs.'
        if item['name'].startswith('Private outdoor pool'):
            item['name'] = 'Private heated outdoor pool'
            item['description'] = 'Seasonal, with a pool cover. Please confirm opening dates with your hosts.'
public = {'name':'Ottawa Oasis','photos':photos,'amenities':amenities}
(ROOT / 'assets/property.json').write_text(json.dumps(public,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Prepared {len(photos)} photos and {sum(len(g["items"]) for g in amenities)} amenities')

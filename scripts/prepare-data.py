"""Prepare gallery data and the owner's selected website highlights."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
summary = json.loads((ROOT / 'content/summary.json').read_text(encoding='utf-8'))
photos = json.loads((ROOT / '.local/photo-index.json').read_text(encoding='utf-8'))
for i, photo in enumerate(photos, 1):
    caption = photo['caption']
    if isinstance(caption, dict):
        caption = caption.get('user', {}).get('localizedString', '')
    photo['caption'] = caption or f'Photo {i}'
    del photo['url']
public = {'name':'Ottawa Oasis','photos':photos,'highlights':summary['highlights']}
(ROOT / 'assets/property.json').write_text(json.dumps(public,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Prepared {len(photos)} photos and {len(summary["highlights"])} highlights')

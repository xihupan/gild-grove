#!/usr/bin/env python3
"""Prepare a review overlay only after the actual black main photo is supplied."""
import argparse
from datetime import date
import hashlib
import html
import json
from pathlib import Path
import re
from PIL import Image, ImageOps

DRAFT = Path(__file__).resolve().parent
ROOT = DRAFT.parent.parent
SLUG = 'jesus-cross-projection-light'
URL = 'https://www.gildngrove.com/products/' + SLUG
ASSET_URL = '/assets/products/' + SLUG + '/'


def picture(entries, eager=False):
    largest = entries[-1]
    webp = ', '.join(ASSET_URL + row['webp'] + f' {row["width"]}w' for row in entries)
    jpg = ', '.join(ASSET_URL + row['jpg'] + f' {row["width"]}w' for row in entries)
    sizes = '(max-width: 680px) calc(100vw - 32px), 560px' if eager else '(max-width: 680px) 45vw, 380px'
    loading = 'fetchpriority="high"' if eager else 'loading="lazy"'
    return (f'<picture><source type="image/webp" srcset="{webp}" sizes="{sizes}">'
            f'<img src="{ASSET_URL}{largest["jpg"]}" srcset="{jpg}" sizes="{sizes}" '
            f'width="{largest["width"]}" height="{largest["height"]}" '
            'alt="Black cross projection light illuminated with a Jesus-shaped wall shadow" '
            f'decoding="async" {loading} style="object-fit:contain"></picture>')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--main-photo', type=Path, required=True)
    parser.add_argument('--confirm-matching-black-product', action='store_true', required=True,
                        help='Use only after verifying this is the actual supplied black product and the user-approved projection photograph.')
    parser.add_argument('--output-dir', type=Path, required=True,
                        help='Fresh review directory outside this repository; production source is never modified.')
    args = parser.parse_args()
    if not args.main_photo.is_file():
        parser.error('The actual black main photograph is missing. No listing files were prepared.')
    output = args.output_dir.resolve()
    if output == ROOT or ROOT in output.parents:
        parser.error('Use a review directory outside the repository; do not write directly to release paths.')
    if output.exists():
        parser.error('The review output directory must not already exist.')
    with Image.open(args.main_photo) as source:
        photo = ImageOps.exif_transpose(source).convert('RGB')
    if photo.width != photo.height:
        parser.error('First make a square crop that preserves the entire black product; no automatic edge-cutting crop is applied.')

    collection_path = ROOT / 'collections/home-gift-decor.html'
    original_collection = collection_path.read_text(encoding='utf-8')
    original_sitemap = (ROOT / 'sitemap.xml').read_text(encoding='utf-8')
    if re.search(r'data-product-id=["\']' + re.escape(SLUG), original_collection):
        parser.error('The Collection already contains this product; reconcile the existing listing first.')
    if (ROOT / f'products/{SLUG}.html').exists() or URL in original_sitemap:
        parser.error('This product URL already exists; do not overwrite or create a duplicate listing.')
    marker = '</article></div><div class="catalog-empty"'
    if original_collection.count(marker) != 1:
        parser.error('Collection structure changed; review the current insertion point.')
    ld_match = re.search(r'<script type="application/ld\+json">(.*?)</script>', original_collection, re.S)
    if not ld_match:
        parser.error('Collection structured data was not found.')
    collection_ld = json.loads(ld_match.group(1))
    item_list = next(node for node in collection_ld['@graph'] if node.get('@type') == 'ItemList')
    count = len(re.findall(r'<article\b[^>]*\bclass="[^"]*\bcatalog-card\b', original_collection))
    if count != len(item_list['itemListElement']):
        parser.error('Collection card and ItemList counts differ; reconcile the current baseline first.')
    count_match = re.search(r'>(\d+) product series</p>', original_collection)
    if not count_match or int(count_match.group(1)) != count:
        parser.error('The Collection count differs from its actual cards; review before adding this product.')
    # Read and validate every prerequisite before creating an overlay.
    detail_template = (DRAFT / 'product.html.in').read_text(encoding='utf-8')
    card_template = (DRAFT / 'collection-card.html.in').read_text(encoding='utf-8')
    if '{{MAIN_PICTURE}}' not in detail_template or '{{MAIN_PICTURE}}' not in card_template:
        parser.error('Draft image insertion markers are missing.')
    homepage_hash = hashlib.sha256((ROOT / 'index.html').read_bytes()).hexdigest()

    assets = output / 'assets/products' / SLUG
    assets.mkdir(parents=True)
    widths = sorted(set([min(photo.width, 1000)] + [w for w in (320, 640) if w < photo.width and w < 1000]))
    entries = []
    for width in widths:
        scaled = photo.resize((width, width), Image.Resampling.LANCZOS) if width < photo.width else photo
        stem = f'black-cross-main-{width}'
        scaled.save(assets / (stem + '.webp'), 'WEBP', quality=86, method=6)
        scaled.save(assets / (stem + '.jpg'), 'JPEG', quality=85, optimize=True, progressive=True)
        entries.append(dict(width=width, height=width, webp=stem+'.webp', jpg=stem+'.jpg'))
    main_image = 'https://www.gildngrove.com' + ASSET_URL + entries[-1]['webp']
    detail = detail_template.replace('{{MAIN_PICTURE}}', picture(entries, eager=True)).replace('{{MAIN_IMAGE_URL}}', main_image)
    detail = detail.replace('{{MAIN_WIDTH}}', str(entries[-1]['width'])).replace('{{MAIN_HEIGHT}}', str(entries[-1]['height']))
    card = card_template.replace('{{MAIN_PICTURE}}', picture(entries))
    collection = original_collection.replace(marker, '</article>\n' + card + '</div><div class="catalog-empty"', 1)
    collection = collection.replace(count_match.group(0), f'>{count+1} product series</p>', 1)
    item_list['itemListElement'].append({'@type':'ListItem','position':count+1,'name':'Black Jesus Cross Projection Light','url':URL})
    collection = collection[:collection.index(ld_match.group(0))] + collection[collection.index(ld_match.group(0)):].replace(ld_match.group(0), '<script type="application/ld+json">'+json.dumps(collection_ld, ensure_ascii=False, indent=2)+'</script>', 1)
    today = date.today().isoformat()
    sitemap = re.sub(r'(<loc>https://www\.gildngrove\.com/collections/home-gift-decor</loc>\s*<lastmod>)[^<]+', lambda m:m.group(1)+today, original_sitemap, count=1)
    addition = f'  <url>\n    <loc>{URL}</loc>\n    <lastmod>{today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n'
    sitemap = sitemap.replace('</urlset>', addition+'</urlset>')
    if '{{' in detail or '{{' in card:
        raise ValueError('Unresolved image markers remain; overlay is not ready.')
    for relative, content in [('products/'+SLUG+'.html',detail),('collections/home-gift-decor.html',collection),('sitemap.xml',sitemap)]:
        target = output / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding='utf-8')
    manifest = {'status':'review_overlay_only_not_deployed','source_main_photo_sha256':hashlib.sha256(args.main_photo.read_bytes()).hexdigest(),'homepage_sha256_unchanged':homepage_hash,'collection_before':count,'collection_after':count+1,'images':entries,'changed_release_files':['products/'+SLUG+'.html','collections/home-gift-decor.html','sitemap.xml'],'notes':'Copy only after image review, layout verification and current-main reconciliation. No homepage or shared asset changes.'}
    (output / 'review-manifest.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
    assert hashlib.sha256((ROOT / 'index.html').read_bytes()).hexdigest() == homepage_hash
    print(json.dumps(manifest, indent=2))


if __name__ == '__main__':
    main()

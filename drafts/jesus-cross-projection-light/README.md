# Black Jesus Cross Projection Light — unpublished listing draft

The supplied version is **black**, PLA, 11 × 7 × 15 cm (L × W × H), with
battery operation and switch control. USB-C, rechargeability, battery details,
packing, MOQ, price, lead time and customization are unconfirmed.

The actual black, unlit front photograph is still missing. The supplied bronze
scene images are excluded. Warm-lit projection images need confirmation that
they show this same black SKU before inclusion. No image was recolored or redrawn.

This folder is excluded by the existing `tools/build-static.sh` allowlist.
No production Collection card, product route or Sitemap entry is added yet.
The homepage HTML, styles, script, existing products and live catalog remain
unchanged. **Do not merge a replacement bronze image or a placeholder listing.**

## Completed draft

- Detail template uses the current site's header/footer, shared styling,
  confirmed English copy, dimensions, procurement questions and breadcrumbs.
- Collection card belongs to `wall-decor` and is never added to New Arrivals.
- All product quote CTAs use `sales@gildngrove.com` with a product-specific
  subject/body. The homepage's select rejects unknown product names, so the new
  product does not depend on changing that form or its shared script.
- Quote-only WebPage / ImageObject / Breadcrumb markup follows this repository;
  no fake price, stock, Offer, Product review or rating is created.
- Preparation uses current Collection cards and ItemList positions/counts,
  preserves other products and updates only its own URL plus Collection lastmod.

## Finish after the actual main photo arrives

Review a square crop showing the entire supplied black product with the light
off and a clean, light background. Do not cut off the cross or enlarge a small
source to pretend it is high resolution. The preparer uses Pillow and accepts
that already-reviewed square image; it does not perform a blind crop.

From the repository root:

```sh
python3 drafts/jesus-cross-projection-light/prepare.py \
  --main-photo /absolute/path/to/reviewed-black-main.jpg \
  --confirm-matching-black-product \
  --output-dir /absolute/path/outside-repo/cross-review
```

This produces only an outside-repository review overlay: one product page,
the updated Collection, Sitemap, WebP/JPG responsive files and a review manifest.
It does not edit, commit, push or deploy production source. Missing photos,
duplicate product URLs, changed Collection insertion structure or conflicting
catalog counts stop preparation before creating output.

After reviewing the image and reconciling current main: copy only those release
files into a feature checkout; test 1440/390px layouts, All / Wall Decor filtering,
counts, image paths, canonical and the decoded mailto subject/body. Run the
existing inquiry regression and static build. Check `index.html`, `styles.css`
and `script.js` are byte-identical to the release baseline. Review the feature
preview, then follow the established PR and Cloudflare Pages release flow.

## Baseline

Prepared against main `9a489aef864926fcfa9b59122478dc64bf6c9704`.
Backup branch: `backup/before-black-cross-20261209-9a489ae`.
The production build is `sh tools/build-static.sh`, output `dist`.
This draft deliberately remains outside that release surface.

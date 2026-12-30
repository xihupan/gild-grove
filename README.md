# Gild & Grove V6.0 RC3

This repository serves the public catalog at https://www.gildngrove.com/.
Run both commands from the repository root.

```sh
sh tools/build-static.sh
node tests/inquiry-regression.cjs
```

Cloudflare Pages runs the shell build and serves only `dist/`. The root HTML,
scripts, styles and asset directories are the release source. Keep the
version query strings in sync when changing JS or CSS. Never deploy the private
preview archive or the repository root. The contact adapter only accepts the
canonical production origin. The tests use an offline channel and mocked fetch.

For this release, sitemap.xml contains 41 public URLs. Keep /inquiry and the
custom 404 out of the sitemap. Old removed products and the retired yarn-holder
collection return 410 via the narrowly scoped Pages handler. Verify the sitemap and page headers after release.

The previous production commit was 1e6156393277e15762c7cc0178d0723b34bb0d41.
For a rollback, use its successful production deployment or revert the release
on top of the latest reviewed branch. Historical tests under tests/legacy
belong to that older checkout. The notes below describe previous releases.

---

# Gild & Grove

Static English product showcase and wholesale inquiry website for Gild & Grove.

## Preview locally

From this directory, run:

```sh
npx --yes wrangler@4.162.0 pages dev . --port 4173 --compatibility-date 2026-11-13
```

Then open `http://localhost:4173`.

This is a local Pages preview, without a deployment. It checks the clean HTML URLs,
`.html` redirects, and the custom 404 page. A basic Python file server does not
reproduce those routing rules. There is no build step or package manifest.

The wholesale inquiry form uses the existing Formspree endpoint in `index.html`. The public inquiry email is `sales@gildngrove.com`; backend notification recipients and delivery need separate verification. The browser handles loading, success, and failure states in `script.js`, with data-use information in `privacy.html`.

Keep the endpoint and existing field names when changing form presentation. Product
URLs and legacy inquiry option values remain stable. General inquiries start with
a neutral product choice. Browser tests must intercept Formspree requests before
clicking Submit; a simulated success is not proof of email delivery.

Fonts are served locally from `assets/fonts/` with their OFL license files.
Decorative icons are inline SVG, so navigation does not require an icon CDN.

## Building block products (2026-11-18)

Three independent wholesale inquiry pages are linked from the homepage and Home & Gift Decor collection. Their primary images use the original supplied photos with responsive WebP and JPG files. The cow source is limited to 800px; the crow and otter have 1200px variants.

Material, piece count, measurements, supplied components and commercial terms require confirmation. External marketplace images and numeric claims remain outside the public source and release package. They have not been promoted to supplied-product specifications.

Product inquiry option values exactly match the three English product names. Context help follows the selected product and retains the existing tin-design guidance only for tin inquiries. No form service or recipient was changed.


## 2027 graduation keychain (2026-11-20)

The series page is `/products/2027-graduation-keychain`, with ten valid color/design
options and gold-b as the default. Public option data is in
`assets/products/graduation-keychain-2027/options.js`; the corresponding forty
400/800px WebP/JPG files are reused without upscaling. Rose-gold A/B/C/D follow
the supplied image mapping, not the lettering used by the other colors.

The homepage and Home & Gift Decor collection link to the series. Variant deep
links use `?variant=<id>` on the detail page. Inquiry links use the existing
`product` parameter plus `variant`; the optional homepage color/design picker
submits the selected color, disc text and year. Clearing/changing the product
clears irrelevant variant fields. Existing Formspree fields and endpoint remain.

Material and individual packaging are supplier-listed. The 14.6g listing does
not specify net/gross weight. Physical and package dimensions, MOQ, samples,
lead time and customization terms require confirmation. No price or stock is
asserted. Internal supplier/research evidence is excluded from public assets.

For a release, copy only root HTML, styles.css, script.js, robots.txt, sitemap.xml,
products/, collections/ and assets/ into the deployment directory. Exclude
Git data, README, internal notes, backups, preview config and QA files.

## Wholesale search pages (2026-11-25)

The five current focus products have distinct wholesale titles, descriptions,
introductions and procurement FAQs. The animal building block collection at
`/collections/animal-building-block-sets` compares the otter, Highland cow and
coffee crow designs. It is linked from the homepage, full collection and all
three animal detail pages. Existing product URLs, supplied-version boundaries,
keychain option IDs, inquiry values and the Formspree endpoint remain stable.

The current source already uses WebPage/BreadcrumbList rather than incomplete
Product markup for the cat figurines. An older Search Console Product error
does not justify inventing prices, stock or reviews.

No GA4 or GTM account identifier is configured in this source. If the owner
connects an appropriate existing `window.gtag` installation, the shared script
emits `generate_lead` only after Formspree returns a successful response. It
includes only the selected product name and valid keychain option ID, never
contact fields or message text. Email and inquiry-link clicks are separate
events and do not count as successful submissions. An absent or failing
analytics installation does not block the form. A successful HTTP response
still does not prove delivery to a notification inbox.

Pushing the production branch can trigger Cloudflare Pages. Review the feature
branch preview before merging through the established release flow.

Run `node tests/inquiry-regression.cjs` to check product/variant context,
successful and failed submissions, duplicate-submit protection and the optional
analytics events. The tests stub Formspree and analytics; they send no real
inquiries and cannot verify delivery to a notification inbox.


## Highland cow squishy (2026-11-27)

The orange Highland Cow Squishy has its own product page, a homepage New Arrivals
card and a Squishy Toys filter in the full collection. It is a separate product
from the Rose Highland Cow Building Block Set. The stable inquiry option value
is `Highland Cow Squishy`; all product CTAs use the existing `product` parameter.

Material (TPR), approximately 13 × 9 × 14 cm dimensions, ages 14+ and plastic bag
packing are supplier-listed. Approximate 380 g net weight per piece is confirmed
by the owner and excludes packaging. Other commercial terms remain per inquiry.

The 800px original main photo is preserved; secondary English images are
AI-edited illustrations. The squeeze sequence was omitted because its rebound
footer lacked product-specific evidence. No rebound time, certifications, price,
stock, customization or low-age suitability are asserted. Internal supplier
screenshots and planning files are not release assets.


## 3D printed animal assembly kits (2026-11-30)

The new collection `/collections/3d-printed-animal-kits` links three separate
product pages: Sunflower Highland Cow (31 pieces), Scottish Highland Cow Bagpiper
(26 pieces), and Yorkshire Terrier (23 pieces). The owner confirmed that all
three are 3D printed kits that can be assembled and disassembled. These facts
supersede overseas listings for different versions. Actual material, dimensions,
net weight, itemized accessories, instructions, shipping assembly state, age,
packaging and commercial terms remain per inquiry.

Product cards link from New Arrivals and the full collection, whose new
3D Printed Kits filter is distinct from Building Block Gifts. Inquiry option
values exactly match the full English product names (without piece counts).
The existing script discovers these choices from the select; script.js,
Formspree endpoint, keychain variant mapping, and analytics setup are unchanged.

The supplied workshop photos were background-edited at the owner's request.
Their square ivory-background versions provide 400/800/1200px WebP and JPG.
Captions disclose background editing; no invented side views, loose-parts photos,
packaging or assembly sequence were added. Original photos and overseas research
stay outside the public repository. Main product data, including the confirmed piece counts, remain in visible HTML.
The quote-only detail pages use WebPage, primary ImageObject and BreadcrumbList
markup, consistent with the existing inquiry pages; the collection uses ItemList.
Product rich-result markup is deferred until genuine public offers or qualifying
reviews exist. Google live testing flagged the initial offer-free Product nodes
as ineligible, so those nodes were removed rather than inventing commercial data.


## Search wording follow-up (2026-12-01)

The graduation series now explicitly introduces Class of 2027 disc choices alongside
My Story and I Graduated options; all ten remain 2027 keychains. The existing tin
procurement FAQ now names bulk Nativity inquiries while retaining the separate
Jewish-themed design and per-design confirmation of supply and minimum quantities.
Only those two pages and their sitemap modification dates changed for this round.
The existing 3D comparison table, product types, stable URLs, variant IDs, shared
script, styling and inquiry service remain unchanged. No GA4/GTM was connected.


## Confirmed Sunflower kit and tin specifications (2026-12-02)

The Sunflower Highland Cow page now publishes its confirmed PLA material,
assembled measurements, net and packed weights, unassembled supply, paper-box
packing, assembly guidance and order terms. The 3D collection identifies these
as Sunflower-specific facts; the other two kit pages are unchanged.

All three tin designs share confirmed tin external measurements, gross-weight
range and order terms. Nativity Designs 01/02 and the separate Jewish-themed
Design 03 retain their identities, images and design-specific contents boundaries.
Single-design and mixed-design order minimums are stated separately on both
product pages. Itemized contents and other missing details remain per inquiry.

Public prices, offers, stock claims and analytics setup remain unchanged. No
private supplier files or quotation data are release assets. Existing URLs,
inquiry values, shared scripts and styles are retained.


## Six confirmed PLA assembly kits (2026-12-02 follow-up)

This update supersedes earlier provisional building-block classifications and
unknown specifications for the supplied otter, rose cow and coffee crow versions.
All six animal models are PLA 3D printed assembly kits supplied unassembled in
paper boxes. Each product page states its own confirmed dimensions, approximate
net/packed weights and instruction arrangements. Yorkshire Terrier paper
instructions require at least 150 kits of that model; video guidance is available.
Coffee Crow instructions are not supplied. Product customization is unavailable.

The single-design MOQ is 100 kits; all six designs may mix from 50 kits per
design and 100 kits total. The main 3D collection now compares six models. The
legacy animal-building-block collection remains a distinct otter/rose cow/crow
theme subset with its original URL. Full-catalog filters show six 3D kits and
three theme designs. Legacy product URLs, asset paths, inquiry values, product
IDs, Formspree endpoint, keychain options, shared script and styles stay stable;
visible labels reflect the corrected product type. The existing otter assembly
video is retained. Unknown tools, itemized contents and shipping details are
not inferred. No prices or GA4/GTM identifiers are added.

The tin page already matches its confirmed shared specifications and separate
200 single-design / 50-per-design and 200-total mixed minimums, so it is not
rewritten in this update. Prior implementation sections above are historical.


## Animal yarn holders (2026-12-06)

Three separate inquiry pages introduce the Highland Cow, Sheep and round-faced
sitting Cat yarn holders. They are craft accessories, separate from the six PLA
assembly kits. The homepage retains its existing arrivals and adds a three-card
yarn-holder group; the full collection adds a Yarn Holders filter and three
ItemList entries. Product query values match the full English page names.

Actual material, dimensions, supplied accessories and commercial terms remain
unconfirmed and are omitted. Styled images do not establish the packing list.
No price, stock, review or Product-rich-result claim is added; WebPage and
BreadcrumbList markup follow the existing inquiry-page convention.

The approved execution brief selects the Y09 Highland Cow, Y02 Sheep and Y10
round-faced Cat compositions. Only the Sheep receives three additional detail
and use images. Similar long-bodied cats, drawer cows, watermarked size guides,
original research files and internal pending-data notes are not release assets.
Images are hosted locally under assets/products/yarn-holders/ with responsive
400/800/1200 WebP and JPG variants, preserving their compositions.

The existing Formspree endpoint, field names, legacy products, keychain variants
and analytics setup are retained. Run node tests/inquiry-regression.cjs for
stubbed inquiry checks; do not send a live inquiry during verification.


## Rabbit basket organizers (2026-12-06)

Two separate tabletop decor inquiry pages introduce the Double Bunny Basket
Organizer and Bunny Backpack Basket Holder. They appear in New Arrivals and
the full collection, with existing Tabletop Decor and Seasonal Gifts filters.
The collection contains 18 product series; existing yarn holders and kits stay.

The owner approved the supplied image dimensions: double bunny approx. 10 cm
across and 10 cm high; backpack bunny approx. 6.7 cm horizontally and 9 cm high.
These are two directions shown in the size guides, not complete length/width/
height measurements. No third dimension, material or manufacturing method is
inferred. Supplied props, packing and commercial terms remain per inquiry.

Only the six owner-supplied compositions are published, each with a main photo,
rear view and size guide. Assets are local under assets/products/double-bunny-
basket/ and assets/products/bunny-backpack-basket/. Main images provide 400/800
WebP and JPG; only backpack rear and size-guide originals support 1200 exports.
Overseas images and their conflicting dimensions are excluded. Original files
and internal research are not release assets.

The existing form endpoint and field names remain. Rabbit inquiry values match
the full product names and receive separate guidance without animal-kit or tin
MOQ rules. WebPage/ImageObject/BreadcrumbList follow the existing quote-page
convention; no offers, prices, stock or reviews are invented. Run the existing
inquiry regression suite for stubbed checks; do not send a live test inquiry.


## Homepage selection and square collection images (2026-12-06)

This update supersedes the homepage placement described above. New Arrivals
contains exactly eight products in this order: Sunflower Highland Cow, Scottish
Bagpiper Cow, Yorkshire Terrier, Highland Cow Squishy, Heart-Holding Otter,
Rose Highland Cow, Coffee Crow and Miniature Figurine Sets in Tins. The original
four-column desktop and two-column mobile layout is retained (one column at
360px and below). All 18 product series remain in the full Collection and all
existing inquiry choices remain available.

The two rabbit baskets and three animal yarn holders appear in Collection and
their detail pages. Their cards reuse the existing square main images with
400/800 WebP and JPG variants; yarn-holder originals also support 1200 variants.
Related cards and the sheep gallery preserve complete square compositions.
Rabbit main images are not enlarged to 1200. Two 1200px yarn-holder JPEGs have
been recompressed without changing dimensions or composition. Legacy horizontal
card image URLs remain available for compatibility but are not used in HTML.
No product dimensions, materials, MOQ rules, URLs or form behavior are changed.

## Search discovery and procurement presentation (2026-12-07)

The homepage keeps the approved eight arrivals and adds direct access to the
existing PLA kit collection, the three-design animal yarn holder collection,
and both rabbit basket detail pages. The yarn holder collection uses only
confirmed presentation information; materials, fitting dimensions, supplied
accessories and order conditions remain per inquiry. No rabbit collection or
additional same-topic landing pages are introduced.

The tin and 2027 keychain pages retain their titles and H1s. Their descriptions
highlight confirmed selection and ordering facts, and accessible two-column
specification tables preserve all existing values and keychain dynamic fields.
The keychain specification accordion opens by default. Missing product facts,
private pricing, mixed-order rules and theme distinctions remain unchanged.

Responsive image variants from the reviewed optimization branch are reused for
the cat figurines and pumpkin size guides. Original images and viewing links
remain available. Shared button states and table layouts support keyboard and
mobile use. Production verification and indexability are retained; preview QA
pages, preview noindex markup and internal evidence are not release assets.

Cloudflare Pages uses `sh tools/build-static.sh` and the `dist` output directory.
The allowlist copies only public root pages, shared assets, products, collections
and optional routing/header files. README, tests, repository data, internal notes
and QA pages stay out of the release. Run the same command locally to inspect
the exact static payload; no package installation or framework build is needed.


## Articulated dragon in Collection (2026-12-09)

The Red & Black Articulated Dragon is listed only in the existing home and gift
decor Collection, under All and Tabletop Decor, with its own product page.
The approved three photo cutouts are served as 640/1200px WebP with 1200px JPEG
fallbacks. A page-local gallery and enquiry form reuse the current Formspree
endpoint; email fallback carries the product name, canonical URL and colour.
The new form is independent of the homepage form and shared enquiry script.

Only size (14 × 12 × 9 cm), approximate product weight (30 g per piece), visible
colour and model features are published. Material, size axes, supplied contents,
age, packing and commercial terms remain unconfirmed. This model is not added
to the six PLA assembly kits or their ordering rules. Its metadata uses WebPage,
ImageObject and BreadcrumbList without price, stock, Offer or review claims.
The homepage, shared CSS and shared JS remain byte-identical to the baseline.

## Confirmed PLA yarn holders in Collection (2026-12-12)

The existing Highland Cow Yarn Holder URL now identifies Style A and uses the
new supplied square photo. Style B, Smiling Cat and Owl have separate product
pages. The old sitting-cat and sheep designs remain unchanged. The full
Collection has 24 series; Animal Yarn Holders compares six distinct designs.

### Confirmed procurement details — 2026-12-12

All six animal yarn holders are 3D printed PLA and include the holder only,
without yarn or tools. Single-design MOQ is 50 units; mixed orders require
20 per design and 60 total. Dispatch lead time is 5 business days after payment.
The graduation keychain main tag measures 6 × 3 cm; its approximate 14.6 g weight
includes an individual OPP bag. Single-option MOQ is 200 pieces; mixed orders
require 20 per color-and-design option and 200 total. Dispatch lead time is
7 business days after payment. Both dispatch periods exclude transit time.
Existing product positions, image order, titles, inquiry values and variants are
preserved. Dimensions/weights/packing for yarn holders and sample arrangements
remain available on request. Keep these rules separate from animal kit and tin
MOQ rules. Run `node tests/inquiry-regression.cjs` before publishing.

Only these four owner-confirmed styles publish PLA, 3D printing and holder-only
contents (yarn and tools excluded). No dimensions, MOQ, price or timing are
inferred. The supplied Style B image stays at 530px and retains its scene inset.
All twelve processed photos are reused without redrawing or upscaling.

Each of the four product pages has a product-specific inquiry form using the
existing Formspree endpoint and product email fallback. A separate scoped
script and stylesheet keep index.html, styles.css, script.js, the homepage
form and all previous image assets byte-identical. Legacy inquiry values and
URLs remain usable. No live inquiry was sent during verification.

Run `node tests/yarn-inquiry-regression.cjs` for the isolated forms, alongside
`node tests/inquiry-regression.cjs` for existing inquiry behavior. The static
release allowlist excludes tests and README as before.

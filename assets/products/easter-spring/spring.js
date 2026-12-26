/* Gild & Grove — spring catalog and multi-product inquiry. No customer details in storage or links. */
(() => {
'use strict';
const products=[
 {
  "name": "Easter Door Cover",
  "url": "/products/easter-door-cover",
  "slug": "easter-door-cover",
  "styles": {
   "main": {
    "label": "Front porch",
    "alt": "A floral Happy Easter door cover with two white rabbits on a spring porch.",
    "src": "/assets/products/easter-spring/easter-door-cover-00-main-1254.webp",
    "set": "/assets/products/easter-spring/easter-door-cover-00-main-112.webp 112w, /assets/products/easter-spring/easter-door-cover-00-main-192.webp 192w, /assets/products/easter-spring/easter-door-cover-00-main-400.webp 400w, /assets/products/easter-spring/easter-door-cover-00-main-640.webp 640w, /assets/products/easter-spring/easter-door-cover-00-main-860.webp 860w, /assets/products/easter-spring/easter-door-cover-00-main-1080.webp 1080w, /assets/products/easter-spring/easter-door-cover-00-main-1254.webp 1254w",
    "thumb": "/assets/products/easter-spring/easter-door-cover-00-main-192.webp",
    "w": 1254,
    "h": 1254
   },
   "01": {
    "label": "Bunny pair",
    "alt": "Two white rabbits in bow ties beneath Happy Easter lettering, with flowers and pastel eggs.",
    "src": "/assets/products/easter-spring/easter-door-cover-01-bunny-pair-1024.webp",
    "set": "/assets/products/easter-spring/easter-door-cover-01-bunny-pair-112.webp 112w, /assets/products/easter-spring/easter-door-cover-01-bunny-pair-192.webp 192w, /assets/products/easter-spring/easter-door-cover-01-bunny-pair-400.webp 400w, /assets/products/easter-spring/easter-door-cover-01-bunny-pair-640.webp 640w, /assets/products/easter-spring/easter-door-cover-01-bunny-pair-860.webp 860w, /assets/products/easter-spring/easter-door-cover-01-bunny-pair-1024.webp 1024w",
    "thumb": "/assets/products/easter-spring/easter-door-cover-01-bunny-pair-192.webp",
    "w": 1024,
    "h": 1024
   },
   "02": {
    "label": "Floral wreath",
    "alt": "A brown rabbit framed by white tulips and pink roses on a cream door cover.",
    "src": "/assets/products/easter-spring/easter-door-cover-02-floral-wreath-1024.webp",
    "set": "/assets/products/easter-spring/easter-door-cover-02-floral-wreath-112.webp 112w, /assets/products/easter-spring/easter-door-cover-02-floral-wreath-192.webp 192w, /assets/products/easter-spring/easter-door-cover-02-floral-wreath-400.webp 400w, /assets/products/easter-spring/easter-door-cover-02-floral-wreath-640.webp 640w, /assets/products/easter-spring/easter-door-cover-02-floral-wreath-860.webp 860w, /assets/products/easter-spring/easter-door-cover-02-floral-wreath-1024.webp 1024w",
    "thumb": "/assets/products/easter-spring/easter-door-cover-02-floral-wreath-192.webp",
    "w": 1024,
    "h": 1024
   },
   "03": {
    "label": "Spring gnomes",
    "alt": "Three Easter gnomes in bunny-ear hats holding a carrot and decorated eggs.",
    "src": "/assets/products/easter-spring/easter-door-cover-03-spring-gnomes-1024.webp",
    "set": "/assets/products/easter-spring/easter-door-cover-03-spring-gnomes-112.webp 112w, /assets/products/easter-spring/easter-door-cover-03-spring-gnomes-192.webp 192w, /assets/products/easter-spring/easter-door-cover-03-spring-gnomes-400.webp 400w, /assets/products/easter-spring/easter-door-cover-03-spring-gnomes-640.webp 640w, /assets/products/easter-spring/easter-door-cover-03-spring-gnomes-860.webp 860w, /assets/products/easter-spring/easter-door-cover-03-spring-gnomes-1024.webp 1024w",
    "thumb": "/assets/products/easter-spring/easter-door-cover-03-spring-gnomes-192.webp",
    "w": 1024,
    "h": 1024
   },
   "04": {
    "label": "Pastel eggs",
    "alt": "Door cover with striped and dotted Easter eggs, curled ribbons and daisies.",
    "src": "/assets/products/easter-spring/easter-door-cover-04-pastel-eggs-1024.webp",
    "set": "/assets/products/easter-spring/easter-door-cover-04-pastel-eggs-112.webp 112w, /assets/products/easter-spring/easter-door-cover-04-pastel-eggs-192.webp 192w, /assets/products/easter-spring/easter-door-cover-04-pastel-eggs-400.webp 400w, /assets/products/easter-spring/easter-door-cover-04-pastel-eggs-640.webp 640w, /assets/products/easter-spring/easter-door-cover-04-pastel-eggs-860.webp 860w, /assets/products/easter-spring/easter-door-cover-04-pastel-eggs-1024.webp 1024w",
    "thumb": "/assets/products/easter-spring/easter-door-cover-04-pastel-eggs-192.webp",
    "w": 1024,
    "h": 1024
   },
   "details": {
    "label": "Size & fit",
    "alt": "Door cover measuring 90 cm wide by 180 cm tall, with four elastic corners, stretch fabric and stitched edges.",
    "src": "/assets/products/easter-spring/easter-door-cover-99-size-and-fit-1200.webp",
    "set": "/assets/products/easter-spring/easter-door-cover-99-size-and-fit-112.webp 112w, /assets/products/easter-spring/easter-door-cover-99-size-and-fit-192.webp 192w, /assets/products/easter-spring/easter-door-cover-99-size-and-fit-400.webp 400w, /assets/products/easter-spring/easter-door-cover-99-size-and-fit-640.webp 640w, /assets/products/easter-spring/easter-door-cover-99-size-and-fit-860.webp 860w, /assets/products/easter-spring/easter-door-cover-99-size-and-fit-1080.webp 1080w, /assets/products/easter-spring/easter-door-cover-99-size-and-fit-1200.webp 1200w",
    "thumb": "/assets/products/easter-spring/easter-door-cover-99-size-and-fit-192.webp",
    "w": 1200,
    "h": 1200
   }
  }
 },
 {
  "name": "Hanging Easter Egg Ornament",
  "url": "/products/hanging-easter-egg-ornament",
  "slug": "hanging-easter-egg-ornament",
  "styles": {
   "main": {
    "label": "Assorted designs",
    "alt": "Hanging Easter egg ornaments with pastel bows and printed eggs arranged on a wooden board.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-00-main-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-00-main-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-00-main-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-00-main-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-00-main-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-00-main-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-00-main-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-00-main-192.webp",
    "w": 1000,
    "h": 1000
   },
   "01": {
    "label": "Pastel flowers",
    "alt": "Three floral eggs in pink, green and yellow suspended from a pink bow.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-01-pastel-flowers-192.webp",
    "w": 1000,
    "h": 1000
   },
   "02": {
    "label": "Hens and chicks",
    "alt": "Yellow ribbon with three white Easter eggs printed with hens and chicks.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-02-hens-and-chicks-192.webp",
    "w": 1000,
    "h": 1000
   },
   "03": {
    "label": "Stripes & flowers",
    "alt": "Striped and floral Easter eggs hanging from a pale pink bow.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-03-stripes-and-flowers-192.webp",
    "w": 1000,
    "h": 1000
   },
   "04": {
    "label": "Garden rabbits",
    "alt": "Yellow, pink and green eggs with illustrated garden rabbits and a yellow ribbon.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-04-garden-rabbits-192.webp",
    "w": 1000,
    "h": 1000
   },
   "05": {
    "label": "Bunny portraits",
    "alt": "Three rabbit portraits on yellow, pink and blue eggs under a yellow bow.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-05-bunny-portraits-192.webp",
    "w": 1000,
    "h": 1000
   },
   "07": {
    "label": "Bright flowers",
    "alt": "Green, orange and yellow floral eggs on bright ribbons under a yellow bow.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-1000.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-1000.webp 1000w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-07-bright-flowers-192.webp",
    "w": 1000,
    "h": 1000
   },
   "details": {
    "label": "Size & packaging",
    "alt": "One 32 × 9 cm ornament with three 6 × 3.5 cm eggs, packed in a 35 × 10 × 4 cm clear bag.",
    "src": "/assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-1200.webp",
    "set": "/assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-112.webp 112w, /assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-192.webp 192w, /assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-400.webp 400w, /assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-640.webp 640w, /assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-860.webp 860w, /assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-1080.webp 1080w, /assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-1200.webp 1200w",
    "thumb": "/assets/products/easter-spring/easter-egg-ornament-99-size-and-packaging-192.webp",
    "w": 1200,
    "h": 1200
   }
  }
 },
 {
  "name": "Mini Dried Flower Bouquet",
  "url": "/products/mini-dried-flower-bouquet",
  "slug": "mini-dried-flower-bouquet",
  "styles": {
   "main": {
    "label": "All eight styles",
    "alt": "Eight mini dried flower bouquets in warm orange, yellow, cream and burgundy tones.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-00-main-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-00-main-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-00-main-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-00-main-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-00-main-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-00-main-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-00-main-192.webp",
    "w": 794,
    "h": 794
   },
   "01": {
    "label": "Apricot & cream",
    "alt": "Mini dried bouquet with apricot flowers, ivory petals and golden foliage.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-01-apricot-and-cream-192.webp",
    "w": 794,
    "h": 794
   },
   "02": {
    "label": "Burgundy & oat",
    "alt": "Burgundy dried flower with soft oat-coloured grasses, green leaves and orange accents.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-779.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-779.webp 779w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-02-burgundy-and-oat-192.webp",
    "w": 779,
    "h": 779
   },
   "03": {
    "label": "Rust & ivory",
    "alt": "Rust-red globe flower with ivory leaves and a deep orange plume.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-03-rust-and-ivory-192.webp",
    "w": 794,
    "h": 794
   },
   "04": {
    "label": "Gold & berry",
    "alt": "Golden yellow flower surrounded by berry-red blooms and a pale fern frond.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-04-gold-and-berry-192.webp",
    "w": 794,
    "h": 794
   },
   "05": {
    "label": "Amber & white",
    "alt": "Amber grain heads, fine grasses and a white bloom in a twine-tied bouquet.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-05-amber-and-white-192.webp",
    "w": 794,
    "h": 794
   },
   "06": {
    "label": "Peach & coral",
    "alt": "Mini dried bouquet with soft peach plumes, coral flowers and a bronze palm leaf.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-06-peach-and-coral-192.webp",
    "w": 794,
    "h": 794
   },
   "07": {
    "label": "Lemon & white",
    "alt": "Bright yellow flowers and fluffy plumes above a white bloom and dark leaves.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-07-lemon-and-white-192.webp",
    "w": 794,
    "h": 794
   },
   "08": {
    "label": "Orange & green",
    "alt": "Orange flower clusters with green leaves, fine sprigs and a white plume.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-794.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-794.webp 794w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-08-orange-and-green-192.webp",
    "w": 794,
    "h": 794
   },
   "details": {
    "label": "Size & materials",
    "alt": "Twine-tied natural dried flower bouquet, about 15 cm tall, with a 20 × 13 × 3 cm box.",
    "src": "/assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-1200.webp",
    "set": "/assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-112.webp 112w, /assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-192.webp 192w, /assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-400.webp 400w, /assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-640.webp 640w, /assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-860.webp 860w, /assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-1080.webp 1080w, /assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-1200.webp 1200w",
    "thumb": "/assets/products/easter-spring/mini-dried-flower-bouquet-99-size-and-materials-192.webp",
    "w": 1200,
    "h": 1200
   }
  }
 }
];
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const k=Number(document.body.dataset.springProduct),p=products[k];
const root='https://www.gildngrove.com', catalog='/collections/home-gift-decor';
const key='gildngrove.spring.lines.1', spring=catalog+'?collection=easter-spring';
const form=$('#spring-form'),grid=$('#catalog-grid'),viewer=$('#viewer');
const orderHash='#spring-inquiry', contactHash='#spring-details';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const numeric=s=>/^\d{2}$/.test(s);
const qty=s=>s===''||/^[1-9]\d{0,8}$/.test(s);
const id=(k,n)=>products[k].slug+'-'+n;
let lines=new Map(), selected=new Set(),current='main',complete=false,stored=true;
const safe=(i,n)=>Number.isInteger(i)&&!!products[i]&&numeric(n)&&products[i].styles[n];
function loadLines(){
 try{
  const records=JSON.parse(sessionStorage.getItem(key)||'[]');
  if (!Array.isArray(records)) return;
  lines.clear();
  for (const r of records) if(r&&safe(r.k,r.n)&&typeof r.q==='string'&&qty(r.q)) lines.set(id(r.k,r.n),r);
 }catch(e){stored=false;}
}
function saveLines(){
 try{
  sessionStorage.setItem(key,JSON.stringify([...lines.values()].map(r=>({...r,q:qty(r.q)?r.q:''}))));
 }catch(e){stored=false;}
 if(!stored)$('#storage-note').hidden=false;
}
function nav(){
 const count=lines.size;
 for(const a of all('[data-open-list]')){
  a.textContent=count?'Inquiry ('+count+')':'Request a quote';
  a.href=count?orderHash:(p?'/?product='+encodeURIComponent(p.name)+'#contact':'/#contact');
 }
 $('[data-open-footer]').href=$('[data-open-list]').href;
}
function summary(){
 const items=Array.from(lines.values()),names=[...new Set(items.map(r=>products[r.k].name))];
 const single=names.length===1, label=single?names[0]:'Multiple products';
 const rows=items.map(r=>products[r.k].name+' | Style '+r.n+' | '+products[r.k].styles[r.n].label+' | '+(r.q?'Qty '+r.q:'Quantity to confirm'));
 const known=items.every(r=>r.q!==''&&qty(r.q));
 let fields={_subject:'Wholesale inquiry: '+(single?label:'Easter & Spring | Multiple products'),
  product_id:[...new Set(items.map(r=>products[r.k].slug))].join(', '),
  product_url:[...new Set(items.map(r=>root+products[r.k].url))].join('\n'),
  interest:label,quantity:known?items.reduce((sum,r)=>sum+Number(r.q),0).toString():'To be confirmed by style',
  spring_styles:items.map(r=>id(r.k,r.n)).join(', '),product_details:rows.join('\n')};
 Object.entries(fields).forEach(([n,v])=>form.elements.namedItem(n).value=v);
 $('#order-lines').textContent=rows.join('\n');
 return fields;
}
function drafts(){
 let focus=Array.from(lines.values());
 if(p&&!$('#browse').hidden)focus=Array.from(selected,n=>({k,n,q:lines.get(id(k,n))?.q||''}));
 const names=new Set(focus.map(r=>products[r.k].name));
 const what=names.size===1?[...names][0]:(focus.length?'Easter & Spring':(p?.name||'Easter & Spring'));
 const url=root+(p&&!$('#browse').hidden?p.url:spring);
 const text=['Hi, could you send me a wholesale quote for '+what+'?',...focus.map(r=>products[r.k].name+' · Style '+r.n+(r.q&&qty(r.q)?' × '+r.q:'')),url].join('\n');
 all('[data-spring-wa]').forEach(a=>{a.href='https://wa.me/447840975299?text='+encodeURIComponent(text)});
 all('[data-spring-mail]').forEach(a=>{a.href='mailto:sales@gildngrove.com?subject='+encodeURIComponent('Wholesale inquiry | '+what)+'&body='+encodeURIComponent(text)});
}
function updateQuantity(){
 for(const b of all('#items input')){
  const q=b.value.trim();
  b.setCustomValidity(qty(q)?'':'Enter a whole number from 1 to 999999999, or leave it blank.');
  lines.get(b.dataset.key).q=q;
 }
 saveLines();drafts();
}
function showList(){
 $('#items').innerHTML=Array.from(lines,([key,r])=>{
  const item=products[r.k],style=item.styles[r.n],name=esc(item.name),label=name+' style '+r.n;
  return '<div class="lineitem"><img width="90" height="90" alt="'+esc(style.alt)+'" src="'+style.thumb+'"><a href="'+item.url+'"><b>'+name+'</b><span>Style '+r.n+' · '+esc(style.label)+'</span></a><label>Quantity<input aria-label="'+label+' quantity" inputmode="numeric" type="text" maxlength="10" placeholder="Optional" value="'+esc(r.q)+'" data-key="'+key+'"></label><button class="remove" type="button" aria-label="Remove '+label+'" data-key="'+key+'">Remove</button></div>';
 }).join('');
 for(const input of all('#items input')) input.addEventListener('input',updateQuantity);
 for(const b of all('#items .remove')) b.onclick=()=>{
  const r=lines.get(b.dataset.key);
  if(r.k===k)selected.delete(r.n);
  lines.delete(b.dataset.key);saveLines();
  if(!lines.size){location.replace(spring);return;}
  showList();nav();drafts();
 };
}
function setPhoto(n){
 current=n;
 const im=$('.heroimg img'),item=p.styles[n];
 im.srcset=item.set;im.src=item.src;im.alt=item.alt;
 for (const row of all('.readout,.currentPhoto')){row.hidden=n==='main';row.querySelector('span').textContent=n==='main'?'':'Style '+n+' · '+item.label;}
 $('.overview').classList.toggle('active',n==='main');
}
function updateProduct(){
 const count=selected.size;
 $('#selected').textContent=count?count+' selected':'Select one or more';
 for(const b of all('.style'))b.setAttribute('aria-pressed',String(selected.has(b.dataset.n)));
 const saved=[...lines.values()].some(r=>r.k===k);
 $('.add').textContent=(saved&&!count?'Remove from inquiry':saved?'Update inquiry':'Add to inquiry')+(count?' ('+count+')':'');
 $('.hint').classList.remove('warn');$('.hint').textContent='Quantities are optional. You can add them in your inquiry.';
 drafts();
}
function initializeProduct(){
 function enlarge(n){
  const item=p.styles[n];
  $('#caption').textContent=n==='main'?p.name:n==='details'?item.label:'Style '+n+' · '+item.label;
  $('#light').src=item.src;$('#light').alt=item.alt;
  if(viewer.showModal)viewer.showModal();else viewer.setAttribute('open','');
 }
 function close(){if(viewer.close)viewer.close();else viewer.removeAttribute('open')}
 $('.heroimg').onclick=()=>enlarge(current);
 $('.close').onclick=close;viewer.onclick=e=>{if(e.target===viewer)close()};
 all('.info').forEach(b=>b.onclick=()=>enlarge('details'));
 all('.overview,.currentPhoto button,.readout button').forEach(b=>b.onclick=()=>setPhoto('main'));
 all('.style').forEach(b=>b.onclick=()=>{
  const n=b.dataset.n;
  if(selected.has(n)){selected.delete(n);setPhoto([...selected].pop()||'main')}
  else {selected.add(n);setPhoto(n);}
  updateProduct();
 });
 $('.add').onclick=()=>{
  let previous=[...lines.values()].filter(r=>r.k===k);
  if(!selected.size&&!previous.length){
   $('.hint').classList.add('warn');$('.hint').textContent='Choose at least one style to add.';
   $('.style')?.focus({preventScroll:true});$('.choices').scrollIntoView({block:'center'});return;
  }
  for(const r of previous)if(!selected.has(r.n))lines.delete(id(k,r.n));
  for(const n of [...selected].sort())if(!lines.has(id(k,n)))lines.set(id(k,n),{k,n,q:''});
  complete=false;saveLines();nav();
  if(!lines.size){updateProduct();return}
  location.hash=orderHash;
 };
}
function restoreProduct(){
 if(!p)return;
 selected=new Set([...lines.values()].filter(r=>r.k===k).map(r=>r.n));
 setPhoto([...selected].pop()||'main');updateProduct();
}
const cards=grid?Array.from(grid.querySelectorAll('[data-product-id]')):[];
const controls=all('[data-filter]');
function filter(){
 let mode=location.hash==='#latest'?'new-arrivals':location.hash==='#easter-spring'?'easter-spring':new URLSearchParams(location.search).get('collection')||'all';
 if(!controls.some(b=>b.dataset.filter===mode))mode='all';
 $('.tabs').hidden=false;
 $('.pair').hidden=mode!=='easter-spring';
 $('#about-collection').hidden=mode==='easter-spring';
 const count=$('[data-catalog-count]');
 count.classList.toggle('is-spring',mode==='easter-spring');
 const order=mode==='new-arrivals'?[...cards].sort((a,b)=>Number(a.dataset.latestRank??99)-Number(b.dataset.latestRank??99)):cards;
 grid.dataset.active=mode;
 let visible=0;
 for(const card of order){
   card.hidden=mode!=='all'&&!card.dataset.categories.split(' ').includes(mode);
   if(!card.hidden)visible++;
 }
 grid.append(...order,$('.pair'));
 count.textContent=visible+' product series';
 $('[data-catalog-empty]').hidden=visible!==0;
 for(const a of controls){
   const active=a.dataset.filter===mode;
   a.classList.toggle('active',active);
   if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 $('.more span').textContent=$('.filters .active')?'More filters  +':$('.pop .active').textContent+'  +';
 $('.more').setAttribute('aria-label','More filters, current selection '+$('.pop .active').textContent);
}
function initCatalog(){
 const pop=$('.pop'),more=$('.more');
 function close(){pop.hidden=true;more.setAttribute('aria-expanded','false')}
 more.onclick=()=>{pop.hidden=!pop.hidden;more.setAttribute('aria-expanded',String(!pop.hidden))};
 document.addEventListener('click',e=>{if(!e.target.closest('.tabs'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){close();more.focus()}});
 const bird=grid.querySelector('#latest');if(bird){bird.removeAttribute('id');$('.tabs').id='latest'}
 for (const a of controls)a.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();close();
   if(location.href!==a.href)history.pushState(null,'',a.href);
   filter();
 };
 $('[data-show-all]').onclick=()=>controls[0].click();
}
function render(){
 if(viewer?.open)viewer.close();
 const check=location.hash===contactHash||location.hash===orderHash;
 const show=check&&(lines.size>0||complete),details=location.hash===contactHash;
 if(check&&!show)history.replaceState(null,'',location.pathname+location.search);
 document.body.classList.toggle('ordering',show);
 $('#browse').hidden=show;$('#spring-order').hidden=!show;
 nav();drafts();
 if(show){
  $('#selection').hidden=details||complete;$('#contact-step').hidden=!details||complete;$('#done').hidden=!complete;
  $('#order-title').textContent=complete?'Inquiry received':details?'Contact details':'Your wholesale inquiry';
  if(!complete){showList();summary()}
  $('#order-title').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
 }else{
  if(grid)filter();
  restoreProduct();
 }
}
$('#next').onclick=()=>{
 updateQuantity();
 for(const input of all('#items input'))if(!input.reportValidity())return;
 location.hash=contactHash;
};
$('#edit-selection').onclick=()=>{location.hash=orderHash};
form.addEventListener('submit',e=>{
 if(complete||!lines.size||[...lines.values()].some(r=>!qty(r.q))){e.preventDefault();e.stopImmediatePropagation();return;}
 summary();
},true);
form.addEventListener('reset',()=>{
 if(form.querySelector('[data-yarn-status]').dataset.state!=='success')return;
 complete=true;lines.clear();saveLines();selected.clear();render();
});
if(p)initializeProduct();
if(grid)initCatalog();
function restore(){loadLines();render()}
restore();
window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
window.addEventListener('hashchange',render);
window.addEventListener('popstate',render);
})();

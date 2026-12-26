// Keep contact links tied to visible product choices. Never put personal fields in external links.
(() => {
  'use strict';
  const products = {"2027 Graduation Keychain": ["2027 Graduation Keychain", "https://www.gildngrove.com/products/2027-graduation-keychain"], "Black PP Woven Halloween Pumpkin Decoration": ["Black PP Woven Halloween Pumpkin Decoration", "https://www.gildngrove.com/products/black-pp-woven-halloween-pumpkin-decoration"], "Bohemian Woven Leaf Wall Hanging": ["Bohemian Woven Leaf Wall Hanging", "https://www.gildngrove.com/products/bohemian-woven-leaf-wall-hanging"], "Bunny Backpack Basket Holder": ["Bunny Backpack Basket Holder", "https://www.gildngrove.com/products/bunny-backpack-basket-holder"], "Cat Yarn Holder & Crochet Tool Organizer": ["Cat Yarn Holder & Crochet Tool Organizer", "https://www.gildngrove.com/products/cat-yarn-holder"], "Coffee Crow Building Block Set": ["Coffee Crow 3D Printed Assembly Kit", "https://www.gildngrove.com/products/coffee-crow-building-block-set"], "Color Sorting Stacking Game": ["Color Sorting Stacking Game", "https://www.gildngrove.com/products/color-sorting-stacking-game"], "Colorful Bird Tabletop Decor": ["Colorful Bird Tabletop Decor", "https://www.gildngrove.com/products/colorful-bird-tabletop-decor"], "Double Bunny Basket Organizer": ["Double Bunny Basket Organizer", "https://www.gildngrove.com/products/double-bunny-basket-organizer"], "Heart-Holding Otter Building Block Set": ["Heart-Holding Otter 3D Printed Assembly Kit", "https://www.gildngrove.com/products/heart-holding-otter-building-block-set"], "Highland Cow Squishy": ["Highland Cow Squishy – Orange", "https://www.gildngrove.com/products/highland-cow-squishy-orange"], "Highland Cow Yarn Holder – Style B": ["Highland Cow Yarn Holder – Style B", "https://www.gildngrove.com/products/highland-cow-yarn-holder-style-b"], "Highland Cow Yarn Holder – Style A": ["Highland Cow Yarn Holder – Style A", "https://www.gildngrove.com/products/highland-cow-yarn-holder"], "Highland Cow Yarn Holder & Crochet Tool Organizer": ["Highland Cow Yarn Holder", "https://www.gildngrove.com/collections/animal-yarn-holders"], "Black Jesus Cross Projection Light": ["Black Jesus Cross Projection Light", "https://www.gildngrove.com/products/jesus-cross-projection-light"], "Miniature Figurine Sets in Tins": ["Miniature Figurine Sets in Tins", "https://www.gildngrove.com/products/miniature-figurine-sets-in-tins"], "Owl Yarn Holder": ["Owl Yarn Holder", "https://www.gildngrove.com/products/owl-yarn-holder"], "PP Woven Halloween Pumpkin Decorations": ["PP Woven Halloween Pumpkin Decorations", "https://www.gildngrove.com/products/pp-woven-halloween-pumpkin-decorations"], "Red & Black 3D Printed Articulated Dragon": ["Red & Black 3D Printed Articulated Dragon", "https://www.gildngrove.com/products/red-black-articulated-dragon"], "Rose Highland Cow Building Block Set": ["Rose Highland Cow 3D Printed Assembly Kit", "https://www.gildngrove.com/products/rose-highland-cow-building-block-set"], "Scottish Highland Cow Bagpiper 3D Printed Assembly Kit": ["Scottish Highland Cow Bagpiper 3D Printed Assembly Kit — 26 Pieces", "https://www.gildngrove.com/products/scottish-highland-cow-bagpiper-3d-printed-kit"], "Sheep Yarn Holder & Crochet Tool Organizer": ["Sheep Yarn Holder & Crochet Tool Organizer", "https://www.gildngrove.com/products/sheep-yarn-holder"], "Smiling Cat Yarn Holder": ["Smiling Cat Yarn Holder", "https://www.gildngrove.com/products/smiling-cat-yarn-holder"], "Sunflower Highland Cow 3D Printed Assembly Kit": ["Sunflower Highland Cow 3D Printed Assembly Kit — 31 Pieces", "https://www.gildngrove.com/products/sunflower-highland-cow-3d-printed-kit"], "Vintage Cat & Lady Resin Figurine": ["Vintage Cat & Lady Figurines", "https://www.gildngrove.com/products/vintage-cat-lady-resin-figurine"], "Yorkshire Terrier 3D Printed Assembly Kit": ["Yorkshire Terrier 3D Printed Assembly Kit — 23 Pieces", "https://www.gildngrove.com/products/yorkshire-terrier-3d-printed-kit"]};
  const $ = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const product = document.body.dataset.ggProduct;
  const canonical = $('link[rel="canonical"]')?.href || 'https://www.gildngrove.com/';
  const interest = $('#interest');
  const springProducts = {"Easter Door Cover": ["Easter Door Cover", "https://www.gildngrove.com/products/easter-door-cover"], "Hanging Easter Egg Ornament": ["Hanging Easter Egg Ornament", "https://www.gildngrove.com/products/hanging-easter-egg-ornament"], "Mini Dried Flower Bouquet": ["Mini Dried Flower Bouquet", "https://www.gildngrove.com/products/mini-dried-flower-bouquet"]};
  if (interest) {
    Object.assign(products, springProducts);
    const last = interest.querySelector('option[value="Multiple products"]');
    for (const name of Object.keys(springProducts)) {
      if (![...interest.options].some(o => o.value === name)) interest.add(new Option(name, name), last);
    }
  }
  const form = $('form.inquiry-form');
  const amount = $('#gg-qty');
  const quantity = form?.querySelector('[name=quantity]');
  const birdOrder = $('#bird-order');
  const variants = window.GildGraduation?.variants || [];
  const variantPicker = $('#keychain-picker') || $('#keychain-variant');
  const summary = $('.gg-summary');
  const set = (key, val) => {const item=form?.elements.namedItem(key); if (item) item.value=val;};
  const wechat = $('#gg-wechat');
  const sticky = $('.gg-sticky');
  const group = $('.gg-buy .gg-duo');
  const compare = $('.compare-submit');
  const section = $('main .contact');
  const number = '447840975299';
  const email = 'sales@gildngrove.com';
  const positive = s => /^\d{1,9}$/.test(s) && +s>0;
  let mixed = false;
  function birdData() {
    const active = $('[data-design][aria-current=true]') || $('[data-design="five"]');
    let count=0, labels=[], lines=[], bad=false;
    for (const el of birdOrder.querySelectorAll('input[name^=bird_]')) {
      if (!el.value) continue;
      if (!positive(el.value)) {bad=true;continue;}
      const key=el.name.slice(5);
      const title=all('[data-design]').find(a=>a.dataset.design===key)?.dataset.title;
      if (!title) continue;
      labels.push(title);lines.push(title+' × '+Number(el.value));count+=Number(el.value);
    }
    if (!count) labels=[active.dataset.title];
    const rows=lines.join(' | ');
    set('bird_designs', labels.join(' | '));set('bird_quantities', rows);set('bird_total', count||'');
    if (count) {quantity.value=String(count);quantity.readOnly=true;mixed=true;}
    else if (mixed) {quantity.value='';quantity.readOnly=false;mixed=false;}
    quantity.setCustomValidity(bad?'Please correct the quantities in Compare designs.':'');
    if (bad) quantity.readOnly=false;
    return {label:bad?'Check the quantities in Compare designs.':(rows||labels[0]),hash:count?'#compare':'#design-'+active.dataset.design,bad};
  }
  function update() {
    const key=interest?.value||'';
    let [name,url]=product?[product,canonical]:(products[key]||[key==='Multiple products'?'multiple products':'',canonical]);
    let design='',bad=false;
    if (name==='2027 Graduation Keychain') {
      const variant=variants.find(v=>v.id===variantPicker?.value);
      if (variant) {design=variant.label+' ('+variant.id+')';url+='?variant='+encodeURIComponent(variant.id);}
      if (product) {
        set('variant',variant?.id||'');set('variant_color',variant?.color||'');set('variant_design',variant?.disc||'');
      }
    }
    if (birdOrder) {
      const result=birdData();design=result.label;url+=result.hash;bad=result.bad;
    } else if (name==='Colorful Bird Tabletop Decor') {
      design=form.elements.namedItem('bird_quantities')?.value||form.elements.namedItem('bird_designs')?.value||'';
      bad=!$('#bird-inquiry [data-bird-alert]')?.hidden;
    }
    if (summary) {summary.textContent=design||'Please confirm the color and design.';summary.hidden=false;}
    if (product || interest) {
      set('product_url',url);
      if (form?.hasAttribute('data-gg-inquiry')) set('product_details', [name,design].filter(Boolean).join(' | '));
    }
    let count=quantity?.value.trim()||'';
    if (name==='Colorful Bird Tabletop Decor') count=form.elements.namedItem('bird_total')?.value||count;
    // Only short numeric quantities are included in outbound drafts.
    const match=count.match(/^([0-9]{1,9})(?:\s*(?:pcs?|pieces?|units?|kits?))?$/i);
    const qty=match?Number(match[1]):0;
    const greeting=name?'Hi, could you send me a wholesale quote for '+(qty?qty+(qty===1?' unit of ':' units of '):'')+name+'?':'Hi, I’d like to ask about wholesale pricing.';
    const body=[greeting,design,url].filter(Boolean).join('\n');
    const subject='Wholesale inquiry'+(name?' | '+name:'');
    all('[data-gg-wa]').forEach(a=>{a.href='https://wa.me/'+number+'?text='+encodeURIComponent(body);a.toggleAttribute('data-invalid',bad);});
    all('[data-gg-email], [data-yarn-inquiry] .form-note a[href^="mailto:"]').forEach(a=>{
      a.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);a.toggleAttribute('data-invalid',bad);
    });
  }
  if (amount && quantity) {
    amount.parentNode.hidden=false;
    amount.value=quantity.value;
    amount.addEventListener('input',()=>quantity.value=amount.value);
    quantity.addEventListener('input',()=>amount.value=quantity.value);
  }
  const after=()=>queueMicrotask(update);
  if (product || interest) {
    document.addEventListener('gg:selection',after);
    document.addEventListener('input',e=>{if(e.target.matches('#gg-qty,[name=quantity],#bird-order input,[data-units]')) after();});
    document.addEventListener('change',after);
    document.addEventListener('click',e=>{if(e.target.closest('[data-clear-birds],[data-keychain-option],[data-design],[data-pick]')) after();});
    window.addEventListener('popstate',after);
    window.addEventListener('pageshow',()=>{if(amount) amount.value=quantity.value;after();});
    form?.addEventListener('reset',()=>queueMicrotask(()=>{
      if(amount) amount.value='';
      if (birdOrder) {birdOrder.reset();birdOrder.dispatchEvent(new Event('input',{bubbles:true}));}
      update();
    }));
    form?.addEventListener('submit',e=>{
      update();
      if (birdOrder && !quantity.validity.valid) {
        e.preventDefault();e.stopImmediatePropagation();birdOrder.querySelector('[aria-invalid=true]')?.focus();
      }
    },true);
  }
  // Fallback remains selectable when copying is blocked by the browser.
  const pending = new WeakMap();
  function clearFeedback(button) {
    pending.delete(button);
    button.classList.remove('gg-done');
    const note=button.closest('.gg-line').querySelector('.gg-result');
    if(note){clearTimeout(note.timer);note.hidden=true;note.replaceChildren();}
  }
  function feedback(button,ok,value) {
    const container=button.closest('.gg-line');
    let note=container.querySelector('.gg-result');
    if(!note){note=document.createElement('span');note.className='gg-result';note.setAttribute('role','status');container.append(note);}
    clearTimeout(note.timer);note.replaceChildren();note.hidden=false;
    note.classList.toggle('gg-manual',!ok);
    if(ok){
      note.textContent='Copied';button.classList.add('gg-done');
      note.timer=setTimeout(()=>{button.classList.remove('gg-done');note.hidden=true;},1800);
    }else{
      note.textContent='Select and copy ';
      const input=document.createElement('input');input.readOnly=true;input.value=value;input.setAttribute('aria-label','Copy manually');note.append(input);input.focus();input.select();input.setSelectionRange?.(0,value.length);
    }
  }
  all('[data-gg-copy]').forEach(b=>{
    b.hidden=false;
    b.addEventListener('click',async()=>{
      const value=b.dataset.ggCopy;
      clearFeedback(b);
      const attempt={};
      pending.set(b,attempt);
      let ok=false;
      try {await navigator.clipboard.writeText(value);ok=true;}catch { /* Offer manual selection. */ }
      if(pending.get(b)===attempt) feedback(b,ok,value);
    });
  });
  const card = wechat.querySelector('.gg-wc-card');
  const code = card.querySelector('img');
  const prompt = wechat.querySelector('#gg-wc-help');
  const fallback = wechat.querySelector('.gg-qr-error');
  const loading = card.querySelector('.gg-qr-status');
  code.addEventListener('load',()=>{
    loading.hidden=true;
    code.hidden=false;
  });
  code.addEventListener('error',()=>{
    card.hidden=true;
    wechat.querySelector('.gg-pop').classList.add('gg-no-card');
    wechat.setAttribute('aria-describedby','gg-wc-error');
    prompt.hidden=true;
    fallback.hidden=false;
    code.removeAttribute('src');
  });
  function loadCard(){
    if(code.hasAttribute('src'))return;
    fallback.hidden=true;
    prompt.hidden=false;
    card.hidden=false;
    wechat.querySelector('.gg-pop').classList.remove('gg-no-card');
    wechat.setAttribute('aria-describedby','gg-wc-help');
    loading.hidden=false;
    code.hidden=true;
    code.src=code.dataset.ggSrc;
  }
  let opener,mask;
  const closeButton = wechat.querySelector('.gg-close');
  const copyID = wechat.querySelector('[data-gg-copy]');
  function closed(){
    if(wechat.hasAttribute('open')) return;
    document.documentElement.classList.remove('gg-modal-open');
    clearFeedback(copyID);
    mask?.remove();
    opener?.focus({preventScroll:true});
  }
  function hide(){
    if(wechat.close) wechat.close();
    else {wechat.removeAttribute('open');closed();}
  }
  all('[data-gg-wc]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();
    if(wechat.hasAttribute('open'))return;
    opener=a;
    clearFeedback(copyID);
    loadCard();
    if(wechat.showModal) wechat.showModal();
    else {
      mask=document.createElement('div');
      mask.className='gg-modal-mask';
      mask.addEventListener('click',hide);
      document.body.append(mask);
      wechat.classList.add('gg-legacy');
      wechat.setAttribute('open','');
    }
    wechat.scrollTop=0;
    document.documentElement.classList.add('gg-modal-open');
    closeButton.focus({preventScroll:true});
  }));
  wechat.addEventListener('close',closed);
  wechat.addEventListener('click',e=>{if(e.target===wechat||e.target.closest('.gg-close'))hide();});
  if(!wechat.showModal)document.addEventListener('keydown',e=>{
    if(!wechat.hasAttribute('open'))return;
    if(e.key==='Escape'){e.preventDefault();hide();return;}
    if(e.key!=='Tab')return;
    const focusable=[...wechat.querySelectorAll('button,a,input')].filter(el=>el.getClientRects().length);
    const last=focusable[focusable.length-1];
    if(e.shiftKey&&document.activeElement===closeButton){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();closeButton.focus();}
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a)return;
    if(a.matches('.gg-styles [aria-current]')){e.preventDefault();return;}
    if(a.matches('[data-gg-wa],[data-gg-email]')){
      update();
      if(a.hasAttribute('data-invalid')){
        e.preventDefault();
        const issue=$('[aria-invalid=true]')||$('#bird-warning')||$('#bird-inquiry');
        issue?.scrollIntoView({block:'center'});issue?.focus();return;
      }
    }
    const href=a.getAttribute('href');
    if(!['#inquiry','#wholesale-inquiry','#gg-contact','#gg-form','#contact'].includes(href)||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const target=$(href);
    if(!target)return;
    e.preventDefault();
    if(location.hash!==href){try{history.pushState(history.state,'',href);}catch{ /* Scrolling still works without history. */ }}
    const dest=(href==='#inquiry'||href==='#wholesale-inquiry') && matchMedia('(max-width:900px)').matches ? form : target;
    dest.tabIndex=-1;
    dest.focus({preventScroll:true});
    dest.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  if (sticky) {
    let frame;
    const refresh=()=>{
      frame=0;
      const view=window.innerHeight;
      const box=group.getBoundingClientRect();
      const contact=section.getBoundingClientRect();
      const keyboard=document.activeElement?.matches('input,textarea,select,[contenteditable=true]');
      const hide=innerWidth>760 || keyboard || !!$('dialog[open],.site-nav.is-open') ||
        (box.top<view && box.bottom>0) || (contact.top<view && contact.bottom>0) ||
        $('footer').getBoundingClientRect().top<view || (compare && compare.getBoundingClientRect().top<view && compare.getBoundingClientRect().bottom>0);
      sticky.hidden=hide;
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(refresh);};
    ['scroll','resize','pageshow','load','focusin','focusout','hashchange'].forEach(t=>window.addEventListener(t,schedule,{passive:true}));
    const observer=new MutationObserver(schedule);
    all('dialog,.site-nav').forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['class','open']}));
    if(window.ResizeObserver)new ResizeObserver(schedule).observe(document.body);
    refresh();
  }
  document.addEventListener('DOMContentLoaded',update);
  update();
})();

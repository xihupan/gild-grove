(()=>{
'use strict';
const {products:P,groups:G,robots}=GG,M=Grove,$=(s,n=document)=>n.querySelector(s),all=(s,n=document)=>Array.from(n.querySelectorAll(s));
const esc=x=>String(x??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const thumb=src=>'/assets/thumb/'+src.split('/').pop().replace(/\.\w+$/,'.webp');
const icon=n=>'<svg class="icon" aria-hidden="true"><use href="#'+n+'"/></svg>';
const param=new URLSearchParams(location.search),hash=location.hash,idx=Number(document.body.dataset.index);
const pagePath=location.pathname.replace(/\/index\.html$/, '').replace(/\.html$/,'').replace(/\/$/,'')||'/';
const wrong='This design is unavailable. Please choose a current design.';
const badQty='Use a whole number from 1 to 999,999,999. Wholesale quantities can be left blank.';

const storeKey='gg.v6.list',oldKey='gildngrove.spring.lines.1';
let rows=[],volatile=false,bad=false,timeout;
function get(k){try{return sessionStorage.getItem(k)}catch{volatile=true;return null}}
function put(k,v){try{sessionStorage.setItem(k,v)}catch{volatile=true}}
function flash(s,ms=3200,link=false){
 const n=$('#notice');n.onfocusout=null;n.textContent=s;
 if(link){
  const a=document.createElement('a');a.href='/inquiry';a.textContent='View list ('+rows.length+')';n.append(a);
 }
 n.hidden=false;clearTimeout(timeout);
 timeout=setTimeout(()=>{if(!n.matches(':focus-within'))n.hidden=true},ms);
 n.onfocusout=()=>n.hidden=true;
}
function sync(){
 $('#total').textContent=rows.length;
 $('.bag').setAttribute('aria-label','Inquiry list, '+rows.length+(rows.length===1?' selection':' selections'));
 if($('#plan'))$('#plan').href=rows.length?'/inquiry':G[0].path;
 if($('#viewList'))$('#viewList').hidden=!rows.length;
}
function save(){
 put(storeKey,JSON.stringify(rows));
 if(!volatile)try{sessionStorage.removeItem(oldKey)}catch{volatile=true}
 sync();
}
function read(){
 const before=get(oldKey);
 const data=M.restore(get(storeKey),before); rows=data.rows;bad=data.bad;
 if(bad||before)save();else sync();
 if(bad)flash('Some saved designs have changed. Please review the current list.',6500);
}
read();
const drawer=$('#drawer'),box=$('#box'),inside=$('#boxBody');
const more=$('#more'),menu=$('#menu');
function closeMenu(focus=false){menu.hidden=true;more.setAttribute('aria-expanded','false');if(focus)more.focus()}
more.onclick=()=>{if(!menu.hidden)return closeMenu(true);menu.hidden=false;more.setAttribute('aria-expanded','true')};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.dropdown'))closeMenu()});
document.addEventListener('focusin',e=>{if(!e.target.closest('.dropdown'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();closeMenu(true)}});
$('#openMenu').onclick=()=>drawer.showModal();
for(const d of [drawer,box]){
 d.addEventListener('click',e=>{if(e.target.closest('[data-close],#drawer a'))d.close()});
 d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}});
 d.onclose=()=>{if(d===box){inside.replaceChildren();box.className=''}else $('#openMenu').focus({preventScroll:true})};
}
function modal(html,cls='',title='Gift information'){
 inside.innerHTML=html;box.className=cls;box.setAttribute('aria-label',title);box.showModal();box.scrollTop=0;
}
async function copy(txt,btn){
 try{await navigator.clipboard.writeText(txt);btn.textContent='Copied'}
 catch{const ta=document.createElement('textarea');ta.value=txt;ta.readOnly=true;ta.setAttribute('aria-label','Text to copy');btn.after(ta);ta.select();btn.textContent='Select and copy'}
}
$('[data-wechat]').onclick=()=>{
 modal('<h2>WeChat</h2><img class="qr" src="/assets/gift-wechat.webp" alt="Gild &amp; Grove WeChat QR code"><p>WeChat ID <b>gildngrove</b></p><button class="under">Copy ID</button>','smallBox','WeChat');
 $('.under',inside).onclick=e=>copy('gildngrove',e.currentTarget);
};
$('[data-search]').onclick=()=>{
 if($('#query')){$('#query').scrollIntoView({block:'center'});$('#query').focus();return}
 modal('<h2>Find a gift</h2><label class="find">'+icon('search')+'<input type="search" maxlength="80" aria-label="Search gifts" placeholder="Search gifts or design codes"></label><div class="suggest"></div>','searchBox','Search gifts');
 const q=$('input',inside),list=$('.suggest',inside);q.focus();
 const update=()=>{
  const hits=M.search(G[0],q.value);
  list.innerHTML=hits.map(({p,c})=>'<a href="'+M.url(p,c||p.items[p.start])+'"><img loading="lazy" src="'+thumb(c?.img||p.photo)+'" alt=""><span>'+esc(p.title)+'<small>'+esc(c?.label||p.summary)+'</small></span></a>').join('')||'<p>No matching designs. <button class="under" id="clear">Clear search</button></p>';
  if($('#clear'))$('#clear').onclick=()=>{q.value='';update();q.focus()};
 };
 q.oninput=update;q.onkeydown=e=>{if(e.key==='Enter')$('a',list)?.click()};update();
};
if($('.cover')){
 const scroll=()=>$('#topbar').classList.toggle('scrolled',scrollY>20);
 window.addEventListener('scroll',scroll,{passive:true});
 window.addEventListener('hashchange',scroll);
 for(const a of all('.cover a[href="#edit"]'))a.addEventListener('click',()=>$('#topbar').classList.add('scrolled'));
 scroll();
}
function datesafe(v){return typeof v==='string'?v:''}
const isList=!!$('.merch'),isProduct=!!$('.product6'),isCart=!!$('.basket');
const contact=['#contact','#spring-inquiry','#spring-details','#gg-form','#inquiry','#wholesale-inquiry','#gg-contact'].includes(hash);
function focusLegacyAnchor(){
 const fragment=location.hash;
 if(fragment==='#gg-wechat'&&!box.open){$('[data-wechat]').click();return}
 if(fragment==='#main-content')$('#content')?.scrollIntoView({block:'start'});
 if(pagePath==='/'){
  if(fragment==='#story'){location.replace('/about');return}
  const target=new Map([['#top','#home'],['#collection','#collections'],['#faq','#wholesale details']]).get(fragment);
  if(target)$(target)?.scrollIntoView({block:'start'});
 }
}
requestAnimationFrame(focusLegacyAnchor);
window.addEventListener('hashchange',focusLegacyAnchor);
function oldLinks(){
 if(isCart)return;
 if(isProduct&&idx===24&&[...param.keys()].some(k=>k.startsWith('bird_'))){
  const a=M.legacy(param);
  if(a.rows){a.rows.forEach(r=>M.upsert(rows,r));save();return location.replace('/inquiry')}
  return location.replace(P[24].path+'?design=unknown');
 }
 if(!isProduct&&(contact||param.has('product')||param.has('variant')||[...param.keys()].some(k=>/^bird(_|$)/.test(k)))){
  const a=M.legacy(param);
  if(a.rows){a.rows.forEach(r=>M.upsert(rows,r));save()}
  if(a.p&&!a.bad)return location.replace(M.url(a.p,a.c||a.p.items[a.p.start])+(a.p.id===24?'':'#contact'));
  if(a.bad)return location.replace(a.p?a.p.path+'?design=unknown':G[0].path+'?unavailable=1');
  if(!volatile)return location.replace('/inquiry#contact');
 }
 const req=param.get('collection')||param.get('filter')||hash.slice(1);
 if(!isProduct&&req){
  const id={latest:1,'new-arrivals':1,'easter-spring':6,'tabletop-decor':2,'seasonal-gifts':5,'3d-printed-kits':8,'building-block-gifts':7,'games-puzzles':4,'squishy-toys':4,all:0}[req];
  if(typeof id==='number'&&(pagePath!==G[id].path||param.has('collection')))return location.replace(G[id].path);
  if(typeof id!=='number'&&(param.has('filter')||param.has('collection')))return location.replace(G[0].path+'?unavailable=1');
 }
}
oldLinks();
if(param.has('unavailable'))flash(wrong,6200);
function catalog(){
 const input=$('#query'),grid=$('.merch'),count=$('#count'),group=G[idx];
 const original=grid.innerHTML;
 function render(){
  const q=input.value.trim(),hits=M.search(group,q);
  if(!q)grid.innerHTML=original;
  else grid.innerHTML=hits.map(({p,c})=>'<a class="gift" data-card="'+p.card+'" href="'+M.url(p,c||p.items[p.start])+'"><span class="frame"><span class="inside"><img loading="lazy" src="'+(c?.img||p.photo)+'" alt="'+esc(p.title)+'"></span></span><strong>'+esc(p.title)+'</strong><small>'+esc(c?.label||p.summary)+'</small></a>').join('');
  $('.empty').hidden=!!hits.length;count.textContent=hits.length+(hits.length===1?' result':' results');
 }
 const keep=()=>history.replaceState({query:input.value,at:scrollY},'');
 input.value=datesafe(history.state?.query);
 if(input.value)render();
 input.oninput=()=>{render();keep()};
 $('#reset').onclick=()=>{input.value='';input.oninput();input.focus()};
 $('#filters').onchange=e=>location.assign(G[e.target.value].path);
 grid.addEventListener('click',keep);
 window.addEventListener('pageshow',()=>{if(history.state?.at)requestAnimationFrame(()=>scrollTo(0,history.state.at))});
}
function numbers(parent,fn){
 const inp=$('input',parent);
 inp.validateQty=()=>{
  const valid=M.qty(inp.value)&&(!inp.required||!!inp.value);
  inp.setCustomValidity(valid?'':inp.required?'Enter a sample quantity from 1 to 999,999,999.':badQty);
  inp.setAttribute('aria-invalid',String(!valid));
  parent.classList.toggle('wide',inp.value.length>4);
  return valid;
 };
 inp.oninput=()=>{inp.validateQty();fn(inp.value)};
 inp.addEventListener('keydown',event=>{
  if(event.key==='Enter'){event.preventDefault();if(inp.reportValidity())inp.blur()}
 });
 all('button',parent).forEach(el=>el.onclick=()=>{
  if(!M.qty(inp.value)){inp.validateQty();inp.reportValidity();return}
  const n=Number(inp.value)||0;
  inp.value=String(Math.max(1,Math.min(999999999,Math.floor(n)+Number(el.dataset.step))));inp.oninput();
 });
 return inp;
}
const step='<div class="numbers"><button data-step="-1" aria-label="Decrease quantity">−</button><input type="text" enterkeyhint="done" inputmode="numeric" autocomplete="off" aria-label="Quantity" placeholder="Qty"><button data-step="1" aria-label="Increase quantity">+</button></div>';
function product(){
 const p=P[idx],o=p.items,tabs=all('[data-design]'),bar=$('.buybar'),add=$('#add'),sample=$('#sample'),photo=$('.visual'),strip=$('.filmstrip');
 const draft=new Map();
 let current,media=[],position=0;
 const input=numbers($('.numbers',bar),q=>{if(current){draft.set(current.code,q);sizing()}});
 const remembered=p=>M.option(p,get('gg.v6.series.'+p.id));
 for(const a of all('[data-series]')){
  const other=P[a.dataset.series];a.href=M.url(other,remembered(other)||other.items[other.start]);
 }
 function sizing(){
  const q=input.value,c=current,sz=$('#sizing');
  sz.textContent=!M.qty(q)?badQty:(!c?'':idx===44?(q?M.quantity(p,q)+'. ':'')+'Each kit makes 4 bookmarks. Photos show finished examples.':idx===43?'DIY kit · Finished example shown. '+c.size:idx===18?'Display photo only. We’ll confirm the selling unit.':c.size?(idx===41?'Size for '+c.code.toUpperCase()+' · ':'')+c.size:'');
  sz.className=sz.textContent?'hint':'';
 }
 function switchTo(j){
  position=j;const m=media[j];
  photo.innerHTML='<span class="shotbox '+(m.crop?'cropbag':'')+'"><img src="'+m.img+'" alt="'+esc(m.alt)+'"></span><span class="glass">'+icon('search')+'</span>';
  const full=$('.shotbox img',photo);
  if(!full.complete){
   const low=new Image();low.alt='';low.className='quickView';low.src=thumb(m.img);
   full.after(low);full.fetchPriority='high';
   full.onload=()=>low.remove();
   full.onerror=()=>{full.hidden=true;flash('Showing a small preview. Open the photo to try again.')};
  }
  const b=all('[data-photo]',strip);
  b.forEach((t,n)=>t.setAttribute('aria-pressed',String(j===n)));
  if($('small',strip))$('small',strip).textContent=m.title;
  const active=b[j];
  if(active&&strip.scrollWidth>strip.clientWidth){
   const offset=active.getBoundingClientRect().left-strip.getBoundingClientRect().left;
   if(offset<0||offset+active.offsetWidth>strip.clientWidth)strip.scrollLeft+=offset+(active.offsetWidth-strip.clientWidth)/2;
  }
 }
 function gallery(c,init){
  const actual={img:c?.img||p.photo,title:idx===43?'Finished example':'Selected design',alt:p.title+' · '+(c?.label||'Collection view')};
  media=[actual];let n=0;
  for(const extra of p.extras){
   if(media.some(v=>v.img===extra.img))continue;
   const ref=extra.index!=null?o[extra.index]:null;
   const m={img:extra.img,title:extra.title+(ref&&c!==ref?' · '+ref.code.toUpperCase():''),alt:p.title+' · '+extra.title,crop:idx===101};
   if(idx===101&&c!==o[6]||idx===24&&extra.title==='Front view'&&c!==o[4])continue;
   if(init&&c&&(idx===101||idx===42||idx===43&&c===o[0])){media.unshift(m);init=false}
   else media.push(m);
  }
  strip.innerHTML=(media.length>1||p.video?media.map((a,j)=>'<button data-photo="'+j+'" aria-label="'+esc(a.title)+'"><img alt="" src="'+thumb(a.img)+'"></button>').join('')+(p.video?'<button class="video">▶ Video</button>':'')+'<small></small>':'');
  strip.hidden=!strip.innerHTML;
  all('[data-photo]',strip).forEach((btn,j)=>btn.onclick=()=>switchTo(j));
  if(p.video)$('.video',strip).onclick=()=>modal('<video controls playsinline preload="metadata" poster="'+p.poster+'" src="'+p.video+'"></video><p>'+ (p.id===43?'DIY kit · Finished example':'Otter assembly guide')+'</p>','lightbox','Video');
  switchTo(n);
 }
 let startX;
 photo.ontouchstart=e=>startX=e.touches[0].clientX;
 photo.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>42)switchTo((position+(dx<0?1:-1)+media.length)%media.length)};
 photo.onclick=()=>{
  const m=media[position];
  modal('<div class="zoom"><img src="'+m.img+'" alt="'+esc(m.alt)+'"></div><p>'+esc(m.alt)+'</p>','lightbox','Product photograph');
  $('.zoom').onclick=e=>e.currentTarget.classList.toggle('large');
 };
 function update(){
  const saved=current&&rows.find(r=>r.id===p.id&&r.code===current.code);
  $('span',add).textContent=saved?'Update inquiry':'Add to inquiry';
  $('#viewList').hidden=!rows.length;
 }
 function select(c,initial=false){
  current=c;const saved=c&&rows.find(r=>r.id===p.id&&r.code===c.code);
  tabs.forEach(t=>{const yes=c?.code===t.dataset.design;t.classList.toggle('chosen',yes);t.setAttribute('aria-pressed',String(yes))});
  const label=$('.chosenLabel');
  label.innerHTML=c?(o.length>1?'✓ &nbsp;'+esc(c.label):''):'<button class="under" id="reselect">Choose a valid design</button>';
  label.hidden=c&&o.length===1;
  if(!c)$('#reselect').onclick=()=>select(o[0]);
  $('#optionCopy').textContent=c?.copy||'';
  input.value=c?draft.get(c.code)??saved?.q??'':'';
  input.validateQty();
  const code=c&&o.length>1?idx===24?['Single','Pair','Trio A','Trio B','Five'][o.indexOf(c)]:c.code.toUpperCase():'';
  $('.qtyline').innerHTML=(p.id===18?'Qty · unit TBD':'Qty in '+(p.unit==='piece'?'pcs':M.unit(p,'')))+'<span>'+esc(code)+'</span>';
  for(const btn of [input,add,sample,$('.share'),...all('[data-step]',bar)])btn.disabled=!c;
  gallery(c,initial);sizing();update();
  if(c)$('#notice').hidden=true;
  if(c&&p.series)put('gg.v6.series.'+p.id,c.code);
  if(c&&!initial)history.replaceState(null,'',M.url(p,c));
 }
 tabs.forEach((t,n)=>t.onclick=()=>select(o[n]));
 const init=()=>{
  const q=new URLSearchParams(location.search),anchor=location.hash,legacy=M.oldTarget(p.id,anchor);
  const args=['design','variant','bird','style'].flatMap(k=>q.getAll(k));
  if(anchor.startsWith('#design-'))args.push(anchor.slice(8));
  if(legacy?.code)args.push(legacy.code);
  const c=args.length===0?o[p.start]:args.length!==1||q.has('variant')&&p.id!==16||q.has('bird')&&p.id!==24?null:M.option(p,args[0]);
  select(c,true);
  if(!c)flash(wrong,5000);
  if(legacy&&c)requestAnimationFrame(()=>$(legacy.selector)?.scrollIntoView({block:'center'}));
 };
 init();window.addEventListener('hashchange',init);
 if(contact){
  if(rows.length&&hash.startsWith('#spring'))location.replace('/inquiry');
  else requestAnimationFrame(()=>{$('.config').scrollIntoView({block:'start'});flash('Choose a design, then add it to your inquiry.')});
 }
 $('.share').onclick=()=>{
  const link=location.origin+M.url(p,current);
  modal('<h2>Share this design</h2><p>'+esc(current.label)+'</p><input class="linkValue" aria-label="Design link" readonly value="'+esc(link)+'"><button class="primary">Copy link</button>','smallBox','Share design');
  $('.primary',inside).onclick=e=>copy(link,e.currentTarget);
 };
 add.onclick=()=>{
  if(!current)return;
  input.validateQty();if(!input.reportValidity())return;
  const r=M.record(p,current,input.value);
  const exists=rows.some(a=>M.key(a)===M.key(r));
  M.upsert(rows,r);draft.delete(current.code);save();update();input.blur();
  flash((exists?'Updated':'Added')+' · '+current.label+(volatile?' · List available on this page only.':''),5000,true);
 };
 sample.onclick=()=>showSample(p,current);
 window.addEventListener('pageshow',event=>{
  if(volatile)return;
  const prior=rows;read();
  if(event.persisted){
   $('#notice').hidden=true;
   for(const code of draft.keys()){
    const matches=r=>r.id===p.id&&r.code===code;
    if(prior.find(matches)?.q!==rows.find(matches)?.q)draft.delete(code);
   }
  }
  if(current){
   input.value=draft.get(current.code)??rows.find(r=>r.id===p.id&&r.code===current.code)?.q??'';
   input.validateQty();sizing();
  }
  update();
 });
 if(window.visualViewport){
  const vp=window.visualViewport;
  const resize=()=>{const y=document.activeElement===input?Math.max(0,innerHeight-vp.height-vp.offsetTop):0;bar.style.bottom=y+'px'};
  vp.addEventListener('resize',resize);vp.addEventListener('scroll',resize);input.onblur=resize;input.onfocus=resize;
 }
}

function entry(r,sample=false){
 const {p,c,href,q}=M.item(r);
 return '<div class="entry"><img src="'+thumb(c.img)+'" alt="'+esc(c.label)+'"><div class="which"><h3>'+(sample?esc(p.title):'<a href="'+href+'">'+esc(p.title)+'</a>')+'</h3>'+
 (p.items.length>1?'<p>'+esc(c.label)+'</p>':'')+(sample?'':'<button class="remove">Remove</button><button class="ask">Sample</button>')+'</div><div class="amount">'+step+'<small>'+M.unit(p,q)+'</small><small class="pending"></small></div></div>';
}
function showSample(p,c){
 const one=[M.record(p,c,'1')];
 modal('<div class="panel6"></div>','sampleBox','Sample request');
 const el=$('.panel6',inside);
 inquiry(el,()=>one,'sample');
}
function inquiry(el,getRows,type='wholesale'){
 const sample=type==='sample';
 const field=(id,title,placeholder,attrs='')=>'<label>'+title+'<input data-field="'+id+'" '+attrs+' maxlength="160" placeholder="'+esc(placeholder)+'"></label>';
 el.innerHTML='<div class="editPane" role="form" aria-label="Inquiry details"><h2>'+(sample?'Ask for a sample':'Request a quote')+'</h2>'+
 '<p>'+(sample?'We’ll check sample availability, cost and delivery for this design.':'We’ll confirm wholesale pricing, packing and shipping for your selection.')+'</p>'+
 (sample?entry(getRows()[0],true):'')+'<div class="sender6">'+field('name','Name','Your name','required autocomplete="name"')+field('email','Email','you@shop.com','type="email" required autocomplete="email"')+'</div>'+
 field('country','Ship to','City, postal code and country','required autocomplete="off"')+
 '<details><summary>Additional details (optional)</summary>'+field('company','Company','Your shop')+field('delivery','Delivery','Preferred date')+field('customization','Customization','Packing or assortment notes')+field('quantity','Estimated quantity','For general inquiries','class="generalQty"')+'</details>'+
 '<label>Notes <span>(optional)</span><textarea data-field="message" maxlength="2500" rows="2" placeholder="Tell us about your shop or ask a question"></textarea></label><input hidden data-field="trap" tabindex="-1" autocomplete="off">'+
 '<div class="send"><button class="primary preview">Preview inquiry '+icon('arrow')+'</button><button class="under wa">WhatsApp '+icon('ne')+'</button></div><p class="fine"><a href="/privacy" target="_blank" rel="noopener">Privacy</a> · Review before submitting.</p></div>'+
 '<div class="review" hidden><h2 tabindex="-1">Review your '+(sample?'sample request':'inquiry')+'</h2><pre></pre><div class="send"><button class="primary submit">Submit inquiry</button><button class="under edit">Back to edit</button></div><div class="fallback"><button class="under copyText">Copy</button><button class="under wa">WhatsApp draft</button><button class="under emailDraft">Email draft</button></div><p class="draftStatus" role="status"></p></div><div class="result" role="status"></div>';
 const edit=$('.editPane',el),review=$('.review',el),result=$('.result',el),submit=$('.submit',el),back=$('.edit',el);
 let frozen,controller,request,summary;
 if(sample){
  const r=getRows()[0];
  const input=numbers($('.numbers',el),q=>{r.q=q;$('.amount small',el).textContent=M.unit(P[r.id],q)});
  input.value='1';input.required=true;
 }
 function showEdit(){
  if(controller){controller.abort();controller=null}
  review.hidden=true;edit.hidden=false;result.textContent='';$('.draftStatus',el).textContent='';
  submit.disabled=false;back.textContent='Back to edit';frozen=undefined;
  $('pre',review).replaceChildren();
  $('.copyText',review).textContent='Copy';
  all('.fallback textarea',review).forEach(a=>a.remove());
  request=summary=undefined;
  $('.generalQty',el).parentElement.hidden=getRows().length>0;
  if(!sample)$('h2',edit).textContent=getRows().length?'Request a quote':'General inquiry';
 }
 showEdit();
 if(sample)box.addEventListener('close',()=>controller?.abort(),{once:true});
 el.resetReview=showEdit;
 const draft=(kind,txt)=>{
  const dest=$('.draftStatus',el);
  const msg=encodeURIComponent(txt);
  if(msg.length>1750){
   dest.textContent='This list is too long for a draft link. Use Copy to paste the full inquiry into your message.';
   return;
  }
  window.open(kind==='Email'?'mailto:sales@gildngrove.com?subject='+encodeURIComponent(request._subject)+'&body='+msg:'https://wa.me/447840975299?text='+msg,'_blank','noopener,noreferrer');
 };
 $('.preview',el).onclick=()=>{
  result.textContent='';
  if(!sample){const bad=$('.basket input:invalid');if(bad){bad.reportValidity();return}}
  const values={};
  for(const input of all('input:not([hidden]),textarea',edit)){
   if(input.required&&!input.value.trim())input.value='';
   if(!input.reportValidity())return;
   if(input.dataset.field)values[input.dataset.field]=input.value.trim();
  }
  if($('[data-field="trap"]',edit).value){result.textContent='Please check the form.';return}
  const rows=getRows();
  if(!sample&&!rows.length&&!values.message){result.textContent='Please include a message for a general inquiry.';$('textarea',edit).focus();return}
  frozen=JSON.stringify(rows);
  request=M.payload(rows,values,sample?'sample':rows.length?'wholesale':'general');
  summary=[request._subject,'',request.product_details,'',request.name,request._replyto,request.company,'Ship to '+request.country,request.delivery,request.customization,!rows.length?request.quantity:null,values.message].filter(x=>x!=null).join('\n');
  const cards=rows.map(M.item).map(({p,c,q})=>{
   const description=[c.label,c.code!=='standard'&&!M.norm(c.label).includes(M.norm(c.code))?c.code.toUpperCase():'',c.size].filter(Boolean).join(' · ');
   return '<span class="reviewLine"><img src="'+thumb(c.img)+'" alt=""><span><b>'+esc(p.title)+'</b><span>'+esc(description)+'</span><strong>'+esc(M.quantity(p,q))+'</strong></span></span>';
  }).join('');
  const fields=[['Name',request.name],['Email',request._replyto],['Company',request.company],['Ship to',request.country],['Delivery',request.delivery],['Customization',request.customization],['Estimated quantity',!rows.length&&values.quantity],['Notes',values.message]];
  $('pre',review).innerHTML=(cards||'<b>General inquiry</b>')+
   '<span class="reviewFields">'+fields.filter(([,v])=>v).map(([key,val])=>'<span><b>'+esc(key)+'</b> '+esc(val)+'</span>').join('')+'</span>';
  result.textContent='';
  edit.hidden=true;review.hidden=false;$('h2',review).focus({preventScroll:true});
  if(sample)box.scrollTop=0;else review.scrollIntoView({block:'start',behavior:'instant'});
 };
 $('.copyText',el).onclick=e=>copy(summary,e.currentTarget);
 $('.emailDraft',el).onclick=()=>draft('Email',request._subject+'\n'+request.product_details);
 all('.wa',el).forEach(btn=>btn.onclick=()=>{
  if(review.hidden){
   $('.preview',el).click();if(review.hidden)return;
  }
  draft('WhatsApp',request._subject+'\n'+request.product_details);
 });
 back.onclick=()=>{const busy=!!controller;showEdit();
  if(sample)box.scrollTop=0;else edit.scrollIntoView({block:'start',behavior:'instant'});
  if(busy)result.textContent='Request cancelled. Review your details before retrying.'};
 submit.onclick=async()=>{
  if(controller||!frozen)return;
  if(frozen!==JSON.stringify(getRows())){showEdit();result.textContent='Your list changed. Please preview it again.';return}
  const active=controller=new AbortController();
  submit.disabled=true;back.textContent='Cancel';result.textContent='Checking your request…';
  const t=setTimeout(()=>active.abort(),10000);
  try{
   const res=await channel.submit(request,active.signal);
   if(controller!==active)return;
   if(!res.ok)throw Error(res.status===422?'invalid':'service');
   review.hidden=true;
   result.innerHTML='<h2>Inquiry submitted</h2><p>Your inquiry was accepted for processing.</p><button class="under">'+(sample?'Close':'Return to inquiry')+'</button>';
   if(!channel.test&&!sample&&frozen===JSON.stringify(getRows())){rows.splice(0);save();renderBasket(false)}
   if(!channel.test){
    all('[data-field]',el).forEach(k=>k.value='');
    $('pre',review).replaceChildren();
    all('.fallback textarea',review).forEach(a=>a.remove());
    request=summary=frozen=undefined;
   }
   $('button',result).onclick=()=>sample?box.close():showEdit();
   result.scrollIntoView({block:'center',behavior:'instant'});
  }catch(error){
   if(controller!==active)return;
   result.textContent=(active.signal.aborted?'Request timed out.':error.message==='invalid'?'Check your details.':'Connection failed.')+' Your details are still here. Please retry.';
  }finally{
   clearTimeout(t);
   if(controller===active){controller=null;submit.disabled=false;back.textContent='Back to edit'}
  }
 };
}
function renderBasket(reset=true,root=document){
 const basket=$('.basket',root),form=$('.panel6',root);
 if(reset)form.resetReview();
 basket.innerHTML='<h3>'+rows.length+(rows.length===1?' selection':' selections')+'</h3>'+(bad?'<p>Some saved designs are no longer available.</p>':'')+(rows.length?
 rows.map(r=>entry(r)).join('')+'<div class="rule">'+icon('list')+'<div><b>Mix &amp; match</b><p></p></div></div>':
 '<div class="empty"><h2>Start a selection</h2><p>Add a gift from any collection, or use the form to ask a general question.</p><a class="under" href="'+G[0].path+'">Browse gifts</a></div>');
 if(!rows.length)return;
 const labels=()=>{
  const errors=all('input:invalid',basket);
  $('.rule p',basket).textContent=errors.length?badQty:M.advice(rows).join('\n')||'Ask about minimums for your chosen designs.';
 };
 all('.entry',basket).forEach((el,j)=>{
  const r=rows[j],{p,c}=M.item(r);
  const status=q=>{$('.pending',el).textContent=q?'':'To confirm';$('.amount small',el).textContent=M.unit(p,q)};
  const inp=numbers($('.numbers',el),q=>{
   form.resetReview();if(M.qty(q)){r.q=q;save();status(q)}labels();
  });
  inp.value=r.q;inp.validateQty();inp.setAttribute('aria-label','Quantity · '+c.label);status(r.q);
  $('.remove',el).onclick=()=>{rows.splice(j,1);save();renderBasket(true,root)};
  $('.ask',el).onclick=()=>showSample(p,c);
 });
 labels();
}
if(isList)catalog();
if(isProduct)product();
if(isCart){
 inquiry($('.panel6'),()=>rows);renderBasket();
 window.addEventListener('pageshow',e=>{if(e.persisted&&!volatile){read();renderBasket()}});
}
window.addEventListener('hashchange',()=>{if(!isProduct&&!isCart&&['#contact','#easter-spring','#latest','#spring-inquiry','#spring-details','#new-arrivals','#gg-contact','#gg-form','#inquiry','#wholesale-inquiry'].includes(location.hash))location.reload()});
document.addEventListener('click',e=>{
 if(!volatile||isCart||!e.target.closest('a[href^="/inquiry"]'))return;
 e.preventDefault();
 modal('<h2>Inquiry list</h2><p>Storage is unavailable. Keep this page open to review these selections.</p><div class="basket"></div><section class="panel6"></section>','localOnly','Inquiry list');
 inquiry($('.panel6',inside),()=>rows);renderBasket(true,inside);
});
window.addEventListener('pageshow',e=>{if(e.persisted&&!volatile&&!isCart&&!isProduct)read()});
})();

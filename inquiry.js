/* Pure catalog and inquiry rules. All input records resolve through the catalog. */
(function(root){
'use strict';
const {products:P,groups:G,robots,rules}=root.GG;
const all=Object.values(P);
const norm=v=>String(v||'').normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
const qty=q=>typeof q==='string'&&(!q||/^[1-9]\d{0,8}$/.test(q));
const key=r=>r.id+':'+r.code;
function option(p,value){
 const token=norm(value);
 return token&&p.items.find(c=>[c.code,c.altcode,c.label].some(t=>norm(t)===token))||null;
}
function url(p,c){
 return p.path+(!c||p.items.length<2?'':(p.id===24?'#design-':p.id===16?'?variant=':'?design=')+encodeURIComponent(c.code));
}
function item(r){
 const p=P[r.id], c=p.items.find(o=>o.code===r.code);
 return {p,c,href:url(p,c),q:r.q};
}
const record=(p,c,q='')=>({id:p.id,code:c.code,q});
function upsert(rows,r){
 const i=rows.findIndex(x=>key(x)===key(r));
 if(i<0)rows.push(r);else rows[i]=r;
}
function restore(data,old){
 let rows=[],bad=false;
 for(const [raw,spring] of [[data,false],[old,true]]){
  if(!raw)continue;
  try{
   const lines=JSON.parse(raw);
   if(!Array.isArray(lines))throw Error();
   for(const r of lines){
    const pid=spring?[29,30,31][r?.k]:r?.id;
    const p=Number.isInteger(pid)?P[pid]:null;
    const code=spring?r?.n:r?.code;
    const c=p?.items.find(x=>x.code===code);
    if(!c||!qty(r.q)){bad=true;continue}
    if(!spring||!rows.some(x=>key(x)===key({id:pid,code})))upsert(rows,record(p,c,r.q));
   }
  }catch{bad=true}
 }
 return {rows,bad};
}
function search(group,input){
 const needle=norm(input);
 if(!needle)return input.trim()?[]:group.ids.map(id=>({p:P[id],c:null}));
 const strict=/^(r\d{3,}|mag\d|bjp\d|sq\d|steel[a-z]$|rosegold[a-z]$|gold[a-z]$)/.test(needle);
 const hits=[];
 for(const id of group.ids){
  const products=(id===101?robots:[id]).map(k=>P[k]);
  let best=null;
  for(const p of products){
   const exact=option(p,input);
   const name=norm([p.title,p.cardTitle,p.aliases,p.slug,p.interest,p.series,p.summary].join(' '));
   const partial=p.items.find(o=>norm(o.label).includes(needle)||norm(o.code).includes(needle));
   const rank=exact?4:strict?0:name.includes(needle)?3:partial?2:0;
   if(rank&&(!best||rank>best.rank))best={rank,p,c:exact||(rank===2?partial:null)};
  }
  if(best)hits.push(best);
 }
 return hits.sort((a,b)=>b.rank-a.rank);
}
const unit=(p,q)=>p.id===18?'unit to confirm':p.unit+(q==='1'?'':'s');
function quantity(p,q){
 const amount=q?q+' '+unit(p,q):'Quantity to confirm ('+unit(p,q)+')';
 return amount+(p.id===44&&q?' · makes '+(Number(q)*4)+' bookmarks':'');
}
function advice(rows){
 const lines=rows.map(item),notes=[];
 for(const [name,[title,total,min,units]] of Object.entries(rules)){
  const list=lines.filter(({p})=>p.minGroup===name);
  if(!list.length)continue;
  const missing=list.some(r=>!r.q),sum=list.reduce((n,r)=>n+Number(r.q),0);
  const short=list.filter(r=>min&&list.length>1&&r.q&&Number(r.q)<min);
  const warnings=short.map(({c,q})=>c.label+' needs '+(min-Number(q))+' more (minimum '+min+' per design).');
  if(missing)warnings.push('Quantity to confirm. Minimum '+total+' '+units+' in total.');
  else if(sum<total)warnings.push('Add '+(total-sum)+' more to reach '+total+' '+units+'.');
  notes.push(title+' · '+(warnings.length?warnings.join(' '):'Minimum met ('+sum+' '+units+').'));
 }
 for(const {p,q,c} of lines)if(p.id===44&&q)notes.push(c.code.toUpperCase()+' · '+quantity(p,q)+'.');
 return notes;
}
function payload(rows,form,kind){
 if(kind==='sample'&&(rows.length!==1||!rows[0].q))throw Error('Sample quantity required');
 if(!rows.every(r=>qty(r.q)))throw Error('Invalid quantity');
 const list=rows.map(item),only=[...new Set(list.map(r=>r.p.id))],join=(field,sep=' | ')=>list.map(field).join(sep);
 const interest=only.length===1?list[0].p.interest:only.length?'Multiple products':'Not sure yet';
 const subject=kind==='sample'?'Sample request':list.length?'Wholesale inquiry':'General inquiry';
 const rowsText=join(({p,c,q,href})=>[p.interest,c.label,c.code!=='standard'&&!norm(c.label).includes(norm(c.code))?c.code:'',quantity(p,q),c.size,'https://www.gildngrove.com'+href].filter(Boolean).join(' | '),'\n');
 const f={_subject:subject+' · '+(only.length?interest:'Gild & Grove'),_replyto:form.email,name:form.name,_gotcha:form.trap||'',interest,
  product_id:only.map(i=>P[i].slug).join(', '),
  product_url:list.length?join(r=>'https://www.gildngrove.com'+r.href,'\n'):'https://www.gildngrove.com/',
  quantity:list.length===1?(list[0].q||'To be confirmed by style'):join(({p,q,c})=>c.label+' · '+quantity(p,q),'\n')||form.quantity||'To confirm',
  country:form.country||'',message:form.message||subject,product_details:rowsText||'General inquiry',inquiry_type:kind};
 for(const k of ['company','delivery','customization'])if(form[k])f[k]=form[k];
 const grad=list.filter(r=>r.p.id===16);
 if(grad.length)for(const [k,v] of Object.entries({variant:'code',variant_design:'disc',variant_color:'color'}))f[k]=grad.map(r=>r.c[v]).join(' | ');
 if(grad.length)f.variant_year='2027';
 const birds=list.filter(r=>r.p.id===24);
 if(birds.length){
  f.bird_designs=birds.map(r=>r.c.bird).join(' | ');
  f.bird_quantities=birds.map(r=>r.c.bird+(r.q?' × '+r.q:' (quantity open)')).join(' | ');
  f.bird_total=birds.every(r=>r.q)?String(birds.reduce((sum,r)=>sum+Number(r.q),0)):'';
 }
 const spring=list.filter(r=>[29,30,31].includes(r.p.id));
 if(spring.length)f.spring_styles=spring.map(r=>r.p.slug+'-'+r.c.code).join(', ');
 return f;
}
// Links printed on the original product and wholesale pages.
function oldTarget(id,fragment){
 if(id===21){
  const code=new Map([['#nativity-design-01','01'],['#nativity-design-02','02'],['#jewish-themed-design-03','03']]).get(fragment);
  if(code||fragment==='#nativity-designs')return {selector:'.skus',code};
 }
 if(id===24&&fragment==='#compare'||id===16&&fragment==='#keychain-picker')return {selector:'.skus'};
 if(id===13&&fragment==='#assembly-video')return {selector:'.filmstrip .video'};
 if([0,1].includes(id)&&fragment==='#size-guide')return {selector:'.specs'};
 return null;
}
function legacy(params){
 const product=params.get('product'),keys=[...params.keys()],birds=keys.filter(k=>k.startsWith('bird_'));
 const selected=product?all.find(p=>[p.interest,p.slug,p.title,p.interest.split(' —')[0],p.legacy].some(n=>norm(n)===norm(product))):null;
 if(keys.some(k=>params.getAll(k).length>1))return {bad:true};
 const hasBird=params.has('bird')||birds.length, variant=params.has('variant');
 if(product&&!selected&&!['Multiple products','Not sure yet'].includes(product))return {bad:true};
 if(hasBird&&(variant||params.has('design')||(selected&&selected.id!==24)||(birds.length&&params.has('bird'))))return {bad:true};
 if(birds.length){
  const rows=[];
  for(const k of birds){
   const c=P[24].items.find(c=>c.code===k.slice(5)),q=params.get(k);
   if(!c||!q||!qty(q))return {bad:true};
   rows.push(record(P[24],c,q));
  }
  return {rows};
 }
 const p=selected||(hasBird?P[24]:variant?P[16]:null);
 if(!p)return {};
 if(variant&&(p.id!==16||params.has('design')))return {bad:true,p};
 const code=params.get('bird')??params.get('variant')??params.get('design');
 const c=code===null?null:option(p,code);
 return {p,c,bad:code!==null&&!c};
}
root.Grove={all,norm,qty,key,option,url,item,record,upsert,restore,search,unit,quantity,advice,payload,legacy,oldTarget};
})(window);

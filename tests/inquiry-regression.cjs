'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
global.window=global;
require('../dist/catalog.js');require('../dist/inquiry.js');require('./mock-channel.js');
const {products:P,robots,groups}=GG,M=Grove;
const line=(i,n,q='')=>M.record(P[i],P[i].items[n],String(q));
const buyer={email:'buyer@example.com',name:'Example',country:'Example City',message:'Packing?',company:'Sample Shop',delivery:'Spring',customization:'Box'};
const body=(rows,kind='wholesale')=>M.payload(rows,buyer,kind);
let count=0;
function check(x,context='check'){assert.ok(x,context);count++}
function same(x,y){assert.deepEqual(x,y);count++}
const names={};
function group(id){console.log(id,'·',count,'assertions so far')}
const old=jsonFor('route-map.json');
function jsonFor(n){return JSON.parse(fs.readFileSync(__dirname+'/'+n))}
same(M.all.map(p=>p.path).sort(),[...old.retain,...old.newProposedPaths].sort());
for(const path of old.removeFromCatalog.concat('/collections/animal-yarn-holders')){
 check(!fs.existsSync(__dirname+'/../dist'+path+'.html'));
 check(!M.all.some(p=>p.path===path));
}
same(groups.slice(0,6).map(x=>x.ids.length),[25,4,6,4,11,5]);same(groups[1].ids,[41,44,42,43]);same(new Set(groups[0].ids).size,25);
same(groups[0].ids.filter(x=>x===43).length,1);check(groups[0].ids.includes(0));check([4,5].every(n=>groups[n].ids.includes(43)));
group('03/04');
for(const [q,k] of [['R0107','r01-07'],['r01-07','r01-07'],['Mag 04','mag-04'],['SQ301','sq301'],['bjp316','bjp316']]){
 const hit=M.search(groups[0],q);same(hit.length,1);same(hit[0].c.code,k);
}
for(const q of ['SQ303','R01-11','R01070','BJP317','mag-06','Yarn holder','Woven leaves','projection light'])same(M.search(groups[0],q).length,0);
for(const q of ['shamrock','refrigerator','keyring','robot','steampunk','puppy','bird'])check(M.search(groups[0],q).length>0);
group('08');
same(robots.map(i=>P[i].items.length),[10,10,5,12,5]);same(groups[1].ids.map(i=>P[i].items.length),[5,4,1,16]);
const rows=[];
for(const p of M.all)for(const c of p.items){
 const a=M.record(p,c,'2'),b=body([a]);M.upsert(rows,a);
 check(fs.existsSync(__dirname+'/../dist'+c.img),c.img);same(M.item(a).c,c);same(b.product_id,p.slug);same(b.interest,p.interest);
 check(b.product_details.includes(c.label));check(b.product_url.endsWith(M.url(p,c)));check(b.product_details.includes(M.quantity(p,'2')));
 if(p.items.length>1)same(M.option(p,c.code),c);
 if(p.series||[41,43,44].includes(p.id)){same(M.search(groups[0],c.code)[0].c,c);check(M.url(p,c).includes('?design='+c.code))}
}
same(rows.length,123);same(new Set(rows.map(M.key)).size,123);
same(M.restore(JSON.stringify(rows),null).rows,rows);
const two=[line(101,6,24),line(102,6,3)];M.upsert(two,line(101,6,42));same(two.map(x=>x.q),['42','3']);
same(P[41].items.map(x=>x.size),[0,0,1,0,1].map(n=>n?'6 × 6 × 0.8 cm':'6.5 × 5 × 0.8 cm'));
same(P[44].items.map(x=>x.code),['sq301','sq302','sq304','sq305']);check(M.quantity(P[44],'3').includes('12 bookmarks'));check(M.quantity(P[44],'5').includes('20 bookmarks'));same(body([line(44,0,5)]).quantity,'5');
same(P[43].items.filter(c=>c.size.includes('19.5')).length,1);check(fs.existsSync(__dirname+'/../dist'+P[43].video));
const dup=[];M.upsert(dup,line(43,15,5));M.upsert(dup,line(43,15,8));same(dup.length,1);same(dup[0].q,'8');
group('09–12');
for(const c of P[16].items){
 const a=M.legacy(new URLSearchParams({product:P[16].interest,variant:c.code}));
 same(a.c,c);const b=body([M.record(a.p,a.c,'200')]);same([b.variant,b.variant_color,b.variant_design,b.variant_year],[c.code,c.color,c.disc,'2027']);
}
for(const q of ['variant=steel-d','variant=steel-a&variant=gold-b','variant=steel-b&bird=pair','bird_abc=10','bird_pair=0','bird_single=-5','bird_pair=2&bird_pair=3','product=Sheep+Yarn+Holder'])check(M.legacy(new URLSearchParams(q)).bad,q);
same(P[30].items.map(c=>c.code),['01','02','03','04','05','07']);same(P[30].unit,'string');
const prior=M.restore(null,JSON.stringify([{k:0,n:'02',q:'40'},{k:1,n:'04',q:'60'},{k:2,n:'07',q:''},{k:1,n:'06',q:'1'}]));
same(prior.bad,true);same(prior.rows.length,3);
const spring=body(prior.rows);same(spring.spring_styles,'easter-door-cover-02, hanging-easter-egg-ornament-04, mini-dried-flower-bouquet-07');
check(spring.product_details.includes('60 strings'));check(!spring.variant);
group('13/14');
const notes=(...a)=>M.advice(a).join(' ');
const birds=M.legacy(new URLSearchParams('bird_pair=60&bird_single=40')).rows;
check(notes(...birds).includes('Minimum met'));same(body(birds).bird_total,'100');
check(notes(line(24,1,59),line(24,0,40),line(42,0,800)).includes('Add 1 more'));
same(M.all.filter(p=>p.minGroup==='animal').map(p=>p.id).sort((a,b)=>a-b),[8,9,10,13,14,15]);
check(notes(line(8,0,60),line(13,0,40)).includes('10 more'));check(notes(line(8,0,50),line(13,0,50)).includes('Minimum met'));
check(notes(line(9,0,99),line(12,0,400)).includes('Add 1 more'));check(notes(line(14,0,100)).includes('Minimum met'));
check(notes(line(16,0,190),line(16,1,10)).includes('20 per design'));check(notes(line(16,0,180),line(16,1,20)).includes('Minimum met'));
check(notes(line(16,1,100),line(42,0,300)).includes('Add 100 more'));check(notes(line(21,0,150),line(21,1,50)).includes('Minimum met'));
check(notes(line(21,0,151),line(21,1,49)).includes('50 per design'));
group('15–17');
const mix=[line(101,6,24),line(44,0,3),line(24,1,100)];
const q=body(mix);same(q.product_details.split('\n').length,3);same(q.interest,'Multiple products');check(q.quantity.includes('12 bookmarks')&&!q.quantity.includes('127'));same(q.bird_total,'100');
for(const v of ['0','-1','1.2','1e2','-2','abc','+2','1 2'])same(M.qty(v),false);
check(M.qty(''));check(M.qty('1'));check(M.quantity(P[8],'').includes('confirm'));check(!M.restore('[]').bad);
const saved=JSON.stringify(mix);const sample=body([line(101,6,1)],'sample');same(JSON.stringify(mix),saved);same(sample.quantity,'1');check(!sample.bird_total);check(!sample.variant);check(!sample.spring_styles);
assert.throws(()=>body(mix,'sample'));assert.throws(()=>body([line(24,1)],'sample'));
for(const b of [q,sample,body([],'general'),body([line(16,9,120)]),spring]){
 same(b._replyto,buyer.email);same(b._gotcha,'');same(b.country,buyer.country);same(b.delivery,buyer.delivery);same(b.customization,buyer.customization);same(b.company,buyer.company);
 for(const k of ['_subject','name','interest','product_id','product_url','product_details','quantity','message'])check(k in b);
 check(!b.product_url.includes('example.com'));
}
group('18–21');
(async()=>{
 const out=await channel.submit(q,new AbortController().signal);check(out.ok);
 const ac=new AbortController(),cancel=channel.submit(sample,ac.signal);ac.abort();await assert.rejects(cancel);
 let posted=0;
 const ctx={window:{},location:{origin:'https://www.gildngrove.com'},FormData:class{set(k,v){this[k]=v}},fetch:async(_,opt)=>{posted++;same(opt.method,'POST');same(opt.body.product_details,q.product_details);return {ok:false,status:422}}};
 vm.runInNewContext(fs.readFileSync(__dirname+'/../dist/contact.js','utf8'),ctx);
 check(!(await ctx.window.channel.submit(q)).ok);same(posted,1);
 console.log(JSON.stringify({passed:count,valid_rows:rows.length,mock_only:true,external_posts:0}));
})().catch(e=>{console.error(e);process.exitCode=1});


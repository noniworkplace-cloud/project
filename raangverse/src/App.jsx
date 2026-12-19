import React,{useState,useMemo} from 'react';
import htm from 'htm';
import {BarChart,Bar,Line,XAxis,YAxis,Tooltip,Legend,CartesianGrid,ResponsiveContainer,ComposedChart} from 'recharts';
// htm lets us write JSX-like templates; map `class` to React's `className` for HTML tags
const h=(t,p,...c)=>React.createElement(t,(typeof t==='string'&&p&&p.class!==undefined)?{...p,className:p.class,class:undefined}:p,...c);
const html=htm.bind(h);
const RUBY='#9b1b3a',GOLD='#c9a24b';
const P={
home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
box:'<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
tool:'<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3z"/><path d="M14 6l3-3 3 3"/>',
cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><path d="M17 4a3.5 3.5 0 0 1 0 7M22 20c0-3-2-5-4-5.5"/>',
wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
mega:'<path d="M3 11v3l12 5V6z"/><path d="M15 9a4 4 0 0 1 0 6M6 15l1 5h3l-1-4"/>',
chart:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M13 16V7M18 16v-8"/>',
truck:'<path d="M2 6h11v10H2zM13 10h5l4 3v3h-9"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c0-2 1.5-3 3-3s3 1 3 3M15 10h3M15 14h3"/>',
spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
up:'<path d="M4 16l6-6 4 4 6-7"/><path d="M15 7h5v5"/>',
alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
check:'<path d="M4 12l5 5L20 6"/>',
out:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/>',
inr:'<path d="M6 4h12M6 9h12M6 14h5a4 4 0 0 0 0-5M8 14l8 6"/>',
ord:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'
};
const Ic=({n,c='w-5 h-5'})=>html`<svg class=${c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" dangerouslySetInnerHTML=${{__html:P[n]}}/>`;
const fmt=n=>Number(n).toLocaleString('en-IN');

const MODS=[
['hq','RAANG HQ','Central Dashboard','home',1],
['kosh','KOSH','Inventory & Assembly','box',1],
['karigar','KARIGAR','Production','tool',0,3,'Track karigar job cards, assembly stages, rework and daily output per artisan.'],
['vyapaar','VYAPAAR','Sales & Orders','cart',0,3,'Unified order management across Shopify, UniCommerce and offline exhibitions.'],
['rishta','RISHTA','CRM','users',0,4,'Customer profiles, repeat-buyer journeys, gifting occasions and WhatsApp follow-ups.'],
['hisaab','HISAAB','Finance','wallet',0,4,'Ledgers, GST, supplier payables, receivables and margin tracking.'],
['tarang','TARANG','Marketing','mega',0,5,'Campaign planner, Meta ads, influencer collaborations and festive calendars.'],
['drishti','DRISHTI','Business Intelligence','chart',0,5,'Deep-dive analytics, cohort reports and demand forecasting.'],
['setu','SETU','Procurement','truck',0,6,'Purchase orders, supplier quotes, rate comparison and delivery scheduling.'],
['roop','ROOP','Product Development','pen',0,6,'Design briefs, BOM costing, sampling and collection launches.'],
['sangam','SANGAM','HR','id',0,6,'Attendance, karigar payroll, onboarding and performance.'],
['sutra','SUTRA','AI Assistant','spark',0,6,'Ask RAANGVERSE anything in plain language: stock, sales, dues, forecasts.']
];

const M0=[
['MAT-001','Kundan Stones (Foil-back, Glass)','Stones','pieces',12400,3200,5000,4.5,0],
['MAT-002','Polki Imitation Stones','Stones','pieces',3800,1500,4000,6.8,0],
['MAT-003','Freshwater Pearls 6mm','Pearls','grams',5200,1200,2000,18,0],
['MAT-004','22k Gold-plated Clasps','Findings','pieces',2100,600,1500,22,0],
['MAT-005','Brass Base Metal Sheet','Base Metal','grams',48000,12000,15000,3.2,0],
['MAT-006','Zari Thread (Gold)','Thread','meters',920,300,1000,14,0],
['MAT-007','Jewellery Gift Boxes (Velvet)','Packaging','pieces',1650,400,800,38,0],
['MAT-008','Kundan Earring Hooks','Findings','pairs',3400,900,1200,9.5,1],
['MAT-009','Baroque Pearls 8mm','Pearls','grams',640,200,800,26,0],
['MAT-010','Silk Dori Cord (Maroon)','Thread','meters',5400,700,1500,6,0]
].map(a=>({id:a[0],name:a[1],cat:a[2],unit:a[3],avail:a[4],res:a[5],reorder:a[6],cost:a[7],hold:a[8]}));
const status=m=>m.hold?'QC Hold':(m.avail<=m.reorder?'Low Stock':'In Stock');
const SUP=[
['SUP-101','Jaipur Kundan Karkhana','Stones',94,2.1,'Net 30'],
['SUP-102','Hyderabad Pearl House','Pearls',91,3.4,'Net 15'],
['SUP-103','Mumbai Findings Co.','Findings',97,1.2,'50% Advance'],
['SUP-104','Moradabad Brass Works','Base Metal',88,4.6,'Net 45'],
['SUP-105','Surat Zari Emporium','Thread',92,2.8,'Net 30'],
['SUP-106','Delhi Packwell Pvt Ltd','Packaging',96,1.5,'Net 30'],
['SUP-107','Rajkot Stone Arts','Stones',85,5.9,'Net 15'],
['SUP-108','Varanasi Zari Udyog','Thread',90,3.1,'Net 21']
].map(a=>({id:a[0],name:a[1],cat:a[2],rel:a[3],rej:a[4],terms:a[5]}));

const SALES=[['Jul',8.2,5.1],['Aug',9.1,5.6],['Sep',10.4,6.2],['Oct',11.8,7.9],['Nov',13.2,9.0],['Dec',14.6,10.2]].map(a=>({m:a[0],Shopify:a[1],UniCommerce:a[2]}));
const CONS=[['Jul',3.1,3.4],['Aug',3.4,3.6],['Sep',3.9,2.9],['Oct',4.4,3.1],['Nov',4.9,2.7],['Dec',5.3,2.4]].map(a=>({m:a[0],Consumed:a[1],Wastage:a[2]}));
const BEST=[['Kundan Bridal Choker Set','RR-KC-014',186],['Polki Jhumka Earrings','RR-PJ-102',164],['Pearl Rani Haar','RR-PH-031',141],['Meenakari Statement Necklace','RR-MN-056',118],['Kundan Pearl Drop Earrings','RR-KE-041',109],['Polki Bridal Maang Tikka','RR-PT-018',97],['Temple Gold-plated Haar','RR-TH-064',88],['Jadau Style Bangles (Set of 4)','RR-JB-027',76],['Pearl Layered Necklace','RR-PL-052',69]];
const SLOW=[['Zari Maang Tikka','RR-ZT-077',6,84],['Brass Temple Choker','RR-TC-023',9,72],['Baroque Pearl Anklet','RR-BA-009',4,66]];

const PQC=[['Kundan Stones, Batch KS-2211','3,000 pieces from Jaipur Kundan Karkhana'],['Freshwater Pearls, Lot FP-0932','800 g · lustre and size check'],['Gold-plated Clasps, Batch GC-441','Plating thickness test'],['Zari Thread, Lot ZT-118','Colour matching with sample'],['Velvet Gift Boxes, Batch GB-207','Finish and stitching inspection']];
const KPI=[
['rev','Total Revenue','₹24.8L','+14% MoM','inr','Dec revenue is ₹24.8L: Shopify D2C ₹14.6L and UniCommerce ₹10.2L. Festive-season bridal sets drove most of the growth.'],
['ord','Total Orders','1,248','42 Pending · 1,190 Dispatched','ord','95.4% of orders are dispatched. The 42 pending are mostly made-to-order bridal sets awaiting final assembly.'],
['inv','Raw Material Inventory','₹18.4L','Across 10 active materials','gem','Stones and pearls make up the largest share of stock value. Polki stones and Baroque pearls are below reorder level.'],
['ads','Meta Ad Spend / ROAS','₹2.1L','3.8x ROAS','up','₹2.1L Meta spend returned roughly ₹8L in attributed revenue this month. Retargeting campaigns are the best performers.']
];

function Badge({s}){
 const c={'In Stock':'bg-emerald-50 text-emerald-700 ring-emerald-200','Low Stock':'bg-amber-50 text-amber-700 ring-amber-200','QC Hold':'bg-rose-50 text-rose-700 ring-rose-200'}[s];
 return html`<span class=${'px-2.5 py-1 rounded-full text-xs font-medium ring-1 '+c}>${s}</span>`;
}

function Login({onEnter}){
 const [e,setE]=useState('');const [p,setP]=useState('');const [busy,setBusy]=useState(false);const [err,setErr]=useState('');
 const go=()=>{setBusy(true);setTimeout(onEnter,700)};
 const sub=ev=>{ev.preventDefault();if(!e.trim()||!p.trim()){setErr('Please enter your email and password.');return}setErr('');go()};
 return html`<div class="min-h-screen grid lg:grid-cols-2">
  <div class="hidden lg:flex flex-col justify-between p-12 text-white relative overflow-hidden" style=${{background:'linear-gradient(145deg,#1c1417,#4a0f20 70%,#9b1b3a)'}}>
   <div class="flex items-center gap-2 text-[#e3c677]"><${Ic} n="gem" c="w-7 h-7"/><span class="serif text-xl tracking-widest">RUBY RAANG</span></div>
   <div><h1 class="serif text-5xl leading-tight">One universe for<br/>every <span class="text-[#e3c677]">jewel</span> we make.</h1>
   <p class="mt-5 text-white/70 max-w-md">From artisan to assembly to doorstep, run inventory, production, sales and finance from a single place.</p></div>
   <p class="text-xs text-white/40">© 2026 Ruby Raang · Internal use only</p>
   <div class="absolute -right-24 -bottom-24 w-96 h-96 rounded-full border border-[#c9a24b]/30"></div><div class="absolute -right-10 -bottom-10 w-72 h-72 rounded-full border border-[#c9a24b]/20"></div>
  </div>
  <div class="flex items-center justify-center p-6"><div class="w-full max-w-sm fade">
   <div class="lg:hidden flex items-center gap-2 mb-6" style=${{color:RUBY}}><${Ic} n="gem" c="w-6 h-6"/><span class="serif tracking-widest">RUBY RAANG</span></div>
   <h2 class="serif text-3xl text-[#1c1417]">RAANGVERSE</h2><p class="text-sm text-slate-500 mt-1">by Ruby Raang · Sign in to continue</p>
   <form onSubmit=${sub} class="mt-8 space-y-4">
    <label class="block text-sm text-slate-600">Work email<input type="email" value=${e} onInput=${x=>setE(x.target.value)} placeholder="name@rubyraang.com" class="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 outline-none focus:border-[#9b1b3a] focus:ring-2 focus:ring-[#9b1b3a]/15"/></label>
    <label class="block text-sm text-slate-600">Password<input type="password" value=${p} onInput=${x=>setP(x.target.value)} placeholder="••••••••" class="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 outline-none focus:border-[#9b1b3a] focus:ring-2 focus:ring-[#9b1b3a]/15"/></label>
    ${err&&html`<p class="text-sm text-rose-600">${err}</p>`}
    <button class="w-full rounded-xl py-2.5 text-white font-medium transition hover:opacity-90" style=${{background:RUBY}}>Sign in</button>
   </form>
   <div class="flex items-center gap-3 my-5 text-xs text-slate-400"><div class="h-px bg-stone-200 flex-1"></div>or<div class="h-px bg-stone-200 flex-1"></div></div>
   <button onClick=${go} disabled=${busy} class="w-full rounded-xl py-2.5 font-medium border transition hover:bg-[#c9a24b]/10" style=${{borderColor:GOLD,color:'#7a5d16'}}>${busy?'Entering RAANGVERSE…':'Demo Login (Management)'}</button>
  </div></div></div>`;
}

function Soon({m}){
 return html`<div class="fade flex items-center justify-center py-20"><div class="max-w-md w-full bg-white rounded-3xl border border-stone-200 shadow-sm p-10 text-center">
  <div class="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center bg-[#c9a24b]/15 text-[#a07d22]"><${Ic} n="lock" c="w-6 h-6"/></div>
  <span class="inline-block mt-5 text-xs px-3 py-1 rounded-full bg-stone-100 text-slate-500">Phase ${m[5]}</span>
  <h2 class="serif text-3xl mt-3 text-[#1c1417]">${m[1]}</h2><p class="text-slate-500 text-sm">${m[2]}</p>
  <p class="mt-4 text-slate-600">${m[6]}</p><p class="mt-6 text-sm font-medium" style=${{color:RUBY}}>Coming Soon</p></div></div>`;
}

function Card({children,class:c=''}){return html`<div class=${'bg-white rounded-2xl border border-stone-200 shadow-sm '+c}>${children}</div>`}

function HQ({mats,go}){
 const [sel,setSel]=useState('rev');const [ch,setCh]=useState('All');
 const k=KPI.find(x=>x[0]===sel);
 const alerts=mats.filter(m=>status(m)!=='In Stock');
 const chips=['All','Shopify','UniCommerce'];
 return html`<div class="space-y-6 fade">
  <div><h1 class="serif text-3xl text-[#1c1417]">RAANG HQ</h1><p class="text-slate-500 text-sm">Namaste! Here is how Ruby Raang is doing this month.</p></div>
  <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
   ${KPI.map(x=>html`<button key=${x[0]} onClick=${()=>setSel(x[0])} class=${'text-left bg-white rounded-2xl border p-5 transition hover:shadow-md '+(sel===x[0]?'border-[#9b1b3a] ring-2 ring-[#9b1b3a]/15':'border-stone-200')}>
    <div class="flex items-center justify-between text-slate-500 text-sm">${x[1]}<span class=${'w-9 h-9 rounded-xl flex items-center justify-center '+(sel===x[0]?'text-white':'bg-[#c9a24b]/15 text-[#a07d22]')} style=${sel===x[0]?{background:RUBY}:{}}><${Ic} n=${x[4]} c="w-4 h-4"/></span></div>
    <div class="serif text-3xl mt-2 text-[#1c1417]">${x[2]}</div><div class="text-xs mt-1 text-emerald-700">${x[3]}</div></button>`)}
  </div>
  <div class="rounded-2xl px-5 py-3 text-sm bg-[#9b1b3a]/5 border border-[#9b1b3a]/15 text-slate-700 fade" key=${sel}><b style=${{color:RUBY}}>${k[1]}:</b> ${k[5]}</div>
  <div class="grid lg:grid-cols-2 gap-4">
   <${Card} class="p-5"><div class="flex items-center justify-between flex-wrap gap-2"><h3 class="font-semibold text-[#1c1417]">Sales by Channel <span class="text-slate-400 font-normal text-xs">(₹ Lakhs)</span></h3>
    <div class="flex gap-1 bg-stone-100 rounded-full p-1">${chips.map(c=>html`<button key=${c} onClick=${()=>setCh(c)} class=${'px-3 py-1 text-xs rounded-full transition '+(ch===c?'bg-white shadow text-[#9b1b3a]':'text-slate-500')}>${c}</button>`)}</div></div>
    <div class="h-64 mt-3"><${ResponsiveContainer} width="100%" height="100%"><${BarChart} data=${SALES}><${CartesianGrid} strokeDasharray="3 3" vertical=${false} stroke="#eee"/><${XAxis} dataKey="m" fontSize=${12}/><${YAxis} fontSize=${12}/><${Tooltip}/><${Legend}/>
     ${(ch==='All'||ch==='Shopify')&&html`<${Bar} dataKey="Shopify" name="Shopify D2C" fill=${RUBY} radius=${[6,6,0,0]}/>`}
     ${(ch==='All'||ch==='UniCommerce')&&html`<${Bar} dataKey="UniCommerce" name="UniCommerce Marketplaces" fill=${GOLD} radius=${[6,6,0,0]}/>`}
    <//><//></div><//>
   <${Card} class="p-5"><h3 class="font-semibold text-[#1c1417]">Material Consumption vs Wastage</h3><p class="text-xs text-slate-400">Consumption in ₹ Lakhs · Wastage in % of consumed</p>
    <div class="h-64 mt-3"><${ResponsiveContainer} width="100%" height="100%"><${ComposedChart} data=${CONS}><${CartesianGrid} strokeDasharray="3 3" vertical=${false} stroke="#eee"/><${XAxis} dataKey="m" fontSize=${12}/><${YAxis} yAxisId="l" fontSize=${12}/><${YAxis} yAxisId="r" orientation="right" fontSize=${12}/><${Tooltip}/><${Legend}/>
     <${Bar} yAxisId="l" dataKey="Consumed" name="Consumed (₹L)" fill=${GOLD} radius=${[6,6,0,0]}/><${Line} yAxisId="r" type="monotone" dataKey="Wastage" name="Wastage (%)" stroke=${RUBY} strokeWidth=${2.5} dot=${{r:4}}/>
    <//><//></div><//>
  </div>
  <div class="grid lg:grid-cols-5 gap-4">
   <${Card} class="p-5 lg:col-span-3"><h3 class="font-semibold text-[#1c1417] mb-3">Best-Selling SKUs</h3>
    ${BEST.map((b,i)=>html`<div key=${b[1]} class="flex items-center gap-3 py-2 border-b border-stone-100 last:border-0"><span class="w-7 h-7 rounded-full text-xs flex items-center justify-center text-white" style=${{background:RUBY}}>${i+1}</span><div class="flex-1"><div class="text-sm font-medium">${b[0]}</div><div class="text-xs text-slate-400">${b[1]}</div></div><div class="text-sm font-semibold text-emerald-700">${b[2]} units</div></div>`)}
    <h3 class="font-semibold text-[#1c1417] mt-5 mb-3">Slow-Moving SKUs</h3>
    ${SLOW.map(b=>html`<div key=${b[1]} class="flex items-center gap-3 py-2 border-b border-stone-100 last:border-0"><div class="flex-1"><div class="text-sm font-medium">${b[0]}</div><div class="text-xs text-slate-400">${b[1]}</div></div><div class="text-xs text-slate-500">${b[2]} sold</div><span class="text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700">${b[3]} days stock</span></div>`)}<//>
   <${Card} class="p-5 lg:col-span-2"><div class="flex items-center justify-between mb-3"><h3 class="font-semibold text-[#1c1417]">Low-Stock & QC Alerts</h3><span class="text-xs px-2 py-1 rounded-full bg-rose-50 text-rose-700">${alerts.length+PQC.length} open</span></div>
    <div class="space-y-2 max-h-96 overflow-auto">${alerts.length===0&&html`<p class="text-sm text-slate-500">All materials are healthy. 🎉</p>`}
    ${alerts.map(m=>html`<div key=${m.id} class="flex items-start gap-3 p-3 rounded-xl bg-stone-50"><span class=${'mt-0.5 '+(m.hold?'text-rose-600':'text-amber-600')}><${Ic} n="alert" c="w-4 h-4"/></span><div class="flex-1 text-sm"><div class="font-medium">${m.name}</div><div class="text-xs text-slate-500">${m.hold?'Pending QC clearance':`${fmt(m.avail)} ${m.unit} left · reorder at ${fmt(m.reorder)}`}</div></div><${Badge} s=${status(m)}/></div>`)}
    ${PQC.map(p=>html`<div key=${p[0]} class="flex items-start gap-3 p-3 rounded-xl bg-stone-50"><span class="mt-0.5 text-rose-600"><${Ic} n="alert" c="w-4 h-4"/></span><div class="flex-1 text-sm"><div class="font-medium">${p[0]}</div><div class="text-xs text-slate-500">Pending QC · ${p[1]}</div></div><span class="px-2.5 py-1 rounded-full text-xs font-medium ring-1 bg-rose-50 text-rose-700 ring-rose-200 whitespace-nowrap">QC Pending</span></div>`)}</div>
    <button onClick=${()=>go('kosh')} class="mt-4 text-sm font-medium" style=${{color:RUBY}}>Open KOSH →</button><//>
  </div></div>`;
}

function Inp({label,children}){return html`<label class="block text-sm text-slate-600">${label}<div class="mt-1">${children}</div></label>`}
const fc='w-full rounded-xl border border-stone-300 bg-white px-3 py-2 outline-none focus:border-[#9b1b3a] focus:ring-2 focus:ring-[#9b1b3a]/15 text-sm';

function GRN({mats,onClose,onSave}){
 const [f,setF]=useState({sup:'',mat:'',ord:'',rec:'',acc:'',rej:''});const [err,setErr]=useState('');
 const sup=SUP.find(s=>s.id===f.sup);
 const opts=sup?mats.filter(m=>m.cat===sup.cat):[];
 const mat=mats.find(m=>m.id===f.mat);
 const set=(k,v)=>setF(o=>{const n={...o,[k]:v};
  if(k==='sup')n.mat='';
  if(k==='acc'&&n.rec!=='')n.rej=String(Math.max(0,Number(n.rec)-Number(v||0)));
  if(k==='rec'&&n.acc!=='')n.rej=String(Math.max(0,Number(v||0)-Number(n.acc)));
  return n});
 const submit=e=>{e.preventDefault();const o=+f.ord,r=+f.rec,a=+f.acc,j=+f.rej;
  if(!f.sup||!f.mat)return setErr('Please select a supplier and a material.');
  if(!(o>0)||!(r>0))return setErr('Ordered and received quantity must be greater than zero.');
  if(f.acc===''||f.rej==='')return setErr('Enter accepted and rejected quantities.');
  if(r>o)return setErr('Received quantity cannot exceed ordered quantity.');
  if(a+j!==r)return setErr('Accepted + Rejected must equal Received quantity.');
  onSave({sup:sup,mat:mat,o,r,a,j})};
 const num=k=>html`<input type="number" min="0" value=${f[k]} onInput=${e=>set(k,e.target.value)} class=${fc}/>`;
 return html`<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick=${onClose}>
  <form onSubmit=${submit} onClick=${e=>e.stopPropagation()} class="fade bg-white rounded-3xl w-full max-w-lg p-6 max-h-[92vh] overflow-auto shadow-2xl">
   <div class="flex items-center justify-between mb-4"><div><h3 class="serif text-2xl text-[#1c1417]">Record GRN</h3><p class="text-xs text-slate-500">Receive material into stock</p></div><button type="button" onClick=${onClose} class="p-2 rounded-full hover:bg-stone-100"><${Ic} n="x" c="w-5 h-5"/></button></div>
   <div class="space-y-3">
    <${Inp} label="Supplier"><select value=${f.sup} onChange=${e=>set('sup',e.target.value)} class=${fc}><option value="">Select supplier</option>${SUP.map(s=>html`<option key=${s.id} value=${s.id}>${s.name} (${s.cat})</option>`)}</select><//>
    <${Inp} label="Material"><select value=${f.mat} onChange=${e=>set('mat',e.target.value)} disabled=${!sup} class=${fc}><option value="">${sup?'Select material':'Choose a supplier first'}</option>${opts.map(m=>html`<option key=${m.id} value=${m.id}>${m.name}</option>`)}</select><//>
    ${mat&&html`<p class="text-xs text-slate-500">Current stock: ${fmt(mat.avail)} ${mat.unit}</p>`}
    <div class="grid grid-cols-2 gap-3"><${Inp} label="Qty Ordered">${num('ord')}<//><${Inp} label="Qty Received">${num('rec')}<//><${Inp} label="Accepted Qty">${num('acc')}<//><${Inp} label="Rejected Qty">${num('rej')}<//></div>
    ${err&&html`<p class="text-sm text-rose-600">${err}</p>`}
   </div>
   <div class="flex gap-3 mt-6"><button type="button" onClick=${onClose} class="flex-1 rounded-xl py-2.5 border border-stone-300 text-slate-600">Cancel</button><button class="flex-1 rounded-xl py-2.5 text-white font-medium" style=${{background:RUBY}}>Submit GRN</button></div>
  </form></div>`;
}

function Kosh({mats,log,onGrn,q,setQ,tab,setTab}){
 const [cat,setCat]=useState('All');const [st,setSt]=useState('All');const [sq,setSq]=useState('');
 const cats=['All',...new Set(M0.map(m=>m.cat))];
 const rows=mats.filter(m=>(cat==='All'||m.cat===cat)&&(st==='All'||status(m)===st)&&(m.name+m.id).toLowerCase().includes(q.toLowerCase()));
 const srows=SUP.filter(s=>(s.name+s.cat+s.id).toLowerCase().includes(sq.toLowerCase()));
 const tabs=[['materials','Material Master'],['suppliers','Suppliers & Artisans'],['grn','GRN Log']];
 const th='text-left font-medium px-4 py-3 whitespace-nowrap';const td='px-4 py-3 whitespace-nowrap';
 return html`<div class="space-y-5 fade">
  <div class="flex items-start justify-between flex-wrap gap-3"><div><h1 class="serif text-3xl text-[#1c1417]">KOSH</h1><p class="text-slate-500 text-sm">Raw material inventory & in-house assembly</p></div>
   <button onClick=${onGrn} class="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white text-sm font-medium shadow-sm hover:opacity-90" style=${{background:RUBY}}><${Ic} n="plus" c="w-4 h-4"/>Record GRN / Receive Material</button></div>
  <div class="flex gap-1 border-b border-stone-200 overflow-auto">${tabs.map(t=>html`<button key=${t[0]} onClick=${()=>setTab(t[0])} class=${'px-4 py-2.5 text-sm whitespace-nowrap border-b-2 -mb-px transition '+(tab===t[0]?'border-[#9b1b3a] text-[#9b1b3a] font-medium':'border-transparent text-slate-500 hover:text-slate-800')}>${t[1]}</button>`)}</div>
  ${tab==='materials'&&html`<${Card}><div class="p-4 flex flex-wrap gap-3">
    <div class="relative flex-1 min-w-[200px]"><span class="absolute left-3 top-2.5 text-slate-400"><${Ic} n="search" c="w-4 h-4"/></span><input value=${q} onInput=${e=>setQ(e.target.value)} placeholder="Search material name or ID" class=${fc+' pl-9'}/></div>
    <select value=${cat} onChange=${e=>setCat(e.target.value)} class=${fc+' !w-auto'}>${cats.map(c=>html`<option key=${c} value=${c}>${c==='All'?'All categories':c}</option>`)}</select>
    <select value=${st} onChange=${e=>setSt(e.target.value)} class=${fc+' !w-auto'}>${['All','In Stock','Low Stock','QC Hold'].map(c=>html`<option key=${c} value=${c}>${c==='All'?'All status':c}</option>`)}</select></div>
   <div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-stone-50 text-slate-500 text-xs uppercase"><tr>${['Material ID','Name','Category','Unit','Available','Reserved','Reorder Lvl','Avg Cost (₹)','Status'].map(h=>html`<th key=${h} class=${th}>${h}</th>`)}</tr></thead>
   <tbody>${rows.map(m=>html`<tr key=${m.id} class=${'border-t border-stone-100 hover:bg-stone-50 '+(m.flash?'bg-emerald-50':'')}><td class=${td+' text-slate-500'}>${m.id}</td><td class=${td+' font-medium'}>${m.name}</td><td class=${td}>${m.cat}</td><td class=${td}>${m.unit}</td><td class=${td+' font-semibold'}>${fmt(m.avail)}</td><td class=${td}>${fmt(m.res)}</td><td class=${td}>${fmt(m.reorder)}</td><td class=${td}>₹${m.cost.toFixed(2)}</td><td class=${td}><${Badge} s=${status(m)}/></td></tr>`)}
   ${rows.length===0&&html`<tr><td colSpan="9" class="text-center py-10 text-slate-400">No materials match your filters.</td></tr>`}</tbody></table></div><//>`}
  ${tab==='suppliers'&&html`<${Card}><div class="p-4"><div class="relative max-w-sm"><span class="absolute left-3 top-2.5 text-slate-400"><${Ic} n="search" c="w-4 h-4"/></span><input value=${sq} onInput=${e=>setSq(e.target.value)} placeholder="Search supplier or category" class=${fc+' pl-9'}/></div></div>
   <div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-stone-50 text-slate-500 text-xs uppercase"><tr>${['Supplier ID','Name','Material Category','Delivery Reliability','Rejection Rate','Payment Terms'].map(h=>html`<th key=${h} class=${th}>${h}</th>`)}</tr></thead>
   <tbody>${srows.map(s=>html`<tr key=${s.id} class="border-t border-stone-100 hover:bg-stone-50"><td class=${td+' text-slate-500'}>${s.id}</td><td class=${td+' font-medium'}>${s.name}</td><td class=${td}>${s.cat}</td>
    <td class=${td}><div class="flex items-center gap-2"><div class="w-20 h-1.5 rounded-full bg-stone-200"><div class="h-1.5 rounded-full" style=${{width:s.rel+'%',background:s.rel>=92?'#059669':s.rel>=88?GOLD:'#d97706'}}></div></div>${s.rel}%</div></td>
    <td class=${td+' '+(s.rej>=4?'text-rose-600 font-medium':'')}>${s.rej}%</td><td class=${td}>${s.terms}</td></tr>`)}
   ${srows.length===0&&html`<tr><td colSpan="6" class="text-center py-10 text-slate-400">No suppliers found.</td></tr>`}</tbody></table></div><//>`}
  ${tab==='grn'&&html`<${Card}>${log.length===0?html`<div class="text-center py-14 text-slate-500"><p>No GRNs recorded in this session yet.</p><button onClick=${onGrn} class="mt-3 text-sm font-medium" style=${{color:RUBY}}>Record your first GRN →</button></div>`:html`<div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-stone-50 text-slate-500 text-xs uppercase"><tr>${['GRN No.','Time','Supplier','Material','Ordered','Received','Accepted','Rejected'].map(h=>html`<th key=${h} class=${th}>${h}</th>`)}</tr></thead><tbody>${log.map(g=>html`<tr key=${g.no} class="border-t border-stone-100"><td class=${td+' text-slate-500'}>${g.no}</td><td class=${td}>${g.t}</td><td class=${td}>${g.sup}</td><td class=${td+' font-medium'}>${g.mat}</td><td class=${td}>${fmt(g.o)}</td><td class=${td}>${fmt(g.r)}</td><td class=${td+' text-emerald-700 font-medium'}>${fmt(g.a)}</td><td class=${td+' text-rose-600'}>${fmt(g.j)}</td></tr>`)}</tbody></table></div>`}<//>`}
 </div>`;
}

function App(){
 const [auth,setAuth]=useState(false);const [mod,setMod]=useState('hq');const [mats,setMats]=useState(M0);
 const [log,setLog]=useState([]);const [modal,setModal]=useState(false);const [toast,setToast]=useState('');
 const [q,setQ]=useState('');const [tab,setTab]=useState('materials');const [gq,setGq]=useState('');const [side,setSide]=useState(false);
 const [bell,setBell]=useState(true);const [nOpen,setNOpen]=useState(false);
 const go=k=>{setMod(k);setSide(false);setGq('')};
 const save=({sup,mat,o,r,a,j})=>{
  setMats(ms=>ms.map(m=>m.id===mat.id?{...m,avail:m.avail+a,flash:1}:m));
  setTimeout(()=>setMats(ms=>ms.map(m=>({...m,flash:0}))),2500);
  setLog(l=>[{no:'GRN-'+(2401+l.length),t:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}),sup:sup.name,mat:mat.name,o,r,a,j},...l]);
  setModal(false);setTab('materials');setMod('kosh');setToast(`GRN saved: +${fmt(a)} ${mat.unit} added to ${mat.name}`);setTimeout(()=>setToast(''),3500)};
 const res=useMemo(()=>{const t=gq.trim().toLowerCase();if(!t)return[];
  return [...MODS.filter(m=>(m[1]+m[2]).toLowerCase().includes(t)).map(m=>({k:'m',id:m[0],l:m[1],s:m[2]})),
   ...mats.filter(m=>(m.name+m.id).toLowerCase().includes(t)).slice(0,5).map(m=>({k:'x',id:m.id,l:m.name,s:'Material · '+m.id}))]},[gq,mats]);
 const pick=r=>{if(r.k==='m')go(r.id);else{setMod('kosh');setTab('materials');setQ(r.l);setSide(false)}setGq('')};
 if(!auth)return html`<${Login} onEnter=${()=>setAuth(true)}/>`;
 const cur=MODS.find(m=>m[0]===mod);
 const alertN=mats.filter(m=>status(m)!=='In Stock').length;
 return html`<div class="min-h-screen flex">
  ${side&&html`<div class="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick=${()=>setSide(false)}></div>`}
  <aside class=${'fixed lg:sticky top-0 z-40 h-screen w-64 shrink-0 flex flex-col bg-[#1c1417] text-white transition-transform '+(side?'translate-x-0':'-translate-x-full lg:translate-x-0')}>
   <div class="px-5 py-5 flex items-center gap-2 text-[#e3c677]"><${Ic} n="gem" c="w-6 h-6"/><div><div class="serif tracking-[0.2em] leading-none">RAANGVERSE</div><div class="text-[10px] text-white/40 mt-1">by Ruby Raang</div></div></div>
   <nav class="flex-1 overflow-y-auto px-3 pb-4 space-y-0.5">${MODS.map(m=>html`<button key=${m[0]} onClick=${()=>go(m[0])} class=${'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition text-left '+(mod===m[0]?'bg-[#9b1b3a] text-white':'text-white/65 hover:bg-white/5 hover:text-white')}>
    <${Ic} n=${m[3]} c=${'w-[18px] h-[18px] '+(mod===m[0]?'text-[#e3c677]':'')}/><span class="flex-1 tracking-wide">${m[1]}</span>
    ${m[4]?'':html`<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-[#e3c677]/80">Phase ${m[5]}</span>`}</button>`)}</nav>
   <button onClick=${()=>{setAuth(false);setMod('hq')}} class="m-3 flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/5"><${Ic} n="out" c="w-[18px] h-[18px]"/>Sign out</button>
  </aside>
  <div class="flex-1 min-w-0">
   <header class="sticky top-0 z-20 bg-[#faf7f3]/90 backdrop-blur border-b border-stone-200 px-4 lg:px-8 py-3 flex items-center gap-3">
    <button class="lg:hidden p-2 -ml-2" onClick=${()=>setSide(true)}><${Ic} n="menu"/></button>
    <div class="relative flex-1 max-w-md"><span class="absolute left-3 top-2.5 text-slate-400"><${Ic} n="search" c="w-4 h-4"/></span>
     <input value=${gq} onInput=${e=>setGq(e.target.value)} placeholder="Search modules or materials…" class="w-full rounded-full border border-stone-300 bg-white pl-9 pr-4 py-2 text-sm outline-none focus:border-[#9b1b3a]"/>
     ${gq.trim()&&html`<div class="absolute top-11 left-0 right-0 bg-white rounded-2xl border border-stone-200 shadow-xl overflow-hidden fade">${res.length?res.map(r=>html`<button key=${r.k+r.id} onClick=${()=>pick(r)} class="w-full text-left px-4 py-2.5 hover:bg-stone-50 text-sm"><div class="font-medium">${r.l}</div><div class="text-xs text-slate-400">${r.s}</div></button>`):html`<div class="px-4 py-3 text-sm text-slate-400">No results</div>`}</div>`}</div>
    <div class="flex-1"></div>
    <div class="relative"><button onClick=${()=>{setNOpen(!nOpen);setBell(false)}} class="relative p-2 rounded-full hover:bg-stone-200/60"><${Ic} n="bell"/>${bell&&html`<span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#faf7f3]" style=${{background:RUBY}}></span>`}</button>
     ${nOpen&&html`<div class="absolute right-0 top-11 w-72 bg-white rounded-2xl border border-stone-200 shadow-xl p-2 fade">${[[`${alertN} materials need attention in KOSH`,'kosh'],['42 orders pending dispatch',''],['Meta ROAS crossed 3.8x this week','']].map((n,i)=>html`<button key=${i} onClick=${()=>{setNOpen(false);if(n[1])go(n[1])}} class="w-full text-left px-3 py-2.5 rounded-xl text-sm hover:bg-stone-50">${n[0]}</button>`)}</div>`}</div>
    <div class="flex items-center gap-2"><div class="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold" style=${{background:`linear-gradient(135deg,${RUBY},#5c0f23)`}}>NG</div><div class="hidden sm:block leading-tight"><div class="text-sm font-medium">Nikhil Gupta</div><div class="text-xs text-slate-400">Management</div></div></div>
   </header>
   <main class="p-4 lg:p-8" onClick=${()=>nOpen&&setNOpen(false)}>
    ${mod==='hq'&&html`<${HQ} mats=${mats} go=${go}/>`}
    ${mod==='kosh'&&html`<${Kosh} mats=${mats} log=${log} onGrn=${()=>setModal(true)} q=${q} setQ=${setQ} tab=${tab} setTab=${setTab}/>`}
    ${!cur[4]&&html`<${Soon} m=${cur}/>`}
   </main>
  </div>
  ${modal&&html`<${GRN} mats=${mats} onClose=${()=>setModal(false)} onSave=${save}/>`}
  ${toast&&html`<div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] fade flex items-center gap-2 bg-[#1c1417] text-white text-sm px-5 py-3 rounded-full shadow-xl"><span class="text-emerald-400"><${Ic} n="check" c="w-4 h-4"/></span>${toast}</div>`}
 </div>`;
}
export default App;

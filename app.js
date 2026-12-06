'use strict';

const $ = selector => document.querySelector(selector);
const paths = {
  overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"/>',
  box:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5"/>',
  people:'<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20v-2c0-3 3-5 6.5-5s6.5 2 6.5 5v2 M16 5a3.2 3.2 0 0 1 0 6 M17 14c2.6.3 4.5 2 4.5 4v2"/>',
  chart:'<path d="M3 4v16h18 M7 14l4-5 4 3 5-7"/>',
  settings:'<path d="m10 3 4 0 .6 2.2 2 .9 2.1-.8 2 3.4-1.6 1.6v2.5l1.6 1.6-2 3.5-2.2-.7-2 1-.6 2.2h-4l-.6-2.2-2-.9-2.1.7-2-3.5 1.6-1.6v-2.5L3.2 9l2-3.5 2.1.8 2-.9L10 3Z"/><circle cx="12" cy="11.8" r="3"/>',
  store:'<path d="M3 10h18l-2-6H5l-2 6Z M4 10v9h16v-9 M9 19v-6h6v6 M3 10q2 4 4.5 0 2 4 4.5 0 2 4 4.5 0 2 4 4.5 0"/>',
  panel:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  menu:'<path d="M3 6h18 M3 12h18 M3 18h18"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5 M17 3v5 M3 10h18"/>',
  down:'<path d="m7 10 5 5 5-5"/>',export:'<path d="M12 3v12 M7 10l5 5 5-5 M4 15v5h16v-5"/>',
  up:'<path d="m4 16 6-6 4 3 6-8 M14 5h6v6"/>',drop:'<path d="m4 7 6 6 4-3 6 8 M14 18h6v-6"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="m4 6 13-3v3 M16 11h5v5h-5a2.5 2.5 0 0 1 0-5Z"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',arrowUp:'<path d="M6 18 18 6 M7 6h11v11"/>',close:'<path d="m6 6 12 12 M18 6 6 18"/>',
  receipt:'<path d="M5 3l2 1 2-1 3 1 3-1 2 1 2-1v18l-2-1-2 1-3-1-3 1-2-1-2 1V3Z M8 8h8 M8 12h8 M8 16h4"/>'
};
const icon = key => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+paths[key]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el => {el.innerHTML = icon(el.dataset.icon)});
const views = {
  ringkasan:['Ringkasan','overview','Pantau performa penjualan produk digitalmu.'],
  pesanan:['Pesanan','bag','Semua transaksi produk digital di tokomu.'],
  produk:['Produk','box','Katalog produk digital Studio Dimas.'],
  pelanggan:['Pelanggan','people','Lihat pelanggan dan riwayat belanja mereka.'],
  analitik:['Analitik','chart','Telusuri pendapatan dan kontribusi setiap produk.'],
  pengaturan:['Pengaturan','settings','Sesuaikan pengalaman workspace di perangkat ini.']
};
const products = [
  {name:'Orbit UI Kit',type:'UI Kit',price:179000,colors:['#d4b6fa','#8055c6'],art:'orbit'},
  {name:'Notion Life Planner',type:'Template Notion',price:89000,colors:['#b7d4ad','#6b8c71'],art:'steps'},
  {name:'Grain Supply Vol. 01',type:'Paket tekstur',price:129000,colors:['#f3c59f','#ad634d'],art:'sun'},
  {name:'Aether Icon Set',type:'Paket ikon',price:79000,colors:['#a8c9f3','#4470a7'],art:'tiles'},
  {name:'Forma Slide Deck',type:'Template presentasi',price:109000,colors:['#f1b9c9','#96556f'],art:'fan'}
];
const first = ['Alya','Raka','Nadia','Fajar','Sinta','Ardi','Putri','Rizky','Tiara','Bayu','Dewi','Reza','Citra','Farah','Davin','Kinan','Naufal','Bima','Anisa','Gita'];
const last = ['Pratama','Wijaya','Lestari','Hartono','Kusuma','Setiawan','Permata','Saputra','Anggara','Utami','Ramadhan','Amalia','Surya'];
const customers = first.flatMap((f,i)=>last.map((l,j)=>({id:i*last.length+j,name:f+' '+l})));
const DAY = 86400000;
const lastDate = Date.UTC(2026,11,6);
const number = new Intl.NumberFormat('id-ID');
const money = n => 'Rp'+number.format(Math.round(n));
const shortDate = (d,year=false)=>new Intl.DateTimeFormat('id-ID',{timeZone:'UTC',day:'numeric',month:'short',...(year?{year:'numeric'}:{})}).format(d);
let seed = 6217;
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const orders = [];
for(let day=0;day<180;day++){
  const date = lastDate-(179-day)*DAY;
  const count = Math.max(2,Math.round(4+day*.044+3*Math.sin(day*.34)+2.2*Math.sin(day*.85)+2.3*random()));
  for(let n=0;n<count;n++){
    const pick=random(), product=pick<.37?0:pick<.60?1:pick<.77?2:pick<.92?3:4;
    orders.push({id:'LM-'+(1001+orders.length),date,product,customer:Math.floor(random()*customers.length),amount:products[product].price});
  }
}
orders.reverse();
const state={view:'ringkasan',days:30,interval:'Harian',page:0,query:''};
function setting(key,fallback){try{return localStorage.getItem('luma.'+key)||fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem('luma.'+key,value)}catch{}}
const motion = setting('motion','system');
document.documentElement.dataset.motion=motion;
function inRange(offset=0){const end=lastDate-offset*state.days*DAY,start=end-(state.days-1)*DAY;return orders.filter(o=>o.date>=start && o.date<=end)}
function summarize(rows){const revenue=rows.reduce((s,o)=>s+o.amount,0);return {revenue,count:rows.length,people:new Set(rows.map(o=>o.customer)).size,average:rows.length?revenue/rows.length:0}}
function ranked(rows){return products.map((p,i)=>({...p,id:i,...summarize(rows.filter(o=>o.product===i))})).sort((a,b)=>b.count-a.count)}
function buckets(rows,step=1){
  const start=lastDate-(state.days-1)*DAY;
  const bins=Array.from({length:Math.ceil(state.days/step)},(_,i)=>({date:start+i*step*DAY,rows:[]}));
  rows.forEach(o=>bins[Math.floor((o.date-start)/DAY/step)].rows.push(o));
  return bins.map(b=>({date:b.date,...summarize(b.rows)}));
}
function delta(now,before){
  if(!before)return '';
  const change=(now-before)/before*100;
  return '<span class="delta '+(change<0?'negative':'')+'">'+icon(change<0?'drop':'up')+(change>=0?'+':'−')+Math.abs(change).toLocaleString('id-ID',{maximumFractionDigits:1})+'%</span>';
}
function artwork(p){
  const shapes={
    orbit:'<g transform="rotate(-32 50 50)" stroke-width="3">'+Array.from({length:9},(_,i)=>'<ellipse cx="50" cy="'+(32+i*4)+'" rx="30" ry="13"/>').join('')+'</g>',
    steps:Array.from({length:7},(_,i)=>'<path d="m'+(7+i*4)+' '+(70-i*6)+' 34-16 31 10-34 16z"/>').join(''),
    sun:Array.from({length:22},(_,i)=>'<path d="M'+(5+i*3)+' 93Q50 4 '+(32+i*3)+' 16"/>').join(''),
    tiles:'<g transform="rotate(-30 50 50)">'+Array.from({length:9},(_,i)=>'<rect x="'+(15+i%3*23)+'" y="'+(16+Math.floor(i/3)*23)+'" width="20" height="20" rx="6"/>').join('')+'</g>',
    fan:Array.from({length:16},(_,i)=>'<ellipse cx="49" cy="49" rx="32" ry="13" transform="rotate('+i*10+' 49 49)"/>').join('')
  };
  return '<span class="art" style="background:linear-gradient(145deg,'+p.colors.join(',')+')"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#fff" stroke-opacity=".82" stroke-width="1.8">'+shapes[p.art]+'</g></svg></span>';
}
function dateControl(){return '<label class="select-wrap">'+icon('calendar')+'<span>'+state.days+' hari terakhir</span>'+icon('down')+'<select id="period" aria-label="Periode laporan">'+[7,30,90].map(n=>'<option value="'+n+'" '+(n===state.days?'selected':'')+'>'+n+' hari terakhir</option>').join('')+'</select></label>'}
function intro(){
  const [title,,description]=views[state.view],showPeriod=!['produk','pengaturan'].includes(state.view);
  return '<div class="page-intro"><div><h1>'+title+'</h1><p class="subtitle">'+description+'</p></div><div class="actions">'+(showPeriod?dateControl():'')+(showPeriod?'<button class="btn primary" data-action="export">'+icon('export')+'Ekspor CSV</button>':'')+'</div></div>';
}
function hero(t,p){return '<section class="hero" aria-label="Ringkasan pendapatan"><img src="./assets/ribbon.webp" alt=""><div class="hero-copy"><div class="overline">'+icon('wallet')+'TOTAL PENDAPATAN</div><div class="hero-value">'+money(t.revenue)+'</div><div class="trend-row">'+delta(t.revenue,p.revenue)+'<span>vs. '+state.days+' hari sebelumnya</span></div></div></section>'}
function linePath(points){
  if(!points.length)return '';
  let d='M'+points[0].join(' ');
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],mid=(a[0]+b[0])/2;
    d+=' C'+mid+' '+a[1]+' '+mid+' '+b[1]+' '+b.join(' ');
  }return d;
}
function spark(values,color){
  const min=Math.min(...values),span=Math.max(...values)-min||1;
  const pts=values.map((v,i)=>[2+i*90/(values.length-1||1),32-(v-min)*24/span]);
  return '<svg class="spark" viewBox="0 0 95 40" aria-hidden="true"><path d="'+linePath(pts)+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round"/></svg>';
}
function metrics(rows,t,p){
  const bins=buckets(rows,Math.max(1,Math.floor(state.days/12)));
  return '<section class="kpis" aria-label="Metrik penjualan">'+[
    ['Total pesanan','bag','purple','count','#ac8ce5'],['Total pelanggan','people','blue','people','#90b2df'],['Rata-rata pesanan','receipt','amber','average','#dbb87e']
  ].map(([label,ic,cls,k,color])=>'<article class="card kpi"><div class="metric-label"><span class="metric-icon '+cls+'">'+icon(ic)+'</span>'+label+'</div><strong>'+(k==='average'?money(t[k]):number.format(t[k]))+'</strong>'+delta(t[k],p[k])+spark(bins.map(b=>b[k]),color)+'</article>').join('')+'</section>';
}
function chart(rows){
  const step=state.interval==='Harian'?1:7;
  const data=buckets(rows,step);
  const W=550,H=180,left=48,right=9,top=12,base=149;
  const highest=Math.max(...data.map(b=>b.revenue),1);
  const unit=highest>4000000?1000000:highest>1500000?500000:250000;
  const max=Math.ceil(highest/(3*unit))*3*unit;
  const pts=data.map((b,i)=>[data.length===1?(W+left-right)/2:left+(W-left-right)*i/(data.length-1),base-(base-top)*b.revenue/max]);
  const d=linePath(pts);
  const frames=Array.from({length:4},(_,i)=>{
    const y=top+(base-top)*i/3,val=max*(1-i/3);
    const label=val===0?'Rp0':val>=1000000?'Rp'+(val/1000000).toLocaleString('id-ID',{maximumFractionDigits:2})+' jt':'Rp'+Math.round(val/1000)+' rb';
    return '<text x="0" y="'+(y+4)+'">'+label+'</text><path d="M'+left+' '+y+'H'+(W-right)+'" stroke="#e6e4eb" stroke-dasharray="3 4"/>';
  }).join('');
  const ticks=[...new Set(Array.from({length:Math.min(5,data.length)},(_,i)=>Math.round(i*(data.length-1)/(Math.min(5,data.length)-1||1))))];
  const labels=ticks.map((n,i)=>'<text x="'+pts[n][0]+'" y="173" text-anchor="'+(ticks.length===1?'middle':i===0?'start':i===ticks.length-1?'end':'middle')+'">'+shortDate(data[n].date)+'</text>').join('');
  return '<article class="card panel chart-card"><div class="panel-head"><div><h2>Tren pendapatan</h2><p class="sub">'+shortDate(lastDate-(state.days-1)*DAY)+' – '+shortDate(lastDate,true)+'</p></div><div class="segment" role="group" aria-label="Interval grafik">'+['Harian','Mingguan'].map(g=>'<button data-interval="'+g+'" aria-pressed="'+(g===state.interval)+'" class="'+(g===state.interval?'selected':'')+'">'+g+'</button>').join('')+'</div></div><div class="key">Pendapatan</div><div class="plot"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Grafik pendapatan '+state.interval.toLowerCase()+'"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#ae83ec" stop-opacity=".32"/><stop offset="1" stop-color="#b68ded" stop-opacity=".015"/></linearGradient></defs><g font-size="10" fill="#7e7d88">'+frames+labels+'</g><path d="'+d+' L'+pts.at(-1)[0]+' '+base+' L'+pts[0][0]+' '+base+'Z" fill="url(#fill)"/><path class="curve" d="'+d+'" pathLength="1" stroke="#9361dd" stroke-width="2.7" stroke-linecap="round" fill="none"/>'+pts.map(([x,y],i)=>'<g class="point" data-tip="'+shortDate(data[i].date)+' · '+money(data[i].revenue)+'" data-x="'+x/W*100+'"><circle cx="'+x+'" cy="'+y+'" r="'+(pts.length<3?3:0)+'" fill="#9361dd"/><rect x="'+(x-((W-left-right)/data.length)/2)+'" y="'+top+'" width="'+((W-left-right)/data.length+1)+'" height="'+(base-top)+'" fill="transparent"/></g>').join('')+'</svg><div class="chart-tip" hidden></div></div></article>';
}
function topProducts(rows,all=false){return '<article class="card panel"><div class="panel-head"><div><h2>Produk terlaris</h2><p class="sub">Berdasarkan jumlah terjual</p></div><button class="iconbtn" data-view="produk" aria-label="Lihat semua produk">'+icon('arrowUp')+'</button></div>'+ranked(rows).slice(0,all?5:4).map(p=>'<button class="product-row" data-product="'+p.id+'">'+artwork(p)+'<span class="product-name"><strong>'+p.name+'</strong><small>'+p.type+'</small></span><span class="amount"><strong>'+money(p.revenue)+'</strong><small>'+p.count+' terjual</small></span></button>').join('')+'</article>'}
function table(head,body){return '<div class="table-wrap"><table><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>'}
function orderTable(rows){return table(['Pesanan','Pelanggan','Produk','Tanggal','Total','Status'],rows.map(o=>'<tr><td><button class="text-btn" data-order="'+o.id+'">#'+o.id+'</button></td><td>'+customers[o.customer].name+'</td><td>'+products[o.product].name+'</td><td>'+shortDate(o.date)+'</td><td>'+money(o.amount)+'</td><td><span class="badge">Lunas</span></td></tr>').join(''))}
function overview(rows){
  const t=summarize(rows),p=summarize(inRange(1));
  return hero(t,p)+metrics(rows,t,p)+'<div class="analytics-grid">'+chart(rows)+topProducts(rows)+'</div><article class="card panel orders-panel"><div class="panel-head"><h2>Pesanan terbaru</h2><button class="text-btn" data-view="pesanan">Lihat semua '+icon('arrow')+'</button></div>'+orderTable(rows.slice(0,5))+'</article>';
}
function customerList(rows){
  const map=new Map();
  for(const o of rows){
    if(!map.has(o.customer))map.set(o.customer,{...customers[o.customer],total:0,count:0});
    const c=map.get(o.customer); c.count++;c.total+=o.amount;
  }return [...map.values()].sort((a,b)=>b.total-a.total);
}
const perPage=12;
function listBody(rows){
  const isOrders=state.view==='pesanan',q=state.query.trim().toLowerCase();
  const data=isOrders?rows.filter(o=>[o.id,customers[o.customer].name,products[o.product].name].join(' ').toLowerCase().includes(q)):customerList(rows).filter(c=>c.name.toLowerCase().includes(q));
  const page=data.slice(state.page*perPage,(state.page+1)*perPage);
  const content=isOrders?orderTable(page):table(['Pelanggan','Jumlah pesanan','Total belanja'],page.map(c=>'<tr><td><button class="text-btn" data-customer="'+c.id+'">'+c.name+'</button></td><td>'+c.count+'</td><td>'+money(c.total)+'</td></tr>').join(''));
  return (data.length?content:'<p class="empty">Tidak ada hasil untuk pencarian ini.</p>')+'<div class="pager"><span>'+number.format(data.length)+' '+(isOrders?'pesanan':'pelanggan')+'</span><div class="actions"><button class="btn" data-page="-1" '+(!state.page?'disabled':'')+'>Sebelumnya</button><span>'+(data.length?state.page+1:0)+' / '+Math.ceil(data.length/perPage)+'</span><button class="btn" data-page="1" '+((state.page+1)*perPage>=data.length?'disabled':'')+'>Berikutnya</button></div></div>';
}
function listing(rows){const term=state.view==='pesanan'?'pesanan':'pelanggan';return '<article class="card panel"><div class="page-controls"><h2>Daftar '+term+'</h2><input class="field small-field" id="filter" type="search" aria-label="Cari '+term+'" placeholder="Cari '+term+'…"></div><div id="listing">'+listBody(rows)+'</div></article>'}
function catalog(){return '<div class="catalog">'+products.map((p,id)=>'<button class="card" data-product="'+id+'">'+artwork(p)+'<div class="catalog-info"><small>'+p.type+'</small><h2>'+p.name+'</h2><span>'+money(p.price)+'</span></div></button>').join('')+'</div>'}
function settings(){return '<article class="card panel settings-card"><h2>Preferensi tampilan</h2><div class="setting"><div><label for="motion">Animasi antarmuka</label><p class="sub">Tersimpan di browser ini.</p></div><select id="motion"><option value="system">Ikuti perangkat</option><option value="off">Nonaktif</option></select></div><div class="setting"><div><strong>Sumber data</strong><p class="sub">Data contoh Studio Dimas hingga 6 Desember 2026.</p></div></div></article>'}
function currentView(){const v=location.hash.slice(1);return Object.hasOwn(views,v)?v:'ringkasan'}
function render(){
  state.view=currentView();
  const [name]=views[state.view];
  document.title=name+' · Luma Studio'; $('#crumb').textContent=name;
  $('#nav').innerHTML=Object.entries(views).filter(([v])=>v!=='pengaturan').map(([v,[title,ic]])=>'<button data-view="'+v+'" '+(v===state.view?'aria-current="page"':'')+' class="nav-item '+(v===state.view?'active':'')+'">'+icon(ic)+title+'</button>').join('');
  $('.settings-link').classList.toggle('active',state.view==='pengaturan');
  const rows=inRange();
  const pages={ringkasan:()=>overview(rows),produk:catalog,pesanan:()=>listing(rows),pelanggan:()=>listing(rows),analitik:()=>'<div class="analytics-grid">'+chart(rows)+topProducts(rows,true)+'</div>',pengaturan:settings};
  $('#main').innerHTML='<div class="view-enter">'+intro()+pages[state.view]()+'</div>';
  if($('#motion'))$('#motion').value=document.documentElement.dataset.motion;
}
function setMenu(open){$('#sidebar').classList.toggle('open',open);$('#scrim').classList.toggle('on',open);$('#menu').setAttribute('aria-expanded',String(open));if(open)$('#nav button').focus()}
function navigate(v){setMenu(false);if($('#dialog').open)$('#dialog').close();if(location.hash.slice(1)!==v)location.hash=v}
window.addEventListener('hashchange',()=>{state.page=0;state.query='';render();window.scrollTo(0,0);$('#main').focus({preventScroll:true})});
function modal(title,body){
  $('#dialog-content').innerHTML='<div class="dialog-head"><h2 id="dialog-title">'+title+'</h2><button class="iconbtn" data-action="close" aria-label="Tutup">'+icon('close')+'</button></div>'+body;
  $('#dialog').setAttribute('aria-labelledby','dialog-title');
  if(!$('#dialog').open)$('#dialog').showModal();
}
function detailRows(list){return list.map(([k,v])=>'<div class="detail-row"><span>'+k+'</span><strong>'+v+'</strong></div>').join('')}
function productDetail(id){const p=products[id],t=summarize(inRange().filter(o=>o.product===id));modal(p.name,'<div class="detail">'+artwork(p)+detailRows([['Kategori',p.type],['Harga',money(p.price)],['Terjual · '+state.days+' hari',t.count],['Pendapatan',money(t.revenue)]])+'</div>')}
function orderDetail(id){const o=orders.find(row=>row.id===id);modal('Pesanan #'+o.id,detailRows([['Pelanggan',customers[o.customer].name],['Produk',products[o.product].name],['Tanggal',shortDate(o.date,true)],['Status','Lunas'],['Total pembayaran',money(o.amount)]]))}
function customerDetail(id){const list=inRange().filter(o=>o.customer===id);modal(customers[id].name,detailRows([['Pesanan · '+state.days+' hari',list.length],['Total belanja',money(summarize(list).revenue)]])+'<div class="results">'+list.map(o=>'<button data-order="'+o.id+'">'+icon('receipt')+'#'+o.id+' · '+shortDate(o.date)+' · '+money(o.amount)+'</button>').join('')+'</div>')}
function searchResults(value){
  const q=value.trim().toLowerCase();
  const links=Object.entries(views).filter(([,v])=>v[0].toLowerCase().includes(q)).map(([k,v])=>'<button data-view="'+k+'">'+icon(v[1])+v[0]+'</button>');
  const items=products.map((p,id)=>({...p,id})).filter(p=>p.name.toLowerCase().includes(q)).map(p=>'<button data-product="'+p.id+'">'+icon('box')+p.name+'</button>');
  $('#results').innerHTML=[...links,...items].join('')||'<p class="empty">Halaman atau produk tidak ditemukan.</p>';
}
function openSearch(){modal('Cari di workspace','<input type="search" class="field" id="global-query" aria-label="Cari halaman atau produk" placeholder="Cari halaman atau produk…"><div class="results" id="results"></div>');searchResults('');$('#global-query').focus()}
let toastTimer;
function notify(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2500)}
function exportCsv(){
  const rows=inRange(),isPeople=state.view==='pelanggan';
  const data=isPeople?[['Pelanggan','Jumlah pesanan','Total belanja (IDR)'],...customerList(rows).map(c=>[c.name,c.count,c.total])]:[['Pesanan','Tanggal','Pelanggan','Produk','Total (IDR)','Status'],...rows.map(o=>[o.id,new Date(o.date).toISOString().slice(0,10),customers[o.customer].name,products[o.product].name,o.amount,'Lunas'])];
  const quote=v=>'"'+String(v).replaceAll('"','""')+'"';
  const blob=new Blob(['\uFEFF'+data.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='luma-'+(isPeople?'pelanggan':'pesanan')+'-'+state.days+'-hari.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Laporan CSV siap diunduh.');
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button');if(!b)return;
  if(b.dataset.view)return navigate(b.dataset.view);
  if(b.dataset.product!==undefined)return productDetail(Number(b.dataset.product));
  if(b.dataset.customer!==undefined)return customerDetail(Number(b.dataset.customer));
  if(b.dataset.order)return orderDetail(b.dataset.order);
  if(b.dataset.interval){state.interval=b.dataset.interval;$('.chart-card').outerHTML=chart(inRange());document.querySelector('[data-interval].selected').focus({preventScroll:true});return}
  if(b.dataset.page){state.page+=Number(b.dataset.page);$('#listing').innerHTML=listBody(inRange());return}
  if(b.dataset.action==='export')return exportCsv();
  if(b.dataset.action==='close')return $('#dialog').close();
  if(b.id==='menu')return setMenu(true);
  if(b.id==='search')openSearch();
});
document.addEventListener('input',e=>{
  if(e.target.id==='filter'){state.query=e.target.value;state.page=0;$('#listing').innerHTML=listBody(inRange())}
  if(e.target.id==='global-query')searchResults(e.target.value);
});
document.addEventListener('change',e=>{
  if(e.target.id==='period'){state.days=Number(e.target.value);state.page=0;state.query='';render();$('#period').focus({preventScroll:true})}
  if(e.target.id==='motion'){document.documentElement.dataset.motion=e.target.value;save('motion',e.target.value)}
});
document.addEventListener('pointerover',e=>{const p=e.target.closest('.point');if(!p)return;const tip=$('.chart-tip');tip.textContent=p.dataset.tip;tip.style.left=Math.max(17,Math.min(82,Number(p.dataset.x)))+'%';tip.hidden=false});
document.addEventListener('pointerout',e=>{if(e.target.closest('.point')&&$('.chart-tip'))$('.chart-tip').hidden=true});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape'&&$('#sidebar').classList.contains('open')){setMenu(false);$('#menu').focus()}});
$('#scrim').addEventListener('click',()=>setMenu(false));
$('#dialog').addEventListener('click',e=>{if(e.target===$('#dialog'))$('#dialog').close()});
render();

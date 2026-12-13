'use strict';
const $=s=>document.querySelector(s);
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
// type -> [tab label, colour, icon]
const TYPES={
'Restaurant':['Restaurants','#f0780a','<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.500 1.500-3.500 5-3.500 10H17"/>'],
'Cafe':['Cafes','#a9713c','<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h1.500a2.500 2.500 0 0 1 0 5H16M8 3v2M12 3v2"/>'],
'Bakery':['Bakeries','#cf8a1c','<path d="M5 11a4 4 0 0 1 2-7.500h10A4 4 0 0 1 19 11v9H5zM10 8v3M14 8v3"/>'],
'Dessert':['Desserts','#f0569a','<path d="m7 11 5 10 5-10M6 11h12M7 11a5 5 0 1 1 10 0"/>'],
'Bar & Winery':['Bars & Nightlife','#b0357c','<path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v7M8 21h8"/>'],
'Farm':['Farms & Orchards','#5c9f2c','<path d="M12 8c-3-3-7-1-7 4 0 4 3 9 5 9l2-1 2 1c2 0 5-5 5-9 0-5-4-7-7-4zM12 8c0-3 1-4 3-5"/>'],
'Grocery & Market':['Groceries & Markets','#3d9a6a','<path d="M3 4h2.500l2.500 11h10l2-8H6.500"/><circle cx="9" cy="19" r="1.500"/><circle cx="17" cy="19" r="1.500"/>'],
'Hotel':['Hotels','#7a5cf0','<path d="M3 5v14M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12h.01"/>'],
'Beach':['Beaches','#0fa3c7','<path d="M4 12a8 8 0 0 1 16 0zM12 4v17M3 21h18"/>'],
'Park & Garden':['Parks & Gardens','#2fa84f','<path d="M12 3 6 11h3l-4 6h14l-4-6h3zM12 17v4"/>'],
'Nature & Hikes':['Nature & Hikes','#1f8a5b','<path d="m3 19 6-11 4 7 2-3 6 7z"/>'],
'Museum':['Museums','#c2437a','<path d="M3 9l9-5 9 5zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>'],
'Historic & Landmark':['Landmarks','#8a6d4f','<path d="M5 21V8l-1-4h3v2h3V4h4v2h3V4h3l-1 4v13zM10 21v-5a2 2 0 0 1 4 0v5"/>'],
'Place of Worship':['Places of Worship','#7d6bb0','<path d="M12 2v6M9.500 4.500h5M12 8l-6 5v8h12v-8zM10 21v-4a2 2 0 0 1 4 0v4"/>'],
'Street Art':['Street Art','#e2532f','<path d="M14 4 20 10 11 17 7 13zM7 13c-3 0-3 3-4 7 4 0 8 0 8-3"/>'],
'Amusement':['Amusement','#ef4444','<circle cx="12" cy="10" r="7"/><path d="M12 3v14M5 10h14M9 21l3-11 3 11"/>'],
'Zoo & Aquarium':['Animals & Wildlife','#6b8e23','<circle cx="6" cy="11" r="1.700"/><circle cx="10" cy="6" r="1.700"/><circle cx="15" cy="6" r="1.700"/><circle cx="19" cy="11" r="1.700"/><path d="M12.500 11c-3 0-5 3-5 5.500S10 19 12.500 19s5 0 5-2.500-2-5.500-5-5.500z"/>'],
'Entertainment':['Entertainment','#9b3fd1','<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'],
'Bookstore':['Bookstores','#2f6fde','<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>'],
'Library':['Libraries','#4a5fc1','<path d="M5 4h4v16H5zM9 6h4v14H9zM14 7l4-1 3 13-4 1z"/>'],
'Antiques & Vintage':['Antiques & Vintage','#a8742a','<path d="M8 3h8M9 3c0 4-4 5-4 10a7 7 0 0 0 14 0c0-5-4-6-4-10M6 12h12"/>'],
'Shop':['Shops','#d99a00','<path d="M5 8h14l1 13H4zM9 10V7a3 3 0 0 1 6 0v3"/>'],
'Wellness':['Spas & Fitness','#14a39a','<path d="M12 20c-5 0-9-3-9-8 4 0 7 2 9 8 2-6 5-8 9-8 0 5-4 8-9 8zM12 17c-3-5-3-9 0-13 3 4 3 8 0 13z"/>'],
'Veterinarian':['Veterinarians','#e0526b','<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>'],
'Transport':['Transport','#4d7c94','<path d="M7 3h10a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM5 11h14M8 21l2-3M16 21l-2-3M9 14.500h.01M15 14.500h.01"/>'],
'City & Area':['Cities & Areas','#5b6b86','<path d="M4 21V9h7v12M11 21V4h9v17M3 21h18M14.500 8h2M14.500 12h2M14.500 16h2M7 13h1M7 17h1"/>'],
'Other':['Other','#8e8e93','<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>']};
const LISTS={'':'All',F:'Favorites',V:'Visited',W:'Want to go',S:'Saved'};
const HEART='<path fill="currentColor" d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>',CHECK='<path d="m5 13 4 4L19 7" stroke-width="3"/>';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=760;
const state={type:'',list:'',country:'',q:''};
let P=[],shown=[],map,sel=null,limit=0;
const fold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const look=p=>p.l.includes('F')?'F':p.l.includes('V')?'V':'W';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ico=t=>`<i class="ico" style="--c:${TYPES[t][1]}">${svg(TYPES[t][2])}</i>`;
const area=p=>{const a=p.a.split(',').map(s=>s.trim()).filter(s=>s&&s!==p.c&&s!=='USA');
  if(p.c==='United States'&&a.length>1)return a.slice(-2).join(', ').replace(/ \d{5}$/,'');
  return [(a.at(-1)||'').replace(/^(\d{4} [A-Z]{2}|[\dA-Z]{0,2}-?\d{3,5}) /,''),p.c].filter(Boolean).join(', ')};

/* theme */
let theme;try{theme=localStorage.theme}catch{}
theme=theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const paintTheme=()=>{document.documentElement.dataset.theme=theme;$('#theme').innerHTML=svg(theme==='dark'?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M5 19l1.400-1.400M17.600 6.400 19 5"/>':'<path d="M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z"/>')};
paintTheme();$('#home').innerHTML=svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>');

/* map style, drawn to feel like Apple Maps */
function style(){
  const d=theme==='dark',c=d?{land:'#2b2d33',water:'#17324d',park:'#263f34',wood:'#27392f',sand:'#3b382f',urban:'#303238',bld:'#383b42',road:'#4a4e57',case:'#24262b',hwy:'#77673d',line:'#767b88',text:'#d8dae0',halo:'#1e2025',wtext:'#7fb0dc'}
  :{land:'#f7f5ef',water:'#9fd3f3',park:'#cdeabb',wood:'#d9edca',sand:'#f6ecc9',urban:'#f1eee8',bld:'#e6e2da',road:'#ffffff',case:'#dcd7cc',hwy:'#fbd973',line:'#b4aea6',text:'#4b4a4f',halo:'#ffffff',wtext:'#3f86b8'};
  const nm=['coalesce',['get','name_en'],['get','name:latin'],['get','name']];
  const z=(...s)=>['interpolate',['exponential',1.5],['zoom'],...s];
  const L=(id,sl,type,paint,extra={})=>({id,type,source:'m','source-layer':sl,paint,...extra});
  const lab=(id,sl,filter,size,extra={},paint={},lay={})=>L(id,sl,'symbol',{'text-color':c.text,'text-halo-color':c.halo,'text-halo-width':1.4,...paint},{filter,layout:{'text-field':nm,'text-font':['Noto Sans Regular'],'text-size':size,'text-max-width':8,...lay},...extra});
  const is=(...v)=>['in',['get','class'],['literal',v]];
  return{version:8,projection:{type:'globe'},glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sky:{'atmosphere-blend':['interpolate',['linear'],['zoom'],0,1,5,.8,7,0]},
  sources:{m:{type:'vector',url:'https://tiles.openfreemap.org/planet'}},
  layers:[{id:'bg',type:'background',paint:{'background-color':c.land}},
  L('urban','landuse','fill',{'fill-color':c.urban},{filter:is('residential','commercial','retail')}),
  L('wood','landcover','fill',{'fill-color':['match',['get','class'],'sand',c.sand,'ice',d?'#4a525c':'#fff',c.wood],'fill-opacity':.8},{filter:is('wood','grass','sand','ice')}),
  L('park','park','fill',{'fill-color':c.park,'fill-opacity':.75}),
  L('water','water','fill',{'fill-color':c.water}),
  L('river','waterway','line',{'line-color':c.water,'line-width':z(8,.5,16,5)}),
  L('bld','building','fill',{'fill-color':c.bld},{minzoom:14}),
  L('case','transportation','line',{'line-color':c.case,'line-width':z(8,1,12,3.500,16,15)},{minzoom:8,filter:is('motorway','trunk','primary','secondary','tertiary'),layout:{'line-cap':'round','line-join':'round'}}),
  L('minor','transportation','line',{'line-color':c.road,'line-width':z(12,.6,16,7)},{minzoom:12,filter:is('minor','service'),layout:{'line-cap':'round'}}),
  L('path','transportation','line',{'line-color':c.line,'line-width':1,'line-dasharray':[2,2]},{minzoom:14,filter:is('path','track')}),
  L('road','transportation','line',{'line-color':c.road,'line-width':z(8,.6,12,2.500,16,12)},{minzoom:8,filter:is('trunk','primary','secondary','tertiary'),layout:{'line-cap':'round','line-join':'round'}}),
  L('hwy','transportation','line',{'line-color':c.hwy,'line-width':z(5,.5,12,3,16,13)},{minzoom:5,filter:is('motorway'),layout:{'line-cap':'round','line-join':'round'}}),
  L('state','boundary','line',{'line-color':c.line,'line-width':.7,'line-dasharray':[3,2]},{minzoom:3,filter:['==',['get','admin_level'],4]}),
  L('border','boundary','line',{'line-color':c.line,'line-width':z(1,.6,6,1.600)},{filter:['all',['==',['get','admin_level'],2],['!=',['get','maritime'],1]]}),
  lab('l-road','transportation_name',['has','name'],11.5,{minzoom:13},{},{'symbol-placement':'line'}),
  lab('l-water','water_name',['has','name'],12,{},{'text-color':c.wtext,'text-halo-width':0},{'text-font':['Noto Sans Italic']}),
  lab('l-hood','place',is('suburb','neighbourhood','village'),11.5,{minzoom:11}),
  lab('l-town','place',is('town'),12.5,{minzoom:8}),
  lab('l-city','place',is('city'),z(4,11,11,17),{minzoom:4},{},{'text-font':['Noto Sans Bold'],'symbol-sort-key':['get','rank']}),
  lab('l-country','place',is('country'),z(1,10.5,6,17),{maxzoom:7},{},{'text-font':['Noto Sans Bold'],'symbol-sort-key':['get','rank']})]};
}

/* pins: filled = been there or saved, white = want to go, badge = favorite */
async function addPins(){
  await Promise.all(Object.entries(TYPES).flatMap(([t,[,col,path]])=>['F','V','W'].map(async k=>{
    const open=k==='W',fg=open?col:'#fff',bg=open?(theme==='dark'?'#f2f2f7':'#fff'):col;
    const s=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 48 48"><ellipse cx="24" cy="26" rx="17.500" ry="17.500" fill="#000" opacity=".16"/><circle cx="24" cy="24" r="17" fill="${bg}" stroke="${open?col:'#fff'}" stroke-width="2.500"/><g transform="translate(13.500 13.500) scale(.875)" fill="none" stroke="${fg}" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round">${path}</g>${k==='F'?'<circle cx="38" cy="10" r="8.500" fill="#fff"/><g transform="translate(31 3.200) scale(.58)" color="#ff375f">'+HEART+'</g>':''}</svg>`;
    const im=new Image(96,96);im.src='data:image/svg+xml,'+encodeURIComponent(s);await im.decode();
    const id=t+k;if(!map.hasImage(id))map.addImage(id,im,{pixelRatio:2});
  })));
}
const geo=()=>({type:'FeatureCollection',features:shown.map(p=>({type:'Feature',geometry:{type:'Point',coordinates:[p.x,p.y]},properties:{i:p.i,n:p.n,k:p.t+look(p)}}))});
async function layers(){
  await addPins();if(map.getSource('p'))return;
  const d=theme==='dark';
  map.addSource('p',{type:'geojson',data:geo(),cluster:true,clusterRadius:46,clusterMaxZoom:14});
  map.addLayer({id:'cl',type:'circle',source:'p',filter:['has','point_count'],paint:{'circle-color':'#0a7aff','circle-opacity':.93,'circle-stroke-color':'#fff','circle-stroke-width':2.5,'circle-radius':['interpolate',['linear'],['get','point_count'],2,15,50,21,400,30]}});
  map.addLayer({id:'cn',type:'symbol',source:'p',filter:['has','point_count'],layout:{'text-field':['get','point_count_abbreviated'],'text-font':['Noto Sans Bold'],'text-size':13,'text-allow-overlap':true},paint:{'text-color':'#fff'}});
  map.addLayer({id:'pt',type:'symbol',source:'p',filter:ptFilter(),layout:{'icon-image':['get','k'],'icon-size':['interpolate',['linear'],['zoom'],2,.62,12,.85],'icon-allow-overlap':true,'text-field':['step',['zoom'],'',11,['get','n']],'text-font':['Noto Sans Bold'],'text-size':11.5,'text-anchor':'top','text-offset':[0,1.5],'text-max-width':9,'text-optional':true},paint:{'text-color':d?'#fff':'#2c2c2e','text-halo-color':d?'#1e2025':'#fff','text-halo-width':1.5}});
  map.addSource('s',{type:'geojson',data:selGeo()});
  map.addLayer({id:'sel',type:'symbol',source:'s',layout:{'icon-image':['get','k'],'icon-size':1.35,'icon-allow-overlap':true,'icon-ignore-placement':true,'text-field':['get','n'],'text-font':['Noto Sans Bold'],'text-size':13,'text-anchor':'top','text-offset':[0,2],'text-max-width':10,'text-optional':true},paint:{'text-color':d?'#fff':'#2c2c2e','text-halo-color':d?'#1e2025':'#fff','text-halo-width':1.6}});
}
const ptFilter=()=>['all',['!',['has','point_count']],['!=',['get','i'],sel?sel.i:-1]];
const selGeo=()=>({type:'FeatureCollection',features:sel?[{type:'Feature',geometry:{type:'Point',coordinates:[sel.x,sel.y]},properties:{k:sel.t+look(sel),n:sel.n}}]:[]});
const pad=()=>phone()?{top:70,bottom:Math.round(innerHeight*.46),left:30,right:30}:{top:60,bottom:60,left:430,right:80};
const worldView=()=>({center:[-28,36],zoom:phone()?.9:Math.max(1.6,Math.log2(innerHeight/230)),pitch:0,bearing:0});
function frame(){
  if(!map)return;
  if(!shown.length)return;
  if(!state.type&&!state.list&&!state.country&&!state.q){map.flyTo({...worldView(),padding:pad(),duration:still?0:1600});return}
  const go=o=>map.flyTo({...o,padding:pad(),duration:still?0:1300});
  const my=y=>(1-Math.asinh(Math.tan(y*Math.PI/180))/Math.PI)/2,xs=shown.map(p=>(p.x+180)/360),ys=shown.map(p=>my(p.y));
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  if(x1-x0>.28)return go(worldView());
  const q=pad(),w=innerWidth-q.left-q.right,h=innerHeight-q.top-q.bottom;
  const zoom=Math.min(14,Math.log2(w/512/Math.max(x1-x0,1e-7)),Math.log2(h/512/Math.max(y1-y0,1e-7)))-.25;
  go({center:[(x0+x1)*180-180,Math.atan(Math.sinh(Math.PI*(1-y0-y1)))*180/Math.PI],zoom:Math.max(zoom,worldView().zoom)});
}

/* filtering + list */
const hit=(p,skip)=>(skip==='type'||!state.type||p.t===state.type)&&(!state.list||p.l.includes(state.list))&&(skip==='country'||!state.country||p.c===state.country)&&(!state.q||state.q.split(/\s+/).every(w=>p.s.includes(w)));
function update(move=true){
  shown=P.filter(p=>hit(p));limit=0;$('#results').replaceChildren();
  $('#count').textContent=shown.length.toLocaleString()+(shown.length===1?' place':' places');
  const n={};P.forEach(p=>{if(hit(p,'type'))n[p.t]=(n[p.t]||0)+1});
  document.querySelectorAll('.chip').forEach(b=>{const t=b.dataset.t,v=t?n[t]||0:Object.values(n).reduce((a,x)=>a+x,0);b.querySelector('small').textContent=v.toLocaleString();b.hidden=!v&&t!==state.type&&!!t;b.setAttribute('aria-pressed',t===state.type)});
  document.querySelectorAll('#lists button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===state.list));
  const cs={};P.forEach(p=>{if(p.c&&hit(p,'country'))cs[p.c]=(cs[p.c]||0)+1});
  if(state.country&&!cs[state.country])cs[state.country]=0;
  $('#country').replaceChildren(new Option('All countries',''),...Object.entries(cs).sort((a,b)=>b[1]-a[1]).map(([c,v])=>new Option(`${c} (${v})`,c)));$('#country').value=state.country;
  if(shown.length)more();else{$('#results').innerHTML='<li class="empty">No places match.<br><button>Clear filters</button></li>';$('.empty button').onclick=()=>{Object.assign(state,{type:'',list:'',country:'',q:''});$('#q').value='';update()}}
  if(move){const c=$('.chip[aria-pressed=true]'),r=$('#types');r.scrollTo({left:c.offsetLeft-r.offsetLeft-(r.clientWidth-c.offsetWidth)/2,behavior:still?'auto':'smooth'})}
  $('#results').scrollTop=0;map?.getSource('p')?.setData(geo());if(move)frame();
}
function more(){
  const f=document.createDocumentFragment();
  shown.slice(limit,limit+60).forEach(p=>{const li=document.createElement('li');li.innerHTML=`<button data-i="${p.i}" ${sel===p?'aria-current="true"':''}>${ico(p.t)}<div class="t"><b>${esc(p.n)}</b><span>${esc(area(p))}</span></div>${p.l.includes('F')?`<em class="badge" title="Favorite">${svg(HEART)}</em>`:p.l.includes('V')?`<em class="badge v" title="Visited">${svg(CHECK)}</em>`:''}</button>`;f.append(li)});
  limit+=60;$('#results').append(f);
}
$('#results').addEventListener('scroll',e=>{const t=e.target;if(limit<shown.length&&t.scrollTop+t.clientHeight>t.scrollHeight-500)more()});
$('#results').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)select(P[b.dataset.i])});
function select(p,fly=true){
  sel=p;document.querySelectorAll('#results [aria-current]').forEach(b=>b.removeAttribute('aria-current'));
  const card=$('#card');map?.getSource('s')?.setData(selGeo());if(map?.getLayer('pt'))map.setFilter('pt',ptFilter());
  if(!p){if(!card.hidden&&phone())snap(1);card.hidden=true;return}
  $(`#results [data-i="${p.i}"]`)?.setAttribute('aria-current','true');
  card.hidden=true;void card.offsetWidth;card.hidden=false;
  const u='https://maps.apple.com/?'+new URLSearchParams({q:p.n,ll:p.y+','+p.x});
  card.innerHTML=`<button class="x" aria-label="Close">${svg('<path d="M5 5l14 14M19 5 5 19" stroke-width="2.800"/>')}</button><div class="top">${ico(p.t)}<div><h2>${esc(p.n)}</h2><p>${esc(p.a||p.c)}</p></div></div><div class="tags"><span>${esc(p.t)}</span>${[...p.l].map(k=>`<span>${LISTS[k]}</span>`).join('')}</div><a class="go" target="_blank" rel="noopener" href="${esc(u)}">Open in Apple Maps</a>`;
  card.querySelector('.x').onclick=()=>select(null);
  if(phone())snap(2);
  if(fly&&map)map.flyTo({center:[p.x,p.y],zoom:Math.max(map.getZoom(),p.t==='City & Area'?10:14.5),padding:phone()?{top:60,bottom:250,left:0,right:0}:{top:0,bottom:140,left:388,right:0},duration:still?0:1900,curve:1.5});
}

/* phone sheet */
let detent=1;const stops=()=>{const h=innerHeight*.92;return[0,h-innerHeight*.45,h-84]};
function snap(i){detent=i;$('#panel').style.setProperty('--y',stops()[i]+'px')}
{let y0=null,s0,ly,lt,v=0;const pn=$('#panel');
 const down=e=>{if(!phone()||e.target.closest('button'))return;y0=e.clientY;s0=stops()[detent];ly=y0;lt=e.timeStamp;v=0;pn.classList.add('drag');e.currentTarget.setPointerCapture(e.pointerId)};
 const mv=e=>{if(y0===null)return;let y=s0+e.clientY-y0;if(y<0)y*=.25;pn.style.setProperty('--y',y+'px');v=(e.clientY-ly)/Math.max(1,e.timeStamp-lt);ly=e.clientY;lt=e.timeStamp};
 const up=e=>{if(y0===null)return;const moved=Math.abs(e.clientY-y0),end=s0+e.clientY-y0+v*180;y0=null;pn.classList.remove('drag');if(moved<5)return snap(detent===1?0:1);const s=stops();snap(s.indexOf(s.reduce((a,b)=>Math.abs(b-end)<Math.abs(a-end)?b:a)))};
 for(const el of[$('#grip'),$('header')]){el.onpointerdown=down;el.onpointermove=mv;el.onpointerup=el.onpointercancel=up}}
addEventListener('resize',()=>phone()&&snap(detent));
$('#q').addEventListener('focus',()=>phone()&&snap(0));

/* boot */
let deb;$('#q').addEventListener('input',e=>{clearTimeout(deb);deb=setTimeout(()=>{state.q=fold(e.target.value.trim());update()},220)});
$('#country').onchange=e=>{state.country=e.target.value;select(null);update()};
addEventListener('keydown',e=>{if(e.key==='Escape')select(null)});
(async()=>{
  try{const r=await fetch('places.json');if(!r.ok)throw 0;
    P=(await r.json()).map(([n,a,y,x,t,l,c])=>({n,a,y,x,t,l,c}))}
  catch{$('#stats').textContent='Places could not be loaded. Reload to try again.';return}
  const r=p=>({F:0,V:1,W:2}[look(p)]);P.sort((a,b)=>r(a)-r(b)||a.n.localeCompare(b.n));
  P.forEach((p,i)=>{p.i=i;p.s=fold([p.n,p.a,p.c,p.t,TYPES[p.t][0]].join(' '))});
  $('#stats').textContent=`${P.length.toLocaleString()} places in ${new Set(P.map(p=>p.c).filter(Boolean)).size} countries`;
  const count={};P.forEach(p=>count[p.t]=(count[p.t]||0)+1);
  $('#lists').innerHTML=Object.entries(LISTS).map(([k,v])=>`<button data-l="${k}">${v}</button>`).join('');
  $('#lists').onclick=e=>{const b=e.target.closest('button');if(b){state.list=b.dataset.l;select(null);update()}};
  $('#types').innerHTML=`<button class="chip all" data-t="">All <small></small></button>`+Object.keys(TYPES).filter(t=>count[t]).map(t=>`<button class="chip" data-t="${esc(t)}">${ico(t)}${esc(TYPES[t][0])} <small></small></button>`).join('');
  $('#types').onclick=e=>{const b=e.target.closest('button');if(b){state.type=b.dataset.t;select(null);update()}};
  $('#types').addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('#types').scrollLeft+=e.deltaY}},{passive:false});
  if(phone())snap(1);update(false);
  try{map=new maplibregl.Map({container:'map',style:style(),...worldView(),center:still?[-28,36]:[-110,20],attributionControl:{compact:true},maxPitch:60});
    window.__map=map}
  catch{$('#stats').textContent+=' · the map needs WebGL';return}
  map.setPadding(pad());
  map.on('style.load',layers);
  map.once('style.load',()=>{if(phone())$('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');if(!sel)frame()});
  map.on('click',async e=>{
    const f=map.queryRenderedFeatures(e.point,{layers:['pt','cl'].filter(l=>map.getLayer(l))})[0];
    if(!f)return select(null);
    if(f.properties.cluster){const z=await map.getSource('p').getClusterExpansionZoom(f.properties.cluster_id);map.easeTo({center:f.geometry.coordinates,zoom:z+.4,duration:still?0:700})}
    else select(P[f.properties.i])});
  for(const l of['pt','cl']){map.on('mouseenter',l,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',l,()=>map.getCanvas().style.cursor='')}
  $('#zin').onclick=()=>map.zoomIn();$('#zout').onclick=()=>map.zoomOut();
  $('#home').onclick=()=>{select(null);map.flyTo({...worldView(),padding:pad(),duration:still?0:1800})};
})();
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';try{localStorage.theme=theme}catch{}paintTheme();map?.setStyle(style(),{diff:false})};

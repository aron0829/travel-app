{
const T=__TRIP__, G=__GEO__, IMG=__IMG__, SRC=__SRC__, SI=__SI__, SSRC=__SSRC__;
const P={};G.stops.forEach(s=>P[s.id]=s);
const SEQ=["sc","sucre","potosi","uyuni","inca","colorada","geysir","uyuni","oruro","sajama","lapaz","copa","cusco","lares","olla","cusco","areq","colca","areq","huaca","paracas","huaca","lima","sj","pv","sj"];
const RANGE={sc:[0,0],sucre:[1,1],potosi:[2,2],uyuni:[3,7],oruro:[8,8],sajama:[9,9],lapaz:[10,10],copa:[11,11],cusco:[12,12],lares:[13,14],cusco2:[15,15],areq:[16,18],huaca:[19,21],lima:[22,22],sj:[23,23],pv:[24,24],sj2:[25,25]};
const NAMES={sc:"Santa Cruz",sucre:"Sucre",potosi:"Potosí",uyuni:"Uyuni",inca:"Incahuasi",colorada:"L. Colorada",geysir:"Geysire",oruro:"Oruro",sajama:"Sajama",lapaz:"La Paz",copa:"Copacabana",cusco:"Cusco",lares:"Lares",olla:"Ollantaytambo",areq:"Arequipa",colca:"Colca",huaca:"Huacachina",paracas:"Paracas",lima:"Lima",sj:"San José",pv:"Puerto Viejo"};
const CITY={sc:"Santa Cruz de la Sierra, Bolivia",sucre:"Sucre, Bolivia",potosi:"Potosí, Bolivia",uyuni:"Uyuni, Bolivia",oruro:"Oruro, Bolivia",sajama:"Sajama, Bolivia",lapaz:"La Paz, Bolivia",copa:"Copacabana, Bolivia",cusco:"Cusco, Peru",lares:"Lares, Cusco, Peru",cusco2:"Cusco, Peru",areq:"Arequipa, Peru",huaca:"Huacachina, Ica, Peru",lima:"Miraflores, Lima, Peru",sj:"San José, Costa Rica",pv:"Puerto Viejo de Talamanca, Costa Rica",sj2:"San José, Costa Rica"};
const BUS={"Cruz del Sur":"https://www.cruzdelsur.com.pe","Oltursa":"https://www.oltursa.pe","Civa":"https://www.civa.com.pe","Bolivia Hop":"https://bushop.com/bolivia/","Tica Bus":"https://ticabus.com","Transnica":"https://www.transnica.com","Tracopa":"https://tracopacr.com","Copa":"https://www.copaair.com/es/vuelos-desde-peru-a-costa-rica","LATAM":"https://www.latamairlines.com","Trans Copacabana MEM":"https://www.busbud.com/en/bus-company/trans-copacabana-mem-1","Trans Emperador":"https://www.busbud.com/en/bus-company/trans-emperador","Titicaca Bolivia":"https://www.busbud.com/en/bus-company/trans-titicaca","Trans Titicaca":"https://www.busbud.com/en/bus-company/trans-titicaca","Soyuz":"https://www.busbud.com/en/bus-company/peru-bus"};
const OWN=new Set(["Cruz del Sur","Oltursa","Civa","Bolivia Hop","Tica Bus","Transnica","Tracopa","Copa","LATAM"]);
const BUSN=["Trans Copacabana MEM","Cruz del Sur","Oltursa","Civa","Bolivia Hop","Titicaca Bolivia","Trans Titicaca","Tica Bus","Transnica","MEPE","Copa","LATAM","Bolívar","Trans Emperador","Trans Real","11 de Julio","Trans Avaroa","Trans Omar","Trans Manco Kapac","Julsa","Inka Express","Turismo Mer","Expreso Los Chankas","Bredde","Soyuz"];
const COL={Bolivien:["#6e4329","#c08a62"],Peru:["#5b1f2a","#c2413b"],"Costa Rica":["#0f4a43","#2c9c7a"]};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const plus=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const fmt=s=>D(s).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'long'}).replace(',',' -');
const short=s=>D(s).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'});
const eur=n=>Math.round(n).toLocaleString('de-DE')+' €';
const sum=d=>(d.tr||0)+(d.ue||0)+(d.ak||0)+(d.es||0);
const ext=(u,txt)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${txt}</a>`;
const ACT=[[/Güembé/,'https://www.biocentroguembe.com'],[/Teleférico/,'https://www.miteleferico.bo'],[/Death Road/,'https://www.gravitybolivia.com'],[/Qorikancha|Tambomachay|Pisac|Chinchero|Ollantaytambo|Sacsayhuamán/,'https://cosituc.gob.pe'],[/Santa Catalina/,'https://santacatalina.org.pe'],[/Nationalpark Cahuita/,'https://serviciosenlinea.sinac.go.cr']];
const actUrl=d=>{const m=ACT.find(([r])=>r.test(d.prog));return m?m[1]:null};
const Q=d=>d.opt?`<span class="q" title="${esc(d.opt)}" aria-label="Vielleicht verzichtbar">?</span>`:'';
const actLink=(d,txt)=>{const u=actUrl(d);return u?ext(u,txt):txt};
const gmaps=(q)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const booking=(i,a,b)=>'https://www.booking.com/searchresults.html?ss='+encodeURIComponent(CITY[T[i].id])+'&checkin='+a+'&checkout='+b+'&group_adults='+PROF.travelers+'&no_rooms=1';
const busRe=new RegExp('(?<![\\wÀ-ÿ])('+BUSN.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\wÀ-ÿ])','g');
const linkBus=(txt,strecke)=>esc(txt).replace(busRe,m=>BUS[m]?ext(BUS[m],m)+(OWN.has(m)?'':'<sup class="mut">*</sup>'):m);
const sightQ=(x,i)=>x.replace(/^Geheimtipp:\s*/,'').replace(/^Heiliges Tal:\s*/,'').split(/ – | \(|, mit | \+ /)[0]+', '+CITY[T[i].id];
const ICON={
 pin:'<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h3M7 17h6"/></svg>',
 camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/></svg>',
 route:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8" stroke-dasharray="3 2"/></svg>',
 compass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
 couch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/></svg>',
 relax:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v8M8 21h8"/></svg>',
 sight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/></svg>',
 food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v6M9 3v6M17 3c-2 0-3 3-3 6s1 4 3 4v8"/></svg>',
 bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/></svg>',
 bed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/></svg>',
 cost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M15 8.5a3.5 3.5 0 1 0 0 7M8 11h5M8 13h5"/></svg>',
 note:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h10l4 4v14H5z"/><path d="M9 11h6M9 15h4"/></svg>',
 up:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 15 6-6 6 6"/></svg>',
 left:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15 6-6 6 6 6"/></svg>',
 right:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 6 6 6-6 6"/></svg>',
 plane:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 16l20-6-2-2-7 2-5-5-2 1 3 6-5 2-2-2-1 1z"/></svg>',
 hike:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13" cy="4" r="2"/><path d="M9 21l3-7 3 3v4M12 14l-1-5 4 2 2 3M8 10l3-1M18 9v12"/></svg>',
 down:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>'};
const sm=k=>ICON[k].replace('<svg','<svg width="16" height="16"');
const TC={Anreise:['plane','#3b82f6'],Abreise:['plane','#3b82f6'],Reisetag:['bus','#3b82f6'],Aktiv:['hike','#cf8859'],Tour:['compass','#e0457b'],Pause:['couch','#22a06b']};
const TYP=Object.fromEntries(Object.entries(TC).map(([k,v])=>[k,v[0]]));
const TABS=[['doc','Programm'],['camera','Sehenswürdigkeiten'],['bus','Busfahrt'],['bed','Unterkunft'],['cost','Kosten'],['note','Notizen']];
function art(land,seed){const [a,b]=COL[land];const cr=land=='Costa Rica';
 const hills=cr?'<path d="M0 150 Q80 120 160 140 T320 135 T480 140 V220 H0Z" fill="#0004"/><path d="M0 175 Q100 160 200 172 T400 168 T480 170 V220 H0Z" fill="#0006"/><path d="M380 120 q8-30 2-60 M382 64 q-20 0-34 12 M382 64 q22-4 36 8 M382 64 q-6-16-22-22 M382 64 q10-14 26-16" stroke="#0005" stroke-width="5" fill="none"/>'
 :`<path d="M0 150 L${60+seed%40} 95 L${130+seed%30} 135 L${210+seed%50} ${70+seed%30} L300 130 L${360+seed%40} 85 L480 140 V220 H0Z" fill="#0003"/><path d="M${200+seed%50} ${76+seed%30} l14 14 -10 -2 -8 8 -8 -8z" fill="#fff4"/><path d="M0 180 L90 150 L170 172 L260 140 L350 168 L480 150 V220 H0Z" fill="#0005"/>`;
 return `<svg class="bgart" viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient></defs><rect width="480" height="220" fill="url(#g${seed})"/><circle cx="${380-seed%200}" cy="55" r="26" fill="#ffffff2a"/>${hills}</svg>`}
const state=T.map(()=>({day:0,tab:0}));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
// ---- Profil
const TRIP={id:'suedamerika-2027',name:'Südamerika 2027',from:T[0].a,to:T[T.length-1].b};
const PROF=Object.assign({v:1,name:'',travelers:2,theme:'system',start:'today',trips:[TRIP],activeTrip:TRIP.id},(()=>{try{return JSON.parse(store.get('profile')||'{}')}catch(e){return{}}})());
PROF.trips=PROF.trips.map(x=>x.id==TRIP.id?Object.assign({},x,{from:TRIP.from,to:TRIP.to}):x);
const saveProf=()=>store.set('profile',JSON.stringify(PROF));
const mq=matchMedia('(prefers-color-scheme: light)');
function applyTheme(){const th=PROF.theme=='system'?(mq.matches?'light':'dark'):PROF.theme;document.documentElement.dataset.theme=th;document.querySelector('meta[name=theme-color]').content=th=='light'?'#f2efe9':'#151515'}
mq.addEventListener('change',applyTheme);applyTheme();
const noBed=u=>!u||/Nachtbus|Tour|Camping|Refugio|Homestay/.test(u);
function pane(i){const s=T[i],st=state[i],d=s.days[st.day];const t=TABS[st.tab][0];
 if(t=='note')return `<h3>Notizen zu ${esc(s.n)}</h3><textarea data-i="${i}" placeholder="Eigene Notizen zu ${esc(s.n)} …">${esc(store.get('note-'+s.id)||'')}</textarea><p class="mut" style="margin:6px 0 0">Wird automatisch auf diesem Gerät gespeichert.</p>`;
 if(t=='doc'){const c=TC[d.typ]||TC.Aktiv;return `<h3 class="ph"><span class="ic" style="background:${c[1]}" title="${esc(d.typ)}">${sm(c[0])}</span>${esc(d.ort)}${Q(d)}</h3><p style="margin:0 0 8px">${esc(d.prog)}</p>${d.opt?`<p class="qn"><span class="q">?</span><span><b>Vielleicht verzichtbar:</b> ${esc(d.opt)}</span></p>`:''}${actUrl(d)?`<p style="margin:0 0 8px">${ext(actUrl(d),'Offizielle Buchungsseite')}</p>`:''}${d.no?`<p class="mut" style="margin:0">Tipp: ${esc(d.no)}</p>`:''}<h3 style="margin-top:18px">${sm('food')} Regionales Essen</h3><div class="chips">${s.food.split(/,\s*(?![^()]*\))/).map(x=>`<span>${esc(x.trim())}</span>`).join('')}</div>`}
 if(t=='camera')return `<h3>Sehenswürdigkeiten & Geheimtipps</h3><ol>${s.sights.map(x=>`<li>${ext(gmaps(sightQ(x,i)),esc(x))}</li>`).join('')}</ol><p class="mut" style="margin:8px 0 0">Tippen öffnet den Ort in Google Maps.</p>`;
 if(t=='bus'){const legs=s.days.filter(x=>x.strecke);return `<h3>Busfahrten</h3>`+(legs.length?legs.map(x=>`<div class="leg"><b>${esc(x.strecke)}</b><span class="mut">${esc(fmt(x.date))}</span><dl class="kv"><dt>Dauer</dt><dd>${x.dauer?esc(String(x.dauer).replace('.',','))+' h':'–'}</dd><dt>Preis p.P.</dt><dd>${x.tr?eur(x.tr):'im Tourpreis'}</dd><dt>Unternehmen</dt><dd>${x.firma?linkBus(x.firma,x.strecke):'–'}</dd></dl></div>`).join(''):'<p class="mut">Hier steht keine Busfahrt an.</p>')+(legs.some(x=>/\*<\/sup>/.test(linkBus(x.firma||'')))?'<p class="mut" style="margin:8px 0 0">* Firma ohne eigene Website, der Link führt zur Buchungsseite bei Busbud. Firmen ohne Link verkaufen nur am Terminal.</p>':'')}
 if(t=='bed'){const nights=s.days.filter(x=>!noBed(x.unt));const g=[];s.days.forEach(x=>{const k=x.unt||'–';const o=g.find(y=>y.k==k);if(o){o.n++;o.e+=x.ue||0}else g.push({k,n:1,e:x.ue||0})});
  const bk=nights.length?booking(i,nights[0].date,plus(nights[nights.length-1].date,1)):'';
  return `<h3>Unterkunft</h3>`+g.map(y=>`<div class="leg"><b>${!noBed(y.k)&&bk?ext(bk,esc(y.k)):esc(y.k)}</b><span class="mut">${y.n} ${y.n>1?'Nächte':'Nacht'} · ${y.e?eur(y.e/y.n)+' pro Nacht p.P.':'im Preis enthalten'}</span></div>`).join('')}
 if(t=='cost'){const tot=s.days.reduce((a,x)=>a+sum(x),0);let run=0;for(let j=0;j<=i;j++)run+=T[j].days.reduce((a,x)=>a+sum(x),0);const n=s.days.length;
  const mult=key=>{const g={};s.days.forEach(x=>{if(x[key])g[x[key]]=(g[x[key]]||0)+1});const parts=Object.entries(g).map(([p,c])=>`${c} × ${eur(+p)}`);const t=s.days.reduce((a,x)=>a+(x[key]||0),0);return t?`${parts.join(' + ')} = <b>${eur(t)}</b>`:'–'};
  const acts=s.days.filter(x=>x.ak),legs=s.days.filter(x=>x.tr),at=acts.reduce((a,x)=>a+x.ak,0),bt=legs.reduce((a,x)=>a+x.tr,0);
  const nm=x=>actName(x,s);
  return `<h3>${n} ${n>1?'Tage':'Tag'} · ${eur(tot)} p.P.</h3><div class="cl"><div><span>${sm('bed')} Unterkunft</span><p>${mult('ue')}</p></div><div><span>${sm('food')} Essen</span><p>${mult('es')}</p></div><div><span>${sm('hike')} Aktivitäten${at?` · <b>${eur(at)}</b>`:''}</span>${acts.length?acts.map(x=>`<p>${actLink(x,esc(nm(x)))}${Q(x)}: ${eur(x.ak)}</p>`).join(''):'<p>–</p>'}</div><div><span>${sm('bus')} Bus & Transport${bt?` · <b>${eur(bt)}</b>`:''}</span>${legs.length?legs.map(x=>`<p>${esc(x.strecke)}: ${eur(x.tr)}</p>`).join(''):'<p>–</p>'}</div></div><p class="mut" style="margin:12px 0 0">Alle Preise pro Person, geschätzt. Bis hierher insgesamt vor Ort: ${eur(run)} (ohne Hinflug)</p>`}}
function head(i){const s=T[i],st=state[i],d=s.days[st.day],n=s.days.length,c=TC[d.typ]||TC.Aktiv;
 return `<div class="hrow"><div><h2>${ICON.pin}${esc(s.n)}</h2><div class="land">${esc(s.land)} · ${short(s.a)}${s.a!=s.b?'–'+short(s.b):''}</div></div><span class="ndays">${n} ${n>1?'Tage':'Tag'}</span></div>
  <div class="drow"><div class="dl"><span class="ic" style="background:${c[1]}">${sm(c[0])}${d.opt?'<span class="q qb" title="Vielleicht verzichtbar">?</span>':''}</span><span>${esc(fmt(d.date))} - ${esc(d.typ)}</span></div>
  <div class="ud"><button data-i="${i}" data-step="-1" aria-label="Vorheriger Tag" ${st.day==0&&i==0?'disabled':''}>${ICON.left}</button>${n>1?`<small>${st.day+1}/${n}</small>`:''}<button data-i="${i}" data-step="1" aria-label="Nächster Tag" ${st.day==n-1&&i==T.length-1?'disabled':''}>${ICON.right}</button></div></div>`}
function card(i){const s=T[i],st=state[i];
 return `<div class="inner">
 <section class="hero">${IMG[s.id]?`<img class="bgart" src="${IMG[s.id]}" alt="">`:art(s.land,i*37)}<div class="hc">${head(i)}</div></section>
 <section class="box"><div class="tabs" role="tablist">${TABS.map(([k,l],j)=>`<button role="tab" aria-label="${l}" title="${l}" aria-selected="${j==st.tab}" data-i="${i}" data-t="${j}">${ICON[k]}</button>`).join('')}</div><div class="pane">${pane(i)}</div></section>
 <section class="box"><p class="sec">${ICON.pin.replace(/26/g,'20')}Aktueller Punkt auf der Karte</p><div class="mapslot" id="ms${i}"></div></section>
 </div>`}
const rail=document.getElementById('rail');
rail.innerHTML=T.map((s,i)=>`<article class="stop" id="${s.id}" data-i="${i}" aria-label="${esc(s.n)}">${card(i)}</article>`).join('');
const hc=document.querySelector('.hc');
rail.querySelectorAll('img.bgart').forEach(im=>{const f=()=>{const i=+im.closest('.stop').dataset.i;im.outerHTML=art(T[i].land,i*37)};if(im.complete&&!im.naturalWidth&&im.src)f();else im.addEventListener('error',f)});
function setDay(i,d){state[i].day=d;const el=rail.children[i];el.querySelector('.hc').innerHTML=head(i);el.querySelector('.pane').innerHTML=pane(i)}
rail.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('.mapslot'))return;if(b.dataset.sc){const c=b.closest('.scar');c.scrollBy({left:+b.dataset.sc*(c.firstElementChild.offsetWidth+12),behavior:'smooth'});return}const i=+b.dataset.i;
 if(b.dataset.step){const st=+b.dataset.step,n=state[i].day+st;if(n>=0&&n<T[i].days.length)setDay(i,n);else if(T[i+st]){setDay(i+st,st>0?0:T[i+st].days.length-1);go(i+st)}return}
 if(b.dataset.t!=null){state[i].tab=+b.dataset.t;rail.children[i].querySelector('.pane').innerHTML=pane(i);rail.children[i].querySelectorAll('.tabs button').forEach((x,j)=>x.setAttribute('aria-selected',j==state[i].tab))}});
rail.addEventListener('input',e=>{const t=e.target;if(t.tagName=='TEXTAREA')store.set('note-'+T[+t.dataset.i].id,t.value)});
// ---- map
const NS='http://www.w3.org/2000/svg';
const wrap=document.createElement('div');wrap.style.cssText='position:absolute;inset:0';
const map=document.createElementNS(NS,'svg');wrap.appendChild(map);
const zb=document.createElement('div');zb.className='mz';zb.innerHTML='<button aria-label="Hineinzoomen" data-z="0.7">+</button><button aria-label="Herauszoomen" data-z="1.43">−</button><button aria-label="Ganz Mittel- und Südamerika zeigen" title="Gesamtkarte" data-fit="1"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></button>';wrap.appendChild(zb);
const HL=["Bolivia","Peru","Costa Rica"];
const base=G.countries.map(c=>`<path class="c${HL.includes(c.n)?' h':''}" d="${c.d}"/>`).join('');
const curve=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1,o=Math.min(L*.18,L>300?120:14);return `M${a.x},${a.y}Q${(a.x+b.x)/2-dy/L*o},${(a.y+b.y)/2+dx/L*o} ${b.x},${b.y}`};
const stopOf=j=>T.findIndex(s=>{const [a,b]=RANGE[s.id];return j>=a&&j<=b});
let mvb=[0,0,100,100],mi=0;
function drawMap(){const [s0,s1]=RANGE[T[mi].id];const pts=SEQ.map(id=>P[id]);const w=mvb[2],h=mvb[3];const k=w/(map.clientWidth||300);
 let segs='';for(let j=0;j<SEQ.length-1;j++){const c=j+1<=s0?'past':(j>=s0&&j+1<=s1?'now':'fut');segs+=`<path class="sg ${c}" d="${curve(pts[j],pts[j+1])}"/>`}
 const seen=new Set();let dots='';const cand=[];
 SEQ.forEach((id,j)=>{if(seen.has(id)&&!(j>=s0&&j<=s1))return;seen.add(id);const p=P[id];const c=j>=s0&&j<=s1?'now':(j<s0?'past':'fut');const si=stopOf(j);
  dots+=`<g class="hit" data-s="${si}"><circle cx="${p.x}" cy="${p.y}" r="${14*k}" fill="transparent"/><circle class="pt ${c}" cx="${p.x}" cy="${p.y}" r="${(c=='now'?7:5)*k}"/></g>`;
  if(p.x>mvb[0]-200*k&&p.x<mvb[0]+w+200*k&&p.y>mvb[1]-20*k&&p.y<mvb[1]+h+20*k)cand.push({id,p,c,pri:c=='now'?0:p.main?1:2,j})});
 // Namen nur zeigen, wenn sie sich mit keinem anderen Namen überschneiden: der aktuelle Ort zuerst,
 // dann Hauptorte, dann der Rest. Beim Hineinzoomen werden die Abstände größer und mehr Namen passen.
 cand.sort((a,b)=>a.pri-b.pri||a.j-b.j);
 const box=[],gap=3*k,dr=6*k,dotB=cand.map(q=>[q.p.x-dr,q.p.y-dr,q.p.x+dr,q.p.y+dr,q.id]);let labels='';
 for(const q of cand){const fs=(q.c=='now'?17:14)*k,tw=NAMES[q.id].length*fs*.62,y0=q.p.y-fs*.72+5*k,y1=y0+fs;
  for(const side of[1,-1]){const x0=side>0?q.p.x+9*k:q.p.x-9*k-tw,x1=x0+tw;
   if(q.pri&&(x0<mvb[0]||x1>mvb[0]+w))continue;
   const hit=b=>x0<b[2]+gap&&x1>b[0]-gap&&y0<b[3]+gap&&y1>b[1]-gap;if(box.some(hit)||(q.pri&&dotB.some(b=>b[4]!=q.id&&hit(b))))continue;
   box.push([x0,y0,x1,y1]);
   labels+=`<text class="lb ${q.c=='fut'?'fut':''}" x="${side>0?x0:x1}" y="${q.p.y+5*k}" text-anchor="${side>0?'start':'end'}" style="font-size:${fs}px;stroke-width:${3.5*k}px">${esc(NAMES[q.id])}</text>`;break}}
 const cp=P[SEQ[s0]];
 map.setAttribute('viewBox',mvb.join(' '));
 map.innerHTML=base+segs+`<circle class="pulse" cx="${cp.x}" cy="${cp.y}" r="${10*k}"/>`+dots+labels}
function placeMap(i){mi=i;const [s0,s1]=RANGE[T[i].id];const pts=SEQ.map(id=>P[id]);
 let xs=[],ys=[];for(let k=Math.max(0,s0-2);k<=Math.min(SEQ.length-1,s1+2);k++){const p=pts[k];if((k>=s0&&k<=s1)||Math.hypot(p.x-pts[s0].x,p.y-pts[s0].y)<170){xs.push(p.x);ys.push(p.y)}}
 let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);let w=Math.max(x1-x0,90)*1.35+50,h=w/(4/3.4);if((y1-y0)*1.5+30>h){h=(y1-y0)*1.5+30;w=h*4/3.4}
 mvb=[(x0+x1)/2-w/2,(y0+y1)/2-h/2,w,h];
 map.setAttribute('role','img');map.setAttribute('aria-label','Karte: '+T[i].n);
 document.getElementById('ms'+i).appendChild(wrap);drawMap()}
const ptm=e=>{const r=map.getBoundingClientRect();return[mvb[0]+(e.clientX-r.left)/r.width*mvb[2],mvb[1]+(e.clientY-r.top)/r.height*mvb[3]]};
const MAXW=Math.max(G.W,G.H*4/3.4)*1.02;
function zoomAt(px,py,f){const nw=Math.min(MAXW,Math.max(25,mvb[2]*f)),s=nw/mvb[2];mvb=[px-(px-mvb[0])*s,py-(py-mvb[1])*s,nw,mvb[3]*s];drawMap()}
map.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=ptm(e);zoomAt(x,y,Math.exp(e.deltaY*.0015))},{passive:false});
zb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.fit){mvb=[G.W/2-MAXW/2,G.H/2-MAXW*3.4/8,MAXW,MAXW*3.4/4];drawMap();return}zoomAt(mvb[0]+mvb[2]/2,mvb[1]+mvb[3]/2,+b.dataset.z)});
const PT=new Map();let moved=0,lastD=0,downT=null;
map.addEventListener('pointerdown',e=>{PT.set(e.pointerId,[e.clientX,e.clientY]);moved=0;downT=e.target.closest('.hit');if(PT.size==1){try{map.setPointerCapture(e.pointerId)}catch(_){}}});
map.addEventListener('pointermove',e=>{if(!PT.has(e.pointerId))return;const r=map.getBoundingClientRect(),o=PT.get(e.pointerId);PT.set(e.pointerId,[e.clientX,e.clientY]);
 if(PT.size==1){const dx=(e.clientX-o[0])/r.width*mvb[2],dy=(e.clientY-o[1])/r.height*mvb[3];moved+=Math.abs(e.clientX-o[0])+Math.abs(e.clientY-o[1]);mvb[0]-=dx;mvb[1]-=dy;drawMap()}
 else if(PT.size==2){const [a,b]=[...PT.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=99;if(lastD){const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;zoomAt(mvb[0]+(cx-r.left)/r.width*mvb[2],mvb[1]+(cy-r.top)/r.height*mvb[3],lastD/d)}lastD=d}});
const pup=e=>{PT.delete(e.pointerId);if(PT.size<2)lastD=0;if(e.type=='pointerup'&&moved<6&&downT){const s=+downT.dataset.s;if(s>=0&&s!=cur)go(s)}downT=null};
map.addEventListener('pointerup',pup);map.addEventListener('pointercancel',pup);
// ---- nav
let cur=0;
const dotsEl=document.getElementById('dots');
function setCur(i){cur=i;placeMap(i);const s=T[i];
 dotsEl.innerHTML=T.map((_,j)=>`<i class="${j==i?'on':j<i?'p':''}"></i>`).join('');
 if(location.hash.slice(1)!=s.id)history.replaceState(null,'','#'+s.id);store.set('last-stop',s.id)}
function go(i,smooth=true){i=Math.max(0,Math.min(T.length-1,i));rail.scrollTo({left:i*rail.clientWidth,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto'});setCur(i)}
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&e.intersectionRatio>.6){const i=+e.target.dataset.i;if(i!=cur)setCur(i)}},{root:rail,threshold:[.6]});
[...rail.children].forEach(c=>io.observe(c));
addEventListener('keydown',e=>{if(e.target.tagName=='TEXTAREA'||e.target.tagName=='INPUT')return;if(e.key=='Escape'){ov.classList.remove('open');pf.classList.remove('open')}if(e.key=='ArrowRight')go(cur+1);if(e.key=='ArrowLeft')go(cur-1);
 if(e.key=='ArrowDown'||e.key=='ArrowUp'){const n=state[cur].day+(e.key=='ArrowDown'?1:-1);if(n>=0&&n<T[cur].days.length){e.preventDefault();setDay(cur,n)}}});
const now=new Date(),todayS=iso(now);
// overview
function actName(d,s){let p=d.prog;const m=p.match(/^Tour Tag (\d)/);if(m)return s.n+'-Tour Tag '+m[1];
 const parts=p.split(/;\s*|:\s+/).map(x=>x.replace(/^(Ankommen|Früh ankommen|Sonntag|Vormittag|Ausschlafen),?\s*/i,'').trim()).filter(x=>x.length>2);return (parts[0]||p).replace(/^./,c=>c.toUpperCase())}
function costSum(){const k={ue:0,es:0};const acts=[],bus=[],fl=[{n:'Hinflug Deutschland → Santa Cruz',d:'2027-03-21',p:566}];
 T.forEach(x=>x.days.forEach(d=>{k.ue+=d.ue||0;k.es+=d.es||0;if(d.ak)acts.push({u:actUrl(d),n:actName(d,x),d:d.date,p:d.ak,opt:d.opt});if(d.tr){(/^Flug/.test(d.strecke||'')?fl:bus).push({n:(d.strecke||'').replace(/^Flug /,''),d:d.date,p:d.tr})}}));
 fl.push({n:'Rückflug (Endflug)',d:T[T.length-1].b,p:545});
 const S=a=>a.reduce((x,y)=>x+y.p,0),vor=k.ue+k.es+S(acts)+S(bus),tot=vor+S(fl);
 const grp=(ic,l,a)=>`<details class="cg"><summary><span>${sm(ic)} ${l} <small class="mut">(${a.length})</small></span><b>${eur(S(a))}</b></summary>${a.map(x=>`<p class="crow"><span>${short(x.d)} · ${x.u?ext(x.u,esc(x.n)):esc(x.n)}${Q(x)}</span><span>${eur(x.p)}</span></p>`).join('')}</details>`;
 return `<details class="og csum"><summary><b>Gesamtkosten p.P.</b><span>${eur(tot)}</span></summary><div class="cl2"><p class="crow cg0"><span>${sm('bed')} Unterkunft</span><b>${eur(k.ue)}</b></p><p class="crow cg0"><span>${sm('food')} Essen</span><b>${eur(k.es)}</b></p>${grp('hike','Aktivitäten & Touren',acts)}${grp('bus','Busse',bus)}${grp('plane','Flüge',fl)}</div><p class="mut" style="margin:10px 0 4px">Vor Ort ohne Flüge ${eur(vor)} für ${T.reduce((a,x)=>a+x.days.length,0)} Tage. Pro Ort:</p>${T.map(x=>`<p class="crow"><span>${esc(x.n)}</span><span>${eur(x.days.reduce((a,d)=>a+sum(d),0))}</span></p>`).join('')}</details>`}
const ov=document.getElementById('ov');
ov.innerHTML=`<div class="sheet"><div class="ohead"><h2>Übersicht</h2><button class="ovx" aria-label="Schließen">✕</button></div><div class="obody">`+costSum()+T.map((s,i)=>`<div class="og">${IMG[s.id]?`<img class="ogbg" src="${IMG[s.id]}" alt="">`:''}<h3>Ort ${i+1} · ${esc(s.n)} <span>${short(s.a)}${s.a!=s.b?'–'+short(s.b):''}</span></h3>${s.days.map((d,j)=>`<button class="orow${d.date==todayS?' today':''}" data-i="${i}" data-d="${j}"><span class="ic" style="background:${(TC[d.typ]||TC.Aktiv)[1]}">${sm(TYP[d.typ]||'sight')}</span><span class="d">${esc(fmt(d.date))}</span>${Q(d)}<span class="r">${esc(d.typ=='Reisetag'||d.typ=='Anreise'?d.ort:d.prog.split(/[,;:]/)[0])}</span></button>`).join('')}</div>`).join('')+`<p class="mut credits">Fotos: Wikimedia Commons (freie Lizenzen, Urheber auf der jeweiligen Seite): ${T.filter((x,k)=>SRC[x.id]&&T.findIndex(y=>SRC[y.id]==SRC[x.id])==k).map(x=>ext(SRC[x.id],esc(x.n))).join(', ')}</p></div></div>`;
ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.ovx')){ov.classList.remove('open');return}const b=e.target.closest('.orow');if(!b)return;const i=+b.dataset.i;setDay(i,+b.dataset.d);ov.classList.remove('open');go(i,false)});
document.getElementById('list').onclick=()=>{pf.classList.remove('open');ov.classList.toggle('open');ov.querySelector('.obody').scrollTop=0};
// Profil-Ansicht
const pf=document.getElementById('pf'),avEl=document.getElementById('av');
const PERSON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
const initials=n=>n.trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const avatar=()=>initials(PROF.name)||PERSON;
const seg=(key,opts)=>`<div class="seg" role="group">${opts.map(([v,l])=>`<button data-k="${key}" data-v="${v}" aria-pressed="${PROF[key]==v}">${l}</button>`).join('')}</div>`;
function renderProf(){avEl.innerHTML=avatar();
 pf.innerHTML=`<div class="sheet"><div class="ohead"><h2>Profil</h2><button class="ovx" aria-label="Schließen">✕</button></div><div class="obody">
 <div class="og"><div class="pfh"><span class="av big" id="av2">${avatar()}</span><label>Name<input id="pname" value="${esc(PROF.name)}" placeholder="Dein Name" autocomplete="name"></label></div></div>
 <div class="og"><h4>Meine Reisen</h4>${PROF.trips.map(t=>`<div class="trip"><span class="ic">${sm('plane')}</span><span><b>${esc(t.name)}</b><span class="mut">${short(t.from)}${t.from.slice(0,4)} – ${short(t.to)}${t.to.slice(0,4)}</span></span>${t.id==PROF.activeTrip?'<span class="badge">Aktiv</span>':''}</div>`).join('')}
 <p class="mut" style="margin:10px 2px 0">Weitere Reisen kommen dazu, sobald das Profil mit dem Server verbunden ist.</p></div>
 <div class="og"><h4>Einstellungen</h4>
 <div class="set"><span>Design</span>${seg('theme',[['system','Auto'],['dark','Dunkel'],['light','Hell']])}</div>
 <div class="set"><span>Reisende<small>für Unterkunfts-Links</small></span><div class="step"><button data-tr="-1" aria-label="Weniger">−</button><b>${PROF.travelers}</b><button data-tr="1" aria-label="Mehr">+</button></div></div>
 <div class="set"><span>Beim Öffnen</span>${seg('start',[['today','Heute'],['last','Zuletzt']])}</div></div>
 <p class="mut credits">Profil und Notizen sind nur auf diesem Gerät gespeichert.</p></div></div>`}
renderProf();
pf.addEventListener('click',e=>{if(e.target===pf||e.target.closest('.ovx')){pf.classList.remove('open');return}const b=e.target.closest('button');if(!b)return;
 if(b.dataset.k){PROF[b.dataset.k]=b.dataset.v;saveProf();applyTheme();pf.querySelectorAll(`[data-k=${b.dataset.k}]`).forEach(x=>x.setAttribute('aria-pressed',x==b))}
 if(b.dataset.tr){PROF.travelers=Math.min(9,Math.max(1,PROF.travelers+ +b.dataset.tr));saveProf();b.parentNode.querySelector('b').textContent=PROF.travelers;
  [...rail.children].forEach((el,i)=>{if(state[i].tab==3)el.querySelector('.pane').innerHTML=pane(i)})}});
pf.addEventListener('input',e=>{if(e.target.id!='pname')return;PROF.name=e.target.value;saveProf();const a=avatar();avEl.innerHTML=a;pf.querySelector('#av2').innerHTML=a});
document.getElementById('prof').onclick=()=>{ov.classList.remove('open');pf.classList.add('open');pf.querySelector('.obody').scrollTop=0};
function todayIdx(){let i=T.findIndex(s=>todayS>=s.a&&todayS<=s.b);if(i<0)i=todayS<T[0].a?0:T.length-1;const d=T[i].days.findIndex(x=>x.date==todayS);if(d>=0)setDay(i,d);return i}
document.getElementById('today').onclick=()=>go(todayIdx());
const ro=new ResizeObserver(()=>{rail.scrollLeft=cur*rail.clientWidth;drawMap()});ro.observe(rail);
const h=location.hash.slice(1),hi=T.findIndex(s=>s.id==h);
const li=PROF.start=='last'?T.findIndex(s=>s.id==store.get('last-stop')):-1;
requestAnimationFrame(()=>go(hi>=0?hi:li>=0?li:todayIdx(),false));
addEventListener('hashchange',()=>{const j=T.findIndex(s=>s.id==location.hash.slice(1));if(j>=0&&j!=cur)go(j)});
}

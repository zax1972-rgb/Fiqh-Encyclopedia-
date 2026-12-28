'use strict';
const $=(s,e=document)=>e.querySelector(s),main=$('#main'),nav=$('#nav');
const SK='HMSN',SCH={H:['Hanafi','الحنفية'],M:['Maliki','المالكية'],S:["Shafi'i",'الشافعية'],N:['Hanbali','الحنابلة']},IMAM={H:['Abu Hanifah','أبو حنيفة'],M:['Malik','مالك'],S:["al-Shafi'i",'الشافعي'],N:['Ahmad','أحمد']};
const SITE={H:'https://hanafi-fiqh.pages.dev/',M:'https://maliki-fiqh.pages.dev/',S:'https://shafii-fiqh.pages.dev/',N:'https://hanbali-fiqh.pages.dev/'};
const PART={w:['Worship and daily life','العبادات والآداب'],t:['Trade and property','المعاملات'],f:['Marriage and family','الأحوال الشخصية'],j:['Crimes, courts and state','الجنايات والقضاء'],g:['General','مقدمات']};
const T={en:{search:'Search the issues',langs:['English','العربية','Both'],menu:'Chapters',conts:'Contents',books:'The books',about:'About',issues:'issues',find:'Find an issue',openall:'Open all chapters',closeall:'Close all chapters',none:'No issue matches those words. Try one word.',pick:'Turn on at least one school at the top.',fail:'This could not be loaded. Check your internet connection and try again.',load:'Loading…',gap:"No close match was found in this school's books. Try the chapter's full list.",near:'These are the nearest passages found. They may cover a related question.',more:'Show more',all:'Show all of it',tr:'English translation',mod:'This is a modern book under copyright, so only the link is given.',ed:'This page carries modern editor or publisher text, so only the link is given.',ruling:'Short ruling',vol:'part',page:'page',tabi:'Issues side by side',tabb:'Every passage',filt:'Filter all four schools, for example: sleep',other:'Not under a sub-chapter',oq:'Other questions',res:'questions'},
ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],menu:'الأبواب',conts:'فهرس المسائل',books:'الكتب',about:'عن الموسوعة',issues:'مسألة',find:'ابحث عن مسألة',openall:'فتح جميع الأبواب',closeall:'إغلاق الجميع',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة.',pick:'اختر مذهبًا واحدًا على الأقل من الأعلى.',fail:'تعذر التحميل. تحقق من الاتصال ثم حاول مرة أخرى.',load:'جارٍ التحميل…',gap:'لم يوجد نص قريب في كتب هذا المذهب. انظر جميع نصوص الباب.',near:'هذه أقرب النصوص الموجودة، وقد تتناول مسألة ذات صلة.',more:'المزيد',all:'إظهار النص كاملًا',tr:'ترجمة إنجليزية',mod:'كتاب معاصر محفوظ الحقوق، فاكتفي بالرابط.',ed:'في هذه الصفحة كلام للمحقق أو الناشر، فاكتفي بالرابط.',ruling:'خلاصة القول',vol:'ج',page:'ص',tabi:'المسائل المقارنة',tabb:'جميع النصوص',filt:'تصفية نصوص المذاهب الأربعة (بالإنجليزية)',other:'خارج الأبواب الفرعية',oq:'مسائل أخرى',res:'سؤال'}};
const svg=(d,k='ic')=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BK='M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',LS='M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',OUT='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',INF='M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01',GL='M4 5h9M8 3v2M11 5c0 4-3 8-7 9M6 9c1 2 4 4 6 5M12 21l4-10 4 10M13.500 17.500h5';
let TOC=null,CH=[],ID={},B=[],N={},st={lang:'both',on:SK};
try{Object.assign(st,JSON.parse(localStorage.getItem('fiqhenc')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('fiqhenc',JSON.stringify(st))}catch(e){}};
const ar=()=>st.lang==='ar',t=k=>T[ar()?'ar':'en'][k],num=n=>n.toLocaleString('en-GB');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tw=(en,a)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(a)}</span>`:'');
const one=(en,a)=>ar()?`<span lang="ar">${esc(a)}</span>`:`<span>${esc(en)}</span>`,lab=k=>one(T.en[k],T.ar[k]),S=(en,a)=>ar()?a:en,la=()=>ar()?' lang="ar"':'';
const norm=s=>s.toLowerCase().replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/['’‘`-]/g,'');
// words people type differently from the titles
const ALT={wudhu:'wudu',ablution:'wudu',zakat:'zakah',salah:'pray',salat:'pray',namaz:'pray',dowry:'dow',mehr:'mahr',jummah:'jumu',juma:'jumu',jumuah:'jumu',iftar:'break the fast',fasting:'fast',qurbani:'sacrific',hijab:'cover',witr:'witr',azan:'adhan',talaq:'divorc',nikah:'marr',riba:'riba',interest:'riba',music:'sing'};
const wds=q=>norm(q).split(/\s+/).filter(Boolean),hasW=(s,w)=>s.includes(w)||(ALT[w]&&s.includes(norm(ALT[w])));
const schools=()=>[...SK].filter(s=>st.on.includes(s));
const mem=new Map();
async function unz(u,keep=true){
 if(mem.has(u))return mem.get(u);
 const p=(async()=>{const r=await fetch(u+'?v='+VER);if(!r.ok)throw Error(u);return JSON.parse(new TextDecoder().decode(fzstd.decompress(new Uint8Array(await r.arrayBuffer()))))})();
 if(keep){mem.set(u,p);if(mem.size>28)mem.delete(mem.keys().next().value);p.catch(()=>mem.delete(u))}
 return p;
}
const chap=u=>CH.find(c=>c.id===u);
function chrome(){
 const h=document.documentElement;h.lang=ar()?'ar':'en';h.dir=ar()?'rtl':'ltr';document.body.className=st.lang==='both'?'lang2':'lang1';
 $('.brand').innerHTML=ar()?'<span lang="ar">موسوعة الفقه</span><small lang="ar">المذاهب الأربعة</small>':'<span>Fiqh Encyclopedia</span><small>The four schools side by side</small>';
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=[...SK].map(k=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${SCH[k][ar()?1:0]}</button>`).join('');
}
function drawNav(cur){
 const at=x=>x===cur?' aria-current="page"':'';document.body.dataset.page=cur||'home';
 nav.innerHTML=`<a class="ct" href="#contents"${at('contents')}>${svg(LS)}${lab('conts')}</a>`+Object.keys(PART).map(p=>`<h2>${one(...PART[p])}</h2>`+CH.filter(c=>c.p===p).map(c=>`<a href="#c-${c.id}"${at(c.id)}>${one(c.en,c.ar)}<small>${c.m.length||''}</small></a>`).join('')).join('')+
 `<h2>${one('More','المزيد')}</h2><a href="#books"${at('books')}>${svg(BK)}${lab('books')}</a><a href="#about"${at('about')}>${svg(INF)}${lab('about')}</a>`;
 const on=$('[aria-current]',nav);if(on&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,on.offsetTop-nav.clientHeight/2);
}
const banner=(i,en,a,sub)=>`<div class="ban"><span class="med">${svg(i)}</span><div><h1>${tw(en,a)}</h1>${sub?`<p${la()}>${sub}</p>`:''}</div></div>`;
const url=(b,v,p)=>`https://ketabonline.com/ar/books/${B[b][0]}/read?part=${v}&page=${p}`;
const bname=(b,both)=>{const x=B[b];return ar()?`<span lang="ar">${esc(x[2])}</span>`:`<span>${esc(x[1])}${both&&x[3]?` <i>${esc(x[3])}</i>`:''}</span>`};
/* one passage: [question, book, volume, page, text | 0, chunk] */
const LONG=1100,txt=s=>esc(s.trim()).replace(/(?: {4,}|\n)+/g,'<br>');
function cut(s){if(s.length<LONG*1.35)return 0;const a=s.indexOf(' ',LONG);return a}
function body(q,x){
 const [,b,v,p]=q,link=`<a class="ref" target="_blank" rel="noopener" href="${url(b,v,p)}"${la()}>${svg(OUT,'bk')}<span>${S('Open on ketabonline','افتح في كتاب أونلاين')} · ${t('vol')} <bdi>${v}</bdi>, ${t('page')} <bdi>${p}</bdi></span></a>`;
 if(!x)return `<p class="note"${la()}>${B[b][5]?t('mod'):t('ed')}</p><div class="refs">${link}</div>`;
 const c=cut(x);
 return `<p class="tx" lang="ar">${c?txt(x.slice(0,c))+`<span class="rest" hidden> ${txt(x.slice(c))}</span>`:txt(x)}</p>${c?`<button class="lk" data-rest${la()}>${t('all')}</button>`:''}<div class="refs">${link}${ar()?'':`<button class="ref" data-tr>${svg(GL,'bk')}<span>${t('tr')}</span></button>`}</div><div class="trn" hidden></div>`;
}
const sumry=q=>`<summary><span class="qb">${ar()?'':`<b>${esc(q[0])}</b>`}<small>${bname(q[1],1)}${st.lang==='both'?`<span lang="ar">${esc(B[q[1]][2])}</span>`:''}</small></span></summary>`;
const passage=(q,open)=>`<details class="ps"${open?' open':''}>${sumry(q)}<div class="pb">${body(q,q[4])}</div></details>`;
const duo=o=>(st.lang!=='ar'?`<p>${esc(o[0])}</p>`:'')+(st.lang!=='en'?`<p lang="ar">${esc(o[1])}</p>`:'');
const head=s=>`<h4>${tw(...SCH[s])}</h4>`;
const grid=(f,k='')=>{const on=schools();return on.length?`<div class="cells ${k}" style="--n:${on.length}">${on.map(s=>`<section class="cell ${s}" data-c="${s}">${head(s)}${f(s,SK.indexOf(s))}</section>`).join('')}</div>`:`<p class="note" style="padding:12px 16px">${t('pick')}</p>`};
const SRC={A:'https://zax1972-rgb.github.io/Fiqh-Compendium/#m-',Z:'https://zax1972-rgb.github.io/Al-Fiqh-Al-Islamiy/#m-'};
let tick=0;
async function issue(id){
 const m=ID[id];if(!m)return home();const c=m.c,me=++tick;drawNav(c.id);
 const i=c.m.indexOf(m),L=CH.flatMap(x=>x.m),j=L.indexOf(m),go=(x,en,a,k)=>x?`<a class="${k}" href="#m-${x.id}"><small${la()}>${S(en,a)}</small>${one(x.en,x.ar)}</a>`:'<span></span>';
 const top=`<p class="crumb"><a href="#contents">${lab('conts')}</a> › <a href="#c-${c.id}">${one(c.en,c.ar)}</a> › <bdi>${i+1}</bdi></p>`,pn=`<div class="pn">${go(L[j-1],'Previous issue','المسألة السابقة','pv')}${go(L[j+1],'Next issue','المسألة التالية','nx')}</div>`;
 const wrap=x=>`${top}<article class="mas"><h1 class="mt">${tw(m.en,m.ar)}</h1>${x}</article>${pn}<p class="note"><a href="#b-${c.id}">${one(`See every passage in this chapter: ${c.en}`,`جميع نصوص الباب: ${c.ar}`)}</a></p>`;
 main.innerHTML=wrap(`<p class="note" style="padding:0 18px 14px">${t('load')}</p>`);
 let d;try{d=(await unz(`data/i/${c.id}-${m.k}.bin`))[id]}catch(e){if(me===tick)main.innerHTML=wrap(`<p class="note" style="padding:0 18px 14px">${t('fail')}</p>`);return}
 if(me!==tick)return;
 main.innerHTML=wrap(grid((s,n)=>{const r=d.r[s],P=d.p[n];
  return (r?`<div class="rul"><h5>${lab('ruling')}</h5>${duo(r)}<a target="_blank" rel="noopener" href="${SRC[d.s]}${id}"${la()}>${S(d.s==='A'?'Reference in the Fiqh Compendium':'Reference in the al-Zuhayli compendium',d.s==='A'?'المرجع في موسوعة الفقه المقارن':'المرجع في موسوعة الزحيلي')}</a></div>`:'')+
  (P.length?(d.n[n]?`<p class="near"${la()}>${t('near')}</p>`:'')+P.map((q,x)=>passage(q,x===0&&st.lang!=='en')).join(''):`<p class="near"${la()}>${t('gap')} <a href="#b-${c.id}">${S('Open it','افتحه')}</a></p>`)},'swipe'));
 const hint=document.createElement('p');hint.className='swh';hint.innerHTML=one('Swipe sideways to compare the schools.','اسحب جانبًا للمقارنة بين المذاهب.');if(schools().length>1)$('.cells',main)&&$('.cells',main).before(hint);
}
/* every passage of a chapter */
const BR={};
async function browse(u,q=''){
 const c=chap(u);if(!c)return home();const me=++tick;chapTop(c,'b');const box=$('#body');
 box.innerHTML=`<p class="note"${la()}>${t('load')}</p>`;let D;
 try{D=await Promise.all([...SK].map((s,i)=>N[u+'-'+i]&&st.on.includes(s)?unz(`data/x/${u}-${i}.bin`):null))}catch(e){if(me===tick)box.innerHTML=`<p class="note"${la()}>${t('fail')}</p>`;return}
 if(me!==tick)return;BR.D=D;BR.u=u;
 box.innerHTML=`<input class="fld" id="bf" type="search" value="${esc(q)}" placeholder="${t('filt')}" aria-label="${t('filt')}">`+(ar()?'<p class="note" lang="ar">عناوين النصوص في المواقع الأصلية بالإنجليزية فقط، والنصوص نفسها عربية.</p>':'')+`<div id="bb"></div>`;
 const f=$('#bf');let tm=0;f.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>drawB(f.value),220)};drawB(q);
}
function drawB(q){
 const w=wds(q),D=BR.D;
 $('#bb').innerHTML=grid((s,i)=>{const d=D[i];if(!d)return `<p class="near"${la()}>${S('The site for this school has no separate chapter for this topic, so its passages sit in a related chapter.','ليس لهذا الباب قسم مستقل في موقع هذا المذهب، ونصوصه في باب قريب منه.')}</p>`;
  if(w.length){const o=[];let n=0;for(const b of d)for(const g of b[2]){const G=norm(g[0]+' '+b[1]);for(const p of g[1]){const x=norm(p[0]);if(w.every(y=>hasW(x,y)||hasW(G,y))&&w.some(y=>hasW(x,y))){n++;if(o.length<400)o.push(p)}}}
   BR['f'+i]=o;return `<p class="cnt"><bdi>${num(n)}</bdi> ${t('res')}</p><div class="lst" data-f="${i}">${list(o,i,0,`f${i}`)}</div>`}
  return d.map((b,x)=>`<details class="bab" data-b="${i}.${x}"><summary><span>${b[0]?tw(b[1]||b[0],b[0]):lab('other')}</span><small>${num(b[2].reduce((a,g)=>a+g[1].length,0))}</small></summary><div></div></details>`).join('')},'brw');
}
const list=(P,i,a,k)=>P.slice(a,a+30).map(q=>`<details class="ps lz" data-p="${i}|${q[4]}|${q[5]}|${q[1]}|${q[2]}|${q[3]}">${sumry(q).replace(/<b>/,'<b>')}<div class="pb"></div></details>`).join('')+(P.length>a+30?`<button class="lk" data-m="${k}|${i}|${a+30}"${la()}>${t('more')} (${num(P.length-a-30)})</button>`:'');
const getL=k=>{if(k[0]==='f'||k[0]==='g')return BR[k];const [i,x,g]=k.split('.');return BR.D[i][x][2][g][1]};
document.addEventListener('toggle',async e=>{const d=e.target;if(!d.open||!d.dataset)return;
 if(d.dataset.b&&!d.lastElementChild.innerHTML){const [i,x]=d.dataset.b.split('.');d.lastElementChild.innerHTML=BR.D[i][x][2].map((g,n)=>`<details class="sub" data-g="${i}.${x}.${n}"><summary><span>${g[0]?esc(g[0]):lab('oq')}</span><small>${num(g[1].length)}</small></summary><div></div></details>`).join('')}
 else if(d.dataset.g&&!d.lastElementChild.innerHTML){const k=d.dataset.g;d.lastElementChild.innerHTML=list(getL(k),k.split('.')[0],0,k)}
 else if(d.dataset.p&&!d.lastElementChild.innerHTML){const [i,c,x,b,v,p]=d.dataset.p.split('|').map(Number),z=d.lastElementChild,u=(d.closest('[data-u]')||{dataset:{u:BR.u}}).dataset.u;
  if(c<0){z.innerHTML=body([0,b,v,p],0);return}z.innerHTML=`<p class="note"${la()}>${t('load')}</p>`;
  try{z.innerHTML=body([0,b,v,p],(await unz(`data/t/${u}-${i}-${c}.bin`))[x])}catch(e){z.innerHTML=`<p class="note"${la()}>${t('fail')}</p>`;d.addEventListener('toggle',()=>{z.innerHTML=''},{once:true})}}
},true);
function chapTop(c,tab){
 drawNav(c.id);const n=[0,1,2,3].reduce((a,i)=>a+((N[c.id+'-'+i]||[0])[0]),0);
 const O=CH,ix=O.indexOf(c),go=(x,en,a,k)=>x?`<a class="${k}" href="#c-${x.id}"><small${la()}>${S(en,a)}</small>${one(x.en,x.ar)}</a>`:'<span></span>';
 main.innerHTML=banner(BK,c.en,c.ar,S(`${c.m.length} issues side by side · ${num(n)} passages in all`,`${c.m.length} مسألة مقارنة · <bdi>${num(n)}</bdi> نص في الباب`))+(c.m.length?`<div class="bar"><div class="seg tabs"><button data-go="#c-${c.id}" aria-pressed="${tab==='c'}">${t('tabi')}</button><button data-go="#b-${c.id}" aria-pressed="${tab==='b'}">${t('tabb')}</button></div></div>`:'<div class="bar"></div>')+`<div id="body"></div><div class="pn">${go(O[ix-1],'Previous chapter','الباب السابق','pv')}${go(O[ix+1],'Next chapter','الباب التالي','nx')}</div>`;
}
const li=(m,no)=>`<li><a href="#m-${m.id}"><b>${no}</b>${tw(m.en,m.ar)}${m.r?`<i class="dot" title="${S('Has a short ruling for each school','فيها خلاصة لكل مذهب')}"></i>`:''}</a></li>`;
const key=()=>`<p class="note key"><i class="dot"></i>${one('marks an issue with a short English and Arabic ruling for the schools. The rest show the question in both languages and the Arabic passages.','علامة المسألة التي فيها خلاصة بالعربية والإنجليزية. وسائر المسائل فيها السؤال باللغتين والنصوص العربية.')}</p>`;
function chapter(u){const c=chap(u);if(!c)return home();if(!c.m.length)return browse(u);++tick;chapTop(c,'c');$('#body').innerHTML=key()+`<div class="ch flat"><ul>${c.m.map((m,i)=>li(m,i+1)).join('')}</ul></div>`}
let cOpen=null;
function contents(){
 ++tick;drawNav('contents');if(!cOpen)cOpen=new Set(innerWidth>900?CH.map(c=>c.id):['tah']);const C=CH.filter(c=>c.m.length),n=C.reduce((a,c)=>a+c.m.length,0);
 main.innerHTML=banner(LS,T.en.conts,T.ar.conts,`<bdi>${num(n)}</bdi> ${S('issues in','مسألة في')} <bdi>${C.length}</bdi> ${S('chapters, each with the four schools side by side','بابًا، وفي كل مسألة المذاهب الأربعة')}`)+`<div class="bar"><input class="fld" id="cf" type="search" style="flex:1 1 220px;width:auto;min-width:0" placeholder="${t('find')}" aria-label="${t('find')}"><button class="btn" id="op"></button></div>${key()}<div id="cl"></div>`;
 const lb=()=>{$('#op').textContent=cOpen.size>=C.length?t('closeall'):t('openall')};
 const draw=()=>{const w=wds($('#cf').value);
  $('#cl').innerHTML=Object.keys(PART).map(p=>{const h=C.filter(c=>c.p===p).map(c=>{const L=c.m.map((m,i)=>w.every(x=>hasW(m.n,x))?li(m,i+1):'').join('');return L&&`<details class="ch" data-c="${c.id}"${w.length||cOpen.has(c.id)?' open':''}><summary>${tw(c.en,c.ar)}</summary><ul>${L}</ul><a class="go" href="#b-${c.id}">${one('Every passage in this chapter','جميع نصوص هذا الباب')}</a></details>`}).join('');return h&&`<h2>${tw(...PART[p])}</h2><div class="chs">${h}</div>`}).join('')||`<p class="note"${la()}>${t('none')}</p>`};
 draw();lb();$('#cf').oninput=draw;
 $('#op').onclick=()=>{cOpen=new Set(cOpen.size>=C.length?[]:C.map(c=>c.id));draw();lb()};
 $('#cl').addEventListener('toggle',e=>{const c=e.target.dataset.c;if(!c||$('#cf').value)return;e.target.open?cOpen.add(c):cOpen.delete(c);lb()},true);
}
function home(){
 ++tick;drawNav('');const n=Object.keys(ID).length,k=Object.values(N).reduce((a,v)=>a+v[0],0);
 main.innerHTML=`<div class="hero"><h1><span lang="ar">موسوعة الفقه على المذاهب الأربعة</span>${ar()?'':'<span>The four schools side by side on each issue</span>'}</h1>
 <div class="arches">${[...SK].map(k=>`<button class="arch ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}"><i></i><span>${ar()?'':`<strong>${SCH[k][0]}</strong>`}${st.lang==='en'?'':`<strong lang="ar">${SCH[k][1]}</strong>`}<small${la()}>${IMAM[k][ar()?1:0]}</small></span></button>`).join('')}</div>
 <p>${one(`${num(n)} issues compared, and ${num(k)} passages from ${B.length} books. Tap an arch to show or hide that school.`,`${num(n)} مسألة مقارنة، و${num(k)} نصًا من ${B.length} كتابًا. اضغط على المحراب لإظهار المذهب أو إخفائه.`)}</p><div class="ctas"><a class="cta" href="#contents">${svg(LS)}${lab('conts')}</a></div></div>
 <section id="inst" class="inst"></section>
 <div class="lanetip"><span class="med">${svg(BK)}</span><div>${ar()?'':"<p><b>Press any Arabic word</b> in a passage to see its meaning in Lane's Lexicon. In titles and links, press and hold.</p>"}${st.lang==='en'?'':'<p lang="ar"><b>اضغط على أي كلمة عربية</b> في النصوص لترى معناها في معجم لين. وفي العناوين والروابط اضغط مطولًا.</p>'}</div></div>`+
 Object.keys(PART).map(p=>`<h2>${tw(...PART[p])}</h2><div class="home">${CH.filter(c=>c.p===p).map(c=>`<a href="#c-${c.id}"><span class="nm">${tw(c.en,c.ar)}</span></a>`).join('')}</div>`).join('')+'<p id="visits" hidden></p>';
 window.drawInstall&&drawInstall();window.drawVisits&&drawVisits();
}
function results(q){
 const me=++tick,w=wds(q);drawNav('');document.body.dataset.page='search';
 const h=CH.flatMap(c=>c.m).filter(m=>w.every(x=>hasW(m.n+' '+m.c.n,x))),sc=m=>w.filter(x=>hasW(m.n,x)).length;h.sort((a,b)=>sc(b)-sc(a));
 main.innerHTML=`<h1 class="plain"><bdi>${h.length}</bdi> ${t('issues')}</h1>`+(h.length?`<div class="ch flat"><ul>${h.slice(0,150).map(m=>li(m,'·')).join('')}</ul></div>`:`<p class="note"${la()}>${t('none')}</p>`)+
 `<div class="bar"><button class="btn" id="deep">${S('Search every passage title (English)','البحث في عناوين جميع النصوص (بالإنجليزية)')}</button></div><p class="note"${la()}>${S('This looks through about 1.9 million titles. It downloads about 30 MB unless the whole site is saved on this device.','يبحث في نحو 1.9 مليون عنوان، وينزّل نحو 30 ميغابايت ما لم يكن الموقع محفوظًا على الجهاز.')}</p><div id="deepr"></div>`;
 $('#deep').onclick=()=>deep(w,me);
}
async function deep(w,me){
 const box=$('#deepr'),F=[[],[],[],[]],C=[0,0,0,0];$('#deep').disabled=true;let done=0,bad=0;
 const show=()=>{for(let i=0;i<4;i++)BR['g'+i]=F[i];box.innerHTML=(done<CH.length?`<progress max="${CH.length}" value="${done}"></progress>`:'')+(bad?`<p class="note"${la()}>${t('fail')}</p>`:'')+grid((s,i)=>`<p class="cnt"><bdi>${num(C[i])}</bdi> ${t('res')}</p><div class="lst">${dl(F[i],i,0)}</div>`,'brw')};
 for(const c of CH){
  await Promise.all([...SK].map(async(s,i)=>{if(!N[c.id+'-'+i]||!st.on.includes(s))return;let d;try{d=await unz(`data/x/${c.id}-${i}.bin`,false)}catch(e){bad++;return}
   for(const b of d)for(const g of b[2])for(const p of g[1]){const x=norm(p[0]);if(w.every(y=>hasW(x,y))){C[i]++;if(F[i].length<300)F[i].push([...p,c.id])}}}));
  if(me!==tick)return;done++;if(done%12===0||done===CH.length)show();
 }
}
const dl=(P,i,a)=>P.slice(a,a+30).map(q=>`<div data-u="${q[6]}">${list([q],i,0,'')}</div>`).join('')+(P.length>a+30?`<button class="lk" data-dm="${i}|${a+30}"${la()}>${t('more')}</button>`:'');
function books(){
 ++tick;drawNav('books');
 main.innerHTML=banner(BK,'The books','الكتب',`<bdi>${B.length}</bdi> ${S('books of fiqh','كتابًا')}`)+`<p class="note"${la()}>${S('Tap a book to open it on ketabonline.com.','اضغط على الكتاب لفتحه في موقع كتاب أونلاين.')}</p>`+grid((s,i)=>`<ol class="bks">${B.map((b,x)=>[b,x]).filter(y=>y[0][4]===i).map(([b,x])=>`<li><a target="_blank" rel="noopener" href="https://ketabonline.com/ar/books/${b[0]}">${tw(b[1],b[2])}${b[3]&&!ar()?`<small>${esc(b[3])}</small>`:''}${b[5]?`<small${la()}>${S('Modern book: links only','كتاب معاصر: روابط فقط')}</small>`:''}</a></li>`).join('')}</ol>`,'brw');
}
function about(){
 ++tick;drawNav('about');const n=Object.keys(ID).length,r=Object.values(ID).filter(m=>m.r).length;
 main.innerHTML=banner(INF,'About','عن الموسوعة')+`<div class="abt">${ar()?'':`
 <h2>Where the passages come from</h2><p>The passages, their English questions and their sub-chapters come from four websites compiled by "A Slave of Allah": ${[...SK].map(s=>`<a target="_blank" rel="noopener" href="${SITE[s]}">${SCH[s][0]}</a>`).join(', ')}. This site puts them under one set of chapters. Each passage links to its page on ketabonline.com. The part and page numbers are that website's own, and can differ from the printed book.</p>
 <h2>How the schools were matched</h2><p>The four sites do not share a list of issues. For each of the ${num(n)} issues here, a computer program picked the closest passages in each school, using the English question and the Arabic wording. No scholar has checked the matching. A passage can be off the point, or can report another school's view, so read the Arabic and check the book.</p>
 <h2>English and Arabic</h2><p>${num(r)} issues have a short ruling in both languages. An AI, Claude, wrote these for two earlier compendiums, and each links to its reference there. The other issues give the question in both languages, then the passages in Arabic. "English translation" uses your browser's own translator or Google Translate. Machine translation of fiqh makes mistakes.</p>
 <h2>What was left out</h2><p>${B.filter(b=>b[5]).length} modern books, and pages of modern editors' introductions, are under copyright. Their questions are listed with a link, without the text. Some authors' names were wrong on the original sites and have been corrected here.</p>
 <h2>Lane's Lexicon</h2><p>A program matched the words to Edward Lane's Arabic-English Lexicon, so some open the wrong entry. Names, small grammar words and some common fiqh terms get a short note not written by Lane. Lane's text comes from the GPL-licensed Mujamalat dictionary data.</p>
 <h2>Visitor count</h2><p>The number on the main page counts each device once, using GoatCounter. It uses no cookies and collects nothing that names you.</p>
 <p><b>These are study notes, not fatwas. Ask a qualified scholar before acting on them.</b></p>`}${st.lang==='en'?'':`<div lang="ar"><h2>مصدر النصوص</h2><p>النصوص وعناوينها الإنجليزية وتقسيمها مأخوذة من أربعة مواقع جمعها «عبد من عباد الله»: ${[...SK].map(s=>`<a target="_blank" rel="noopener" href="${SITE[s]}">${SCH[s][1]}</a>`).join('، ')}. وجُمعت هنا تحت أبواب واحدة، وكل نص مربوط بصفحته في كتاب أونلاين.</p><h2>المقارنة بين المذاهب</h2><p>اختار برنامج حاسوبي أقرب النصوص إلى كل مسألة في كل مذهب، ولم يراجعها عالم، فقد يكون النص بعيدًا عن المسألة أو حاكيًا قول مذهب آخر. فاقرأ النص وراجع الكتاب.</p><h2>الخلاصات</h2><p>في ${num(r)} مسألة خلاصة باللغتين كتبها الذكاء الاصطناعي في موسوعتين سابقتين، وكل خلاصة مربوطة بمرجعها هناك.</p><h2>ما لم يُنقل</h2><p>الكتب المعاصرة ومقدمات المحققين محفوظة الحقوق، فاكتفي بروابطها.</p><p><b>هذه مادة للدراسة وليست فتاوى، فاسأل أهل العلم قبل العمل بها.</b></p></div>`}</div>`;
}
/* translation: the browser's own translator where there is one, otherwise Google Translate */
async function trans(b){
 const p=b.closest('.pb'),x=[...$('.tx',p).childNodes].map(n=>n.nodeName==='BR'?'\n':n.textContent).join('').trim(),o=$('.trn',p);
 if(!('Translator' in self)){open('https://translate.google.com/?sl=ar&tl=en&op=translate&text='+encodeURIComponent(x.slice(0,1500)),'_blank','noopener');return}
 o.hidden=false;o.innerHTML=`<p class="note">${t('load')}</p>`;
 try{const k=await Translator.create({sourceLanguage:'ar',targetLanguage:'en'});let s='';for(const y of x.split('\n').filter(z=>z.trim()))s+=`<p>${esc(await k.translate(y))}</p>`;o.innerHTML=`<p class="note">Machine translation. It may be wrong, so check the Arabic.</p>${s}`}
 catch(e){o.innerHTML=`<p class="note">Your browser could not translate this. <a target="_blank" rel="noopener" href="https://translate.google.com/?sl=ar&tl=en&op=translate&text=${encodeURIComponent(x.slice(0,1500))}">Try Google Translate</a></p>`}
}
let from='';
function route(keep){
 const h=decodeURIComponent(location.hash.slice(1)),y=scrollY;menu(false);chrome();
 if(h==='contents')contents();else if(h==='books')books();else if(h==='about')about();
 else if(h.startsWith('c-'))chapter(h.slice(2));else if(h.startsWith('b-'))browse(h.slice(2),keep&&$('#bf')?$('#bf').value:'');else if(h.startsWith('m-'))issue(h.slice(2));
 else if(h.startsWith('q='))results(h.slice(2));else home();
 if(!h.startsWith('q='))$('#q').value='';
 if(keep)scrollTo(0,y);else{scrollTo(0,0)}
 const m=h.startsWith('m-')&&ID[h.slice(2)],c=/^[cb]-/.test(h)&&chap(h.slice(2)),x=m||c;document.title=(x?(ar()?x.ar:x.en)+' · ':'')+S('Fiqh Encyclopedia','موسوعة الفقه');
}
function menu(o){nav.classList.toggle('open',o);$('#shade').hidden=!o;$('#menu').setAttribute('aria-expanded',o)}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));$('#shade').onclick=()=>menu(false);
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){st.lang=d.l;save();route(true)}
 else if(d.s){st.on=[...SK].filter(k=>(k===d.s)!==st.on.includes(k)).join('');save();route(true);const n=$(`.${b.classList[0]}[data-s="${d.s}"]`);n&&n.focus({preventScroll:true})}
 else if(d.go)location.hash=d.go;
 else if('rest' in d){b.previousElementSibling.querySelector('.rest').hidden=false;b.remove()}
 else if('tr' in d)trans(b);
 else if(d.m){const [k,i,a]=d.m.split('|');b.outerHTML=list(getL(k),+i,+a,k)}
 else if(d.dm){const [i,a]=d.dm.split('|').map(Number);b.outerHTML=dl(BR['g'+i],i,a)}
});
let qt=0;$('#q').oninput=e=>{clearTimeout(qt);const v=e.target.value.trim();qt=setTimeout(()=>{if(v.length<2){if(location.hash.startsWith('#q='))history.replaceState(null,'','#home'),route();return}history[location.hash.startsWith('#q=')?'replaceState':'pushState'](null,'','#q='+encodeURIComponent(v));results(v);$('#q').value=e.target.value},250)};
new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px')).observe($('#top'));
addEventListener('hashchange',()=>route());addEventListener('popstate',()=>{if(location.hash.startsWith('#q='))route()});
chrome();
fetch('data/toc.json?v='+VER).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
 B=d.books;N=d.n;CH=d.ch.map(c=>{const o={id:c[0],en:c[1],ar:c[2],p:c[3]};o.n=norm(o.en+' '+o.ar);o.m=c[4].map(m=>ID[m[0]]={id:m[0],en:m[1],ar:m[2],k:m[3],r:m[4],c:o,n:norm(m[1]+' '+m[2])});return o});route();
}).catch(()=>{main.innerHTML=`<p class="note"${la()}>${t('fail')}</p>`});

'use strict';
// Press and hold an Arabic word to read it in Lane's Lexicon
{
const HOLD=430,NM='[\\u0621-\\u063a\\u0641-\\u0655\\u0670\\u0671\\u0640]+';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bare=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/ٱ/g,'ا');
const mem={},load=u=>mem[u]||(mem[u]=fetch('lex/'+u+'.json?v='+VER).then(r=>{if(!r.ok)throw Error(u);return r.json()}).catch(e=>{delete mem[u];throw e}));
const box=document.createElement('section');box.id='lex';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label',"Lane's Lexicon");
const back=document.createElement('div');back.id='lexback';back.hidden=true;const mark=document.createElement('div');mark.id='lexmark';mark.hidden=true;
document.body.append(mark,back,box);
let last=null,para='';
// the Arabic word under a point, found from the drawn position of each word
function wordAt(x,y){
 const el=document.elementFromPoint(x,y);if(!el||el.closest('#lex,input,select,textarea,svg'))return null;
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),r=document.createRange();let n;
 while(n=w.nextNode()){
  if(!/[\u0621-\u064a]/.test(n.data))continue;
  r.selectNodeContents(n);if(![...r.getClientRects()].some(q=>x>=q.left-2&&x<=q.right+2&&y>=q.top-4&&y<=q.bottom+4))continue;
  const re=new RegExp(NM,'g');let m;
  while(m=re.exec(n.data)){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
   for(const q of r.getClientRects())if(x>=q.left-1&&x<=q.right+1&&y>=q.top-3&&y<=q.bottom+3)return {w:m[0],q,n}}
 }
 return null;
}
const txt=s=>esc(s).replace(/&lt;(\/?)(i|b)&gt;/g,'<$1$2>').replace(/[\u0621-\u0655\u0670\u0671]+(?:[ ،]+[\u0621-\u0655\u0670\u0671]+)*/g,a=>`<span lang="ar" class="la">${a}</span>`).replace(/\n/g,'<br>');
// the first plain meaning in an entry: Lane sets his translations in italics
function gist(s){
 s=s.replace(/\([^()]*\)/g,' ').replace(/\[|\]/g,'');const a=s.indexOf('<i>');if(a<0)return '';
 let t=s.slice(a,a+520).replace(/[\u0600-\u06ff\u2193]+/g,' ').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').replace(/ ([,;:.])/g,'$1').replace(/([,;:])[,;:\s]*(?=[,;:])/g,'');
 const z=t.search(/[;:.]( |$)/);t=(z>8?t.slice(0,z):t.slice(0,150)).replace(/[,;: ]+$/,'').trim();return t.length>3&&!/^(I|If|See|i\. ?q|In the|A verse|Thou|When)\b/i.test(t)&&!/\b(termed|called|said|see|art|of the|to|a|an|the|in|of|and|or|by|with|for|from)$|termed|signif/i.test(t)?t.slice(0,190):'';
}
const LIM=900,cut=s=>{if(s.length<=LIM*1.3)return -1;let a=s.indexOf('. ',LIM);if(a<0||a>LIM*1.6)a=s.indexOf(' ',LIM);const o=s.lastIndexOf('<i>',a),c=s.lastIndexOf('</i>',a);if(o>c)a=s.indexOf('</i>',a)+3;return a+1};
const body=(s)=>{const a=cut(s);return a<1?txt(s):`${txt(s.slice(0,a))}<span class="more" hidden>${txt(s.slice(a))}</span> <button class="lmore" data-more>Read the whole entry</button>`};
const head=e=>{const m=e[1].match(/^[\u0621-\u0655\u0670\u0671 ]+/);return (m&&m[0].trim())||e[0]};
const xbtn='<button class="lx" data-close aria-label="Close">×</button>';
function shell(w,h){box.innerHTML=`<header><b lang="ar">${esc(w)}</b><span>Lane's Lexicon</span>${para?'<button class="lcopy" data-copy>Copy text</button>':''}${xbtn}</header><div class="lbody" tabindex="0">${h}</div>`;box.hidden=back.hidden=false}
// Core ruling words whose usual fiqh meaning is not what Lane's entry opens with. Shown above Lane's own entry
const FQ={};
for(const [m,w] of [
 ['Obligatory. The Hanafis place it a level below fard; the other schools mostly use the two words alike.','واجب واجبة واجبا واجبات الواجبات'],
 ['To be obligatory; to be due.','وجب يجب تجب وجبت يجبان وجبا'],
 ['Being obligatory; obligation.','وجوب وجوبا وجوبه وجوبها'],
 ['An obligatory act; what must be done. In inheritance, a fixed share.','فرض فرضا فريضة فرضه فرضها فروض فرائض'],
 ['Recommended: rewarded if done, with no sin if left.','مندوب مندوبا مندوبة مستحب مستحبا مستحبة مستحبات مندوبات'],
 ['To be recommended.','يستحب تستحب يندب'],
 ['Disliked in law. For the Hanafis it can also mean close to forbidden.','مكروه مكروها مكروهة مكروهات'],
 ['To be disliked in law.','يكره تكره'],
 ['Allowed; also, legally valid.','جائز جائزا جائزة'],
 ['To be allowed; to be legally valid.','يجوز تجوز جاز جازت يجز'],
 ['The call to prayer.','أذان اذان أذانا الاذان'],
 ['A pillar: a part without which the act does not count.','ركن ركنا أركان اركان'],
 ['Impure in law.','نجس نجسا نجسة'],
 ['Emphasised, as in a sunnah that is strongly stressed.','مؤكدة مؤكد']])for(const x of w.split(' '))FQ[x]=m;
const fiqh=k=>{for(const p of ['','و','ف','ال','وال','فال','بال','كال','لل','ولل','فلل','ب','ل','ك','وب','ول','فب','فل'])if(k.startsWith(p)&&Object.hasOwn(FQ,k.slice(p.length)))return FQ[k.slice(p.length)];return ''};
const slot=s=>{let q=0;for(const c of s)q=(q*31+c.charCodeAt(0))%65521;return q};
function forms(w){
 const o=new Set(),add=x=>{if(x.length>1&&x!==w)o.add(x)},sp=x=>{add(x);if(/ى$/.test(x))add(x.slice(0,-1)+'ي');if(/ي$/.test(x))add(x.slice(0,-1)+'ى');if(/ه$/.test(x))add(x.slice(0,-1)+'ة');if(/^ا/.test(x)){add('أ'+x.slice(1));add('إ'+x.slice(1))}if(/^[أإآ]/.test(x))add('ا'+x.slice(1))};
 const P=['','و','ف','ب','ل','ك','س','ال','وال','فال','بال','كال','لل','ولل','وب','ول','فب','فل','وس','فس'],E=['','ه','ها','هم','هما','هن','ك','كم','نا','ي','ا','ان','ين','ون','ات','وا','ية','ة'];
 for(const p of P)if(w.startsWith(p)&&w.length-p.length>2)for(const e of E){const b=w.slice(p.length);if(!b.endsWith(e)||b.length-e.length<3)continue;const c=b.slice(0,b.length-e.length);sp(c);if(/^(ه|ها|هم|هما|هن|ك|كم|نا|ي)$/.test(e)&&/ت$/.test(c))add(c.slice(0,-1)+'ة');if(p.endsWith('لل')||p==='لل')sp('ال'+c)}
 return [...o].slice(0,90);
}
async function look(w,pick=0){
 const me=last={};shell(w,'<p class="ln">Looking it up…</p>');
 const k=bare(w);let I,X,h='';
 try{I=await load('index');let q=0;for(const c of k)q=(q*31+c.charCodeAt(0))%65521;X=await load('w'+q%I.n);const y=k.replace(/^(و|ف)/,'');if(!X[k]&&y!==k){q=0;for(const c of y)q=(q*31+c.charCodeAt(0))%65521;const Y=await load('w'+q%I.n);if(Y[y])X={[k]:Y[y]}}}catch(e){if(last===me)shell(w,'<p class="ln">The lexicon could not be loaded. Connect to the internet, or install the site for offline use from the home page.</p>');return}
 let v=X[k];
 if(v===undefined){try{for(const y of forms(k)){const Y=await load('w'+slot(y)%I.n);if(Y[y]!==undefined){v=Y[y];break}}}catch(e){}if(last!==me)return}
 if(v===undefined)h='<p class="ln">No entry was found for this word in this copy of Lane\'s Lexicon.</p>';
 else if(typeof v==='number')h=`<p class="lg">${esc(I.notes[v])}</p><p class="ln">This short note was added by this site, because Lane's Lexicon has no clear entry for this word.</p>`;
 else{
  const [ri,ei,ap]=v[pick],root=I.roots[ri];let E;
  try{E=(await load(I.file[ri]))[root]}catch(e){if(last===me)shell(w,'<p class="ln">This entry could not be loaded. Check your internet connection and try again.</p>');return}
  const e=E[ei],fm=fiqh(k),g=fm?'':gist(e[1]);
  const alt=v.map((x,i)=>i===pick?'':`<button data-alt="${i}"><span lang="ar">${[...I.roots[x[0]]].join(' ')}</span></button>`).join('');
  h=`<p class="lr">Root <b lang="ar">${[...root].join(' ')}</b>${alt?` <span class="la2">or perhaps ${alt}</span>`:''}</p>${g?`<p class="lg">${esc(g)}</p>`:''}`+
   (fm?`<p class="lg">${esc(fm)}</p><p class="ln">This is the meaning in fiqh, added by this site. Lane's own entry is below and gives the word's other meanings.</p>`:'')+
   `<article class="le"><h4 lang="ar">${esc(head(e))}</h4>${ap===1?'<p class="ln">Lane has no separate heading for this form, so this is the entry for the verb it comes from.</p>':ap?'<p class="ln">No heading matched this exact form. This is an entry from the same root; the others are listed below.</p>':''}<p>${body(e[1])}</p></article>`+
   (E.length>1?`<h5>Other words from this root</h5>${E.map((o,i)=>i===ei?'':`<details class="lo" data-i="${i}"><summary><span lang="ar">${esc(head(o).slice(0,46))}</span><small>${esc(gist(o[1]).slice(0,70))}</small></summary><p></p></details>`).join('')}`:'');
  box._E=E;
 }
 if(last!==me)return;shell(w,h);box._w=w;const b=box.querySelector('.lbody');b.focus({preventScroll:true});
}
const shut=()=>{last=null;box.hidden=back.hidden=mark.hidden=true;box.innerHTML='';if(from&&from.focus)from.focus({preventScroll:true})};
let from=null;
box.addEventListener('toggle',e=>{const d=e.target;if(d.open&&d.dataset.i&&!d.lastElementChild.innerHTML)d.lastElementChild.innerHTML=body(box._E[+d.dataset.i][1])},true);
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const d=b.dataset;
 if('close' in d)shut();
 else if('more' in d){b.previousElementSibling.hidden=false;b.remove()}
 else if(d.alt)look(box._w,+d.alt);
 else if('copy' in d)navigator.clipboard&&navigator.clipboard.writeText(para).then(()=>{b.textContent='Copied'},()=>{b.textContent='Could not copy'});
});
back.addEventListener('click',e=>{e.stopPropagation();shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){e.stopImmediatePropagation();shut()}},true);
addEventListener('hashchange',()=>{if(!box.hidden)shut()});
// press and hold
let tm=0,sx=0,sy=0,held=0;const drop=()=>{clearTimeout(tm);tm=0};
document.addEventListener('pointerdown',e=>{drop();held=0;if(!e.isPrimary||e.button||e.target.closest('#lex,#lexback,input,select,textarea'))return;sx=e.clientX;sy=e.clientY;
 tm=setTimeout(()=>{tm=0;const f=wordAt(sx,sy);if(!f)return;held=Date.now();from=document.activeElement;
  const p=f.n.parentElement.closest('p,blockquote,li,h1,h2,h3,h4,summary,td');para=p?p.innerText.trim():'';
  const s=getSelection();s&&s.removeAllRanges();Object.assign(mark.style,{left:f.q.left-3+'px',top:f.q.top+'px',width:f.q.width+6+'px',height:f.q.height+'px'});mark.hidden=false;
  if(navigator.vibrate)try{navigator.vibrate(12)}catch(z){}
  look(f.w)},HOLD)},true);
document.addEventListener('pointermove',e=>{if(tm&&Math.hypot(e.clientX-sx,e.clientY-sy)>10)drop()},true);
for(const t of ['pointerup','pointercancel','scroll'])document.addEventListener(t,drop,true);
// the press that opened the lexicon must not also follow a link, or close the lexicon again
document.addEventListener('click',e=>{if(held&&e.detail){e.preventDefault();e.stopImmediatePropagation()}held=0},true);
document.addEventListener('click',e=>{if(e.defaultPrevented||!e.target.closest('.tx,.rul p[lang=ar]')||String(getSelection()).trim())return;const f=wordAt(e.clientX,e.clientY);if(!f)return;from=document.activeElement;const p=f.n.parentElement.closest('p');para=p?p.innerText.trim():'';Object.assign(mark.style,{left:f.q.left-3+'px',top:f.q.top+'px',width:f.q.width+6+'px',height:f.q.height+'px'});mark.hidden=false;look(f.w)});
document.addEventListener('contextmenu',e=>{if((held||tm)&&matchMedia('(pointer:coarse)').matches&&!e.target.closest('input')){e.preventDefault()}},true);
document.addEventListener('dragstart',e=>{if(tm||held)e.preventDefault()},true);
}

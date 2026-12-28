'use strict';
// Save the site on this device. Two choices: the compared issues only, or everything.
{
const DATA='fiqhenc-data',KEY='fiqhenc-offline',MB=n=>Math.max(1,Math.round(n/1e6));
const can='serviceWorker' in navigator&&'caches' in window&&isSecureContext;
let ask=null,busy='',done=0,all=0,msg='',how=false,stop=false,F=null;
const app=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const state=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}},put=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const DN=svg('M12 4v11M7 11l5 5 5-5M5 20h14'),OK=svg('M5 13l4 4L19 7');
const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const steps=()=>app()?'':ios()?S('To add the app icon in Safari, tap the Share button, then “Add to Home Screen”.','لإضافة الأيقونة: اضغط زر المشاركة في سفاري ثم «إضافة إلى الشاشة الرئيسية».'):S('To add the app icon, open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.','لإضافة الأيقونة: افتح قائمة المتصفح (⋮) واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».');
const list=async()=>F||(F=await fetch('offline-files.json?v='+VER,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}));
const want=(L,k)=>k==='all'?L:L.filter(f=>!/^data\/[xt]\//.test(f[0]));
const size=k=>F?MB(want(F,k).reduce((a,f)=>a+f[2],0)):0;
window.drawInstall=()=>{
 const x=document.querySelector('#inst');if(!x)return;const p=s=>s?`<p${la()}>${s}</p>`:'',h=`<h2>${DN}${one('Use it offline','الاستعمال بلا إنترنت')}</h2>`,s=state();
 if(!can){x.innerHTML=h+p(S('This browser cannot save the site. Open it in Chrome, Edge or Safari.','هذا المتصفح لا يدعم الحفظ. افتح الموقع في كروم أو إيدج أو سفاري.'));return}
 if(!F){list().then(drawInstall,()=>{});}
 if(busy){const c=all?Math.floor(done/all*100):0;x.innerHTML=h+p(S('Saving to this device. Keep this page open until it finishes.','جارٍ الحفظ على هذا الجهاز. أبقِ الصفحة مفتوحة حتى ينتهي.'))+`<div class="pbar" role="progressbar" aria-label="${S('Saving','الحفظ')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${c}"><i style="width:${c}%"></i></div><p><span id="ipc">${c}%</span></p><button class="btn" data-stop>${S('Pause','إيقاف مؤقت')}</button>`+(how?p(steps()):'');return}
 const whole=`<button class="cta" data-save="all">${DN}${S('Save the whole site offline','حفظ الموقع كاملًا بلا إنترنت')}${size('all')?` (${size('all')} MB)`:''}</button>`,part=`<button class="btn" data-save="part">${S('Save only the compared issues','حفظ المسائل المقارنة فقط')}${size('part')?` (${size('part')} MB)`:''}</button>`;
 const icon=ask&&!app()?`<button class="btn" data-icon>${S('Add the app icon','إضافة أيقونة التطبيق')}</button>`:'';
 if(s.k==='all'){x.innerHTML=h+p(OK+' '+S("The whole site is saved on this device: every issue, every passage and Lane's Lexicon. Links to the books and translations still need the internet.",'حُفظ الموقع كاملًا على هذا الجهاز: المسائل والنصوص ومعجم لين. أما روابط الكتب والترجمة فتحتاج إلى الإنترنت.'))+p(steps())+`<div class="ibtn">${icon}<button class="btn" data-del>${S('Remove the saved copy','حذف النسخة المحفوظة')}</button></div>`;return}
 x.innerHTML=h+p(msg||(s.k==='part'?OK+' '+S('The compared issues and the lexicon are saved on this device. You can add every passage too.','حُفظت المسائل المقارنة والمعجم على هذا الجهاز، ويمكنك إضافة جميع النصوص.'):S('The whole site is large, so use Wi-Fi and check that you have space. If it stops, press the button again and it carries on.','الموقع كبير، فاستعمل شبكة واي فاي وتأكد من وجود مساحة. وإن توقف الحفظ فاضغط الزر مرة أخرى ليتابع.')))+`<div class="ibtn">${whole}${s.k==='part'?'':part}${icon}</div>`+(how||s.k?p(steps()):'');
};
const tickP=()=>{const i=document.querySelector('#inst .pbar i');if(!i)return;const c=Math.floor(done/all*100)+'%';i.style.width=c;i.parentNode.setAttribute('aria-valuenow',parseInt(c));document.querySelector('#ipc').textContent=c+' · '+MB(done)+' / '+MB(all)+' MB'};
// each file is kept with its hash, so a stopped or later save only fetches what is missing or changed
async function saveIt(k,quiet){
 if(busy)return;busy=k;stop=false;done=all=0;msg='';drawInstall();let bad=0,full=false;
 try{
  if(!quiet&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  F=null;const L=want(await list(),k),c=await caches.open(DATA);all=L.reduce((a,f)=>a+f[2],0);
  const e=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():{},had=new Map();
  try{const o=await c.match('saved-list');if(o)for(const f of await o.json())had.set(f[0],f[1])}catch(x){}
  const have=new Set((await c.keys()).map(r=>r.url)),got=[],need=L.reduce((a,f)=>a+(had.get(f[0])===f[1]?0:f[3]),0);
  if(e.quota&&e.quota-e.usage<need*1.05){full=true}
  let i=0,n=0;const note=()=>c.put('saved-list',new Response(JSON.stringify(got)));
  const work=async()=>{while(i<L.length&&!full&&!stop){const f=L[i++],u=new URL(f[0]||'./',location.href.split('#')[0]).href;
   for(let a=0;;a++){try{if(!(have.has(u)&&had.get(f[0])===f[1])){const r=await fetch(u+(u.includes('?')?'&':'?')+'h='+f[1],{cache:'no-store'});if(!r.ok)throw Error(r.status);await c.put(u,r)}got.push([f[0],f[1]]);if(++n%80===0)await note();break}
    catch(x){if(x&&x.name==='QuotaExceededError'){full=true;break}if(a>1){bad++;break}await new Promise(y=>setTimeout(y,900*(a+1)))}}
   done+=f[2];tickP()}};
  await Promise.all(Array.from({length:6},work));
  // keep what an earlier, larger save already holds
  if(k==='part'||stop||bad||full)for(const [a,b] of had)if(!got.some(g=>g[0]===a))got.push([a,b]);
  await note();
  if(full)msg=S('There is not enough free space on this device. Free some space and press the button again, or save only the compared issues.','لا توجد مساحة كافية على الجهاز. أفرغ بعض المساحة ثم اضغط الزر مرة أخرى، أو احفظ المسائل المقارنة فقط.');
  else if(stop)msg=S('Paused. Press the button again to carry on from here.','توقف الحفظ مؤقتًا. اضغط الزر مرة أخرى للمتابعة.');
  else if(bad)msg=S('Some files could not be downloaded. Press the button again to fetch the rest.','تعذر تنزيل بعض الملفات. اضغط الزر مرة أخرى لتنزيل الباقي.');
  else put({k,v:VER});
 }catch(e){msg=S('It could not be saved. Connect to the internet, then press the button again.','تعذر الحفظ. اتصل بالإنترنت ثم اضغط الزر مرة أخرى.')}
 busy='';drawInstall();
}
const addIcon=()=>{if(ask){const a=ask;ask=null;a.prompt();a.userChoice.catch(()=>{}).then(drawInstall)}else how=true};
document.addEventListener('click',async e=>{const b=e.target.closest('#inst button');if(!b)return;const d=b.dataset;
 if(d.save){how=!app()&&!ask;saveIt(d.save)}
 else if('icon' in d)addIcon();else if('stop' in d){stop=true;b.disabled=true}
 else if('del' in d){await caches.delete(DATA);put({});msg=S('The saved copy was removed.','حُذفت النسخة المحفوظة.');drawInstall()}
});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!busy)drawInstall()});
addEventListener('appinstalled',()=>{ask=null;how=false;drawInstall()});
if(can){
 navigator.serviceWorker.register('sw.js').catch(()=>{});
 const s=state();if(s.k)caches.open(DATA).then(async c=>{if(!await c.match('saved-list')){put({});drawInstall()}else if(s.v!==VER&&navigator.onLine)saveIt(s.k,true)}).catch(()=>{});
}
drawInstall();
}

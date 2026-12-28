'use strict';
// Unique visitors, through GoatCounter (no cookies, nothing personal). Only on the live website.
// A device is counted the first time it opens the site, and never again unless its browser data is cleared.
{
const GC='https://zax1972.goatcounter.com',PATH='/Fiqh-Encyclopedia-/unique-visitors',KEY='fiqhenc-counted';
let n='';
const live=/\.github\.io$/.test(location.hostname);
window.drawVisits=()=>{const e=document.querySelector('#visits');if(!e)return;e.hidden=!n;if(n)e.innerHTML='👁️ '+one(n+(n==='1'?' unique visitor':' unique visitors'),'عدد الزوار: '+n)};
if(live){
 fetch(GC+'/counter/'+encodeURIComponent(PATH)+'.json').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.count){n=String(j.count).trim();drawVisits()}}).catch(()=>{});
 let old=true;try{old=!!localStorage.getItem(KEY)}catch(e){}
 if(!old){
  window.goatcounter={no_onload:true};
  const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter=GC+'/count';
  g.onload=()=>{const c=window.goatcounter;if(!c||!c.count||(c.filter&&c.filter()))return;c.count({path:PATH,title:'Fiqh Encyclopedia: unique visitors',no_session:true});try{localStorage.setItem(KEY,'1')}catch(e){}};
  document.head.appendChild(g);
 }
}
}

/* چهار دسته اصلی + زیرشاخه‌ها؛ دسته داخلی هر خبر همان cat قدیمی (political/economic/...) است */
const MAINS=[
 {id:'political',title:'سیاسی',icon:'🏛️',cats:['political'],subs:[
   {id:'all',label:'همه سیاسی'},
   {id:'domestic',label:'دولت و مجلس',kw:['مجلس','دولت','رئیس‌جمهور','وزیر','نماینده','قوه قضائیه','هیئت دولت']},
   {id:'intl',label:'بین‌الملل',kw:['وزارت خارجه','دیپلماسی','تحریم','برجام','آمریکا','اروپا','روسیه','چین','جنگ','صلح','هسته‌ای']},
   {id:'hot',label:'🔥 داغ‌های سیاسی',special:'hot'}]},
 {id:'economic',title:'اقتصادی',icon:'📈',cats:['economic'],subs:[
   {id:'all',label:'همه اقتصادی'},
   {id:'market',label:'بورس و بازار',kw:['بورس','دلار','طلا','سکه','بازار','ارز','تورم','بانک']},
   {id:'industry',label:'صنعت، خودرو و مسکن',kw:['خودرو','مسکن','نفت','گاز','واردات','صادرات','یارانه']},
   {id:'hot',label:'🔥 داغ‌های اقتصادی',special:'hot'}]},
 {id:'social',title:'اجتماعی',icon:'👥',cats:['social','incident','sport'],subs:[
   {id:'all',label:'همه اجتماعی'},
   {id:'incident',label:'🚨 حوادث',cat:'incident'},
   {id:'sport',label:'⚽ ورزشی',cat:'sport'},
   {id:'general',label:'عمومی',cat:'social'}]},
 {id:'cultural',title:'فرهنگی',icon:'🎭',cats:['art','fun','tech'],subs:[
   {id:'all',label:'همه فرهنگی'},
   {id:'art',label:'🎬 هنری',cat:'art'},
   {id:'tech',label:'💻 علم و فناوری',cat:'tech'},
   {id:'fun',label:'😄 طنز و سرگرمی',cat:'fun'},
   {id:'media',label:'🎥 چندرسانه‌ای',special:'media'}]},
];
const CAT_LABELS={political:'سیاسی',economic:'اقتصادی',social:'اجتماعی',sport:'ورزشی',art:'هنری',incident:'حوادث',tech:'علم و فناوری',fun:'طنز و سرگرمی'};
const KEYWORDS={
 incident:['حادثه','تصادف','آتش‌سوزی','آتش سوزی','زلزله','سیل','آتش','انفجار','قتل','سرقت','دزدی','کلاهبرداری','دستگیری','بازداشت','نجات','غرق','سقوط','برخورد','کشته','زخمی','اعدام','دادگاه','پلیس','آتش‌نشانی'],
 political:['سیاسی','دولت','مجلس','رئیس‌جمهور','وزارت خارجه','انتخابات','دیپلماسی','تحریم','برجام','جنگ','صلح','نماینده','قوه قضائیه','وزیر'],
 economic:['اقتصاد','بورس','دلار','طلا','سکه','بازار','تورم','بانک','واردات','صادرات','نفت','گاز','پول','یارانه','قیمت خودرو','مسکن','ارز'],
 social:['اجتماعی','دانشگاه','مدرسه','آموزش','سلامت','بیمارستان','کرونا','زلزله','سیل','شهرداری','ترافیک','جمعیت','معلمان','دانشجو','هواشناسی'],
 sport:['فوتبال','ورزش','دیدار','بازیکن','مربی','قهرمانی','المپیک','والیبال','بسکتبال','کشتی','تکواندو','پرسپولیس','استقلال','لیگ','گل'],
 art:['هنری','سینما','فیلم','سریال','بازیگر','موسیقی','تئاتر','نمایشگاه','کتاب','هنرمند','جشنواره','کنسرت','ادبیات','شعر'],
 tech:['فناوری','علم','هوش مصنوعی','اینترنت','موبایل','گوشی','اپلیکیشن','رایانه','کامپیوتر','ربات','ماهواره','فضا','ناسا','اینستاگرام','تلگرام','واتساپ','گوگل','اپل','سامسونگ','سایبری','هک','استارتاپ','دیجیتال'],
 fun:['طنز','جوک','خنده‌دار','خنده دار','سرگرمی','تفریح','بازی فکری','بازیگری','مجری','کمدی','دلنوشته','فان','خاطره','حاشیه','جنجال','سلبریتی','اینفلوئنسر']
};
const MEDIA_WORDS=['ویدیو','فیلم','تصاویر','عکس','گزارش تصویری','گالری','موشن','انیمیشن'];
/* نام، آدرس RSS، دسته پیش‌فرض (اختیاری) */
const SOURCES=[
 {name:'ایرنا',url:'https://www.irna.ir/rss/tp/0',cat:null},
 {name:'ایسنا',url:'https://www.isna.ir/rss',cat:null},
 {name:'مهر',url:'https://www.mehrnews.com/rss',cat:null},
 {name:'فارس',url:'https://www.farsnews.ir/rss',cat:null},
 {name:'تسنیم',url:'https://www.tasnimnews.com/fa/rss/allnews',cat:null},
 {name:'خبرآنلاین',url:'https://www.khabaronline.ir/rss',cat:null},
 {name:'تابناک',url:'https://www.tabnak.ir/fa/rss/allnews'}, {name:'باشگاه خبرنگاران',url:'https://www.yjc.ir/fa/rss/allnews'}, {name:'زومیت',url:'https://www.zoomit.ir/rss/'}, {name:'ورزش۳',url:'https://www.varzesh3.com/rss/all',cat:'sport'},
];
let allNews=[],currentMain='political',currentSub='all',shown=20,query='',bookmarks=new Set(JSON.parse(localStorage.getItem('bm')||'[]'));
const $=s=>document.querySelector(s);
const faNum=n=>Number(n).toLocaleString('fa-IR');
const strip=t=>{const d=document.createElement('div');d.innerHTML=t||'';return d.textContent.trim()};
function categorize(title,desc,def){
 if(def) return def;
 const txt=title+' '+desc;
 let best=null,bestScore=0;
 for(const [cat,words] of Object.entries(KEYWORDS)){
   const score=words.filter(w=>txt.includes(w)).length;
   if(score>bestScore){bestScore=score;best=cat}
 }
 return bestScore?best:'social';
}
function relativeTime(d){
 const diff=Date.now()-d.getTime();
 if(diff<60000) return 'هم‌اکنون';
 if(diff<3600000) return faNum(Math.floor(diff/60000))+' دقیقه پیش';
 if(diff<86400000) return faNum(Math.floor(diff/3600000))+' ساعت پیش';
 return d.toLocaleDateString('fa-IR')+' • '+d.toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'});
}
async function fetchFeed(src){
 const enc=encodeURIComponent(src.url);
 const attempts=[
  `proxy.php?url=${enc}`,                                                  // هاست ایرانی (PHP) — مطمئن‌ترین مسیر
  `/rss?url=${enc}`,                                                     // سرور پایتون (server.py)
  `https://api.allorigins.win/raw?url=${enc}`,
  `https://api.codetabs.com/v1/proxy?quest=${enc}`,
  `https://cors.isomorphic-git.org/${src.url}`,
  src.url                                                                // مستقیم (اگر CORS اجازه دهد)
 ];
 let lastErr;
 for(const target of attempts){
   try{
     const res=await fetch(target);
     if(!res.ok) throw new Error('HTTP '+res.status);
     const xmlText=await res.text();
     if(!xmlText.includes('<item')) throw new Error('no items');
     const xml=new DOMParser().parseFromString(xmlText,'text/xml');
     const items=[...xml.querySelectorAll('item')].slice(0,25);
     if(items.length) return items.map(it=>{
   const title=strip(it.querySelector('title')?.textContent);
   const desc=strip(it.querySelector('description')?.textContent);
   const link=it.querySelector('link')?.textContent.trim();
   const date=new Date(it.querySelector('pubDate')?.textContent||Date.now());
   const img=it.querySelector('enclosure')?.getAttribute('url')||it.querySelector('media\\\\:content')?.getAttribute('url')||'';
   return {title,desc,link,date:isNaN(date)?new Date():date,img,source:src.name,cat:categorize(title,desc,src.cat)};
 }).filter(x=>x.title&&x.link);
   }catch(e){lastErr=e} // مسیر بعدی امتحان می‌شود
 }
 throw lastErr||new Error(src.name);
}
async function loadNews(showLoading=true){
 if(showLoading){$('#status').textContent='در حال اتصال به خبرگزاری‌ها...';$('#newsList').innerHTML='<div class="shimmer"></div>'.repeat(6)}
 const results=await Promise.allSettled(SOURCES.map(fetchFeed));
 allNews=[];let ok=0;
 results.forEach((r,i)=>{if(r.status==='fulfilled'){ok++;allNews.push(...r.value)}else console.warn('خطای منبع:',SOURCES[i].name,r.reason)});
 // حذف خبر تکراری و مرتب‌سازی خودکار از جدید به قدیم
 const seen=new Set();
 allNews=allNews.filter(x=>{if(seen.has(x.link))return false;seen.add(x.link);return true});
 allNews.sort((a,b)=>b.date-a.date);
 // امتیاز داغ‌ترین‌ها: تیترهایی که واژه‌های کلیدی‌شان در خبرگزاری‌های دیگر هم تکرار شده + تازگی خبر
 const freq={};
 const wordsOf=t=>t.split(/[^\u0600-\u06FFa-zA-Z0-9]+/).filter(w=>w.length>3);
 allNews.forEach(x=>wordsOf(x.title).forEach(w=>freq[w]=(freq[w]||0)+1));
 const now=Date.now();
 allNews.forEach(x=>{const shared=wordsOf(x.title).reduce((s,w)=>s+(freq[w]>1?freq[w]:0),0);const ageH=(now-x.date)/3600000;x.hotScore=shared*10+Math.max(0,48-ageH);x.isMedia=!!x.img||MEDIA_WORDS.some(w=>(x.title+x.desc).includes(w))});
 $('#countAll').textContent=faNum(allNews.length);
 $('#updatedAt').textContent=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const failed=SOURCES.filter((s,i)=>results[i].status!=='fulfilled').map(s=>s.name);
 $('#status').textContent=ok?`خبرها از ${faNum(ok)} منبع به‌روز شد.${failed.length?' (فعلاً در دسترس نبود: '+failed.join('، ')+')':''}`:'⚠️ فعلاً اتصال به خبرگزاری‌ها برقرار نشد. چند ثانیه دیگر دکمه بروزرسانی ⟳ را بزنید.';
 renderCats();render();
}
function mainOf(x){return MAINS.find(m=>m.cats.includes(x.cat))?.id||'social'}
function currentMainObj(){return MAINS.find(m=>m.id===currentMain)}
function subList(mainId){return allNews.filter(x=>mainOf(x)===mainId)}
function applySub(list,sub){
 if(!sub||sub.id==='all')return list;
 if(sub.special==='hot')return [...list].sort((a,b)=>b.hotScore-a.hotScore).slice(0,20);
 if(sub.special==='media')return list.filter(x=>x.isMedia);
 if(sub.cat)return list.filter(x=>x.cat===sub.cat);
 if(sub.kw)return list.filter(x=>sub.kw.some(w=>(x.title+x.desc).includes(w)));
 return list;
}
function filtered(){
 const main=currentMainObj();
 const sub=main.subs.find(s=>s.id===currentSub)||main.subs[0];
 let list=applySub(subList(currentMain),sub);
 if(query) list=list.filter(x=>(x.title+x.desc).includes(query));
 return $('#sortSel').value==='old'&&sub.special!=='hot'?[...list].reverse():list;
}
function catTitle(id){return CAT_LABELS[id]||'اجتماعی'}
function adCardHTML(ad){
 if(!ad)return '';
 return `<div class="ad-card"><span class="ad-tag">تبلیغات</span>${ad.image?`<img src="${ad.image}" alt="" onerror="this.remove()">`:''}<h4>${ad.title||''}</h4><p>${ad.text||''}</p>${ad.url?`<a class="ad-btn" target="_blank" rel="noopener" href="${ad.url}">${ad.button||'مشاهده'}</a>`:''}</div>`;
}
let ADS=[],AD_CONTACT=null,AD_NETWORK=null;
async function loadAds(){
 let data;
 try{data=await (await fetch('ads.json?v='+Date.now())).json();}catch(e){data=null}
 if(Array.isArray(data)){ADS=data;}
 else if(data&&typeof data==='object'){ADS=data.ads||[];AD_CONTACT=data.contact||null;AD_NETWORK=data.network||null;}
 else{ADS=[];}
 const pick=()=>ADS.length?ADS[Math.floor(Math.random()*ADS.length)]:null;
 const top=$('#adTop'),bot=$('#adBottom');
 if(top)top.innerHTML=adCardHTML(pick());
 if(bot)bot.innerHTML=adCardHTML(pick());
 // اطلاعات تماس رزرو تبلیغ (از ads.json)
 const box=document.querySelector('.ad-contact');
 if(box&&AD_CONTACT){
   const btns=box.querySelector('.ad-contact-btns');
   if(btns)btns.innerHTML=`${AD_CONTACT.eitaa?`<a class="ad-btn" href="https://eitaa.com/${AD_CONTACT.eitaa}" target="_blank" rel="noopener">🟣 ایتا</a>`:''}${AD_CONTACT.bale?`<a class="ad-btn" href="https://ble.ir/${AD_CONTACT.bale}" target="_blank" rel="noopener">🟢 بله</a>`:''}${AD_CONTACT.phone?`<a class="ad-btn" href="tel:${AD_CONTACT.phone}">📞 ${AD_CONTACT.eitaa||AD_CONTACT.phone}</a>`:''}`;
   const hint=box.querySelector('small');if(hint)hint.textContent='';
 }
 // جایگاه شبکه تبلیغاتی (یکتانت/مدیااد/تپسل): اگر کد HTML تبلیغ در ads.json بخش network.script وارد شده باشد، نمایش داده می‌شود
 const net=$('#adNetwork');
 if(net&&AD_NETWORK&&AD_NETWORK.script){net.innerHTML=AD_NETWORK.script;}
}
function cardHTML(x){
 return `<article class="card" onclick="openNews('${encodeURIComponent(x.link)}')">
  ${x.img?`<img src="${x.img}" style="width:100%;height:150px;object-fit:cover;border-radius:12px" onerror="this.remove()">`:''}
  <h3>${x.title}</h3><p>${x.desc||''}</p>
  <div class="meta"><span class="badge">${catTitle(x.cat)}</span><span class="source">${x.source}</span><span>${relativeTime(x.date)}</span>
  <button class="bookmark" onclick="event.stopPropagation();toggleBm('${encodeURIComponent(x.link)}')" title="نشان کردن">${bookmarks.has(x.link)?'🔖':'☆'}</button></div></article>`;
}
window.toggleBm=l=>{const link=decodeURIComponent(l);bookmarks.has(link)?bookmarks.delete(link):bookmarks.add(link);localStorage.setItem('bm',JSON.stringify([...bookmarks]));render()};
window.openNews=l=>{
 const x=allNews.find(n=>n.link===decodeURIComponent(l));if(!x)return;
 $('#readerBody').innerHTML=`<div class="meta"><span class="badge">${catTitle(x.cat)}</span><span class="source">${x.source}</span><span>${relativeTime(x.date)}</span></div>
 ${x.img?`<img src="${x.img}" onerror="this.remove()">`:''}<h2 style="line-height:1.8">${x.title}</h2><p>${x.desc||'خلاصه خبر در منبع موجود است؛ برای خواندن متن کامل وارد سایت خبرگزاری شوید.'}</p>
 <a class="open-link" target="_blank" href="${x.link}">خواندن خبر کامل در ${x.source} ←</a>
 <div style="margin-top:18px">${ADS.length?adCardHTML(ADS[Math.floor(Math.random()*ADS.length)]):''}</div>`;
 reader.showModal();
 const _c=$('#readerClose'); if(_c) _c.onclick=()=>reader.close();
 reader.onclick=e=>{const r=reader.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) reader.close();};

};
function render(){
 const list=filtered();
 const main=currentMainObj();const sub=main.subs.find(s=>s.id===currentSub)||main.subs[0];
 $('#sectionTitle').textContent=main.title+(sub.id!=='all'?' ← '+sub.label.replace(/^[^ ]+ /, ''):'')+(query?` — نتایج «${query}»`:'');
 const first=list[0];
 $('#featured').innerHTML=(!query&&first)?`<div class="featured" onclick="openNews('${encodeURIComponent(first.link)}')"><span class="badge">🔴 مهم‌ترین خبر</span><h3>${first.title}</h3><p>${first.desc||''}</p><div class="meta"><span class="source">${first.source}</span><span>${relativeTime(first.date)}</span></div></div>`:'';
 const rest=query?list:list.slice(1);
 const cards=rest.slice(0,shown);
 const parts=cards.map(cardHTML);
 if(!query&&cards.length>6&&ADS.length)parts.splice(6,0,adCardHTML(ADS[Math.floor(Math.random()*ADS.length)]));
 $('#newsList').innerHTML=parts.join('')||'<p class="status">خبری پیدا نشد. دسته دیگری را انتخاب کنید یا بعداً بروزرسانی کنید.</p>';
 $('#moreBtn').classList.toggle('hidden',rest.length<=shown);
}
function renderCats(){
 $('#categories').innerHTML=MAINS.map(m=>{
   const n=subList(m.id).length;
   return `<button class="cat ${m.id===currentMain?'active':''}" onclick="selectCat('${m.id}')"><span class="ic">${m.icon}</span>${m.title}<br><small>${faNum(n)} خبر</small></button>`;
 }).join('');
 const main=currentMainObj();
 $('#subs').innerHTML=main.subs.map(s=>{
   const n=applySub(subList(currentMain),s).length;
   return `<button class="sub ${s.id===currentSub?'active':''}" onclick="selectSub('${s.id}')">${s.label} <small>${faNum(n)}</small></button>`;
 }).join('');
}
window.selectCat=id=>{currentMain=id;currentSub='all';shown=20;renderCats();render()};
window.selectSub=id=>{currentSub=id;shown=20;renderCats();render()};
$('#refreshBtn').onclick=()=>loadNews();
$('#sortSel').onchange=render;
$('#moreBtn').onclick=()=>{shown+=20;render()};
$('#searchInput').oninput=e=>{query=e.target.value.trim();shown=20;render()};
$('#themeBtn').onclick=e=>{document.body.classList.toggle('dark');e.target.textContent=document.body.classList.contains('dark')?'☀️':'🌙';localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')};
if(localStorage.getItem('theme')==='dark'){document.body.classList.add('dark');$('#themeBtn').textContent='☀️'}
$('#liveDate').textContent=new Date().toLocaleDateString('fa-IR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
setInterval(()=>loadNews(false),5*60*1000); // بروزرسانی خودکار هر ۵ دقیقه
loadAds();
loadNews();
/* نصب PWA / APK */
let deferredPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').classList.remove('hidden')});
$('#installBtn').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null}};
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

// قیمت‌ها
async function loadPrices(){const el=document.getElementById('pricesBar');if(!el)return;try{const r=await fetch('proxy.php?action=prices');if(!r.ok)throw 0;const d=await r.json();el.textContent='💵 دلار: '+d.usd+' تومان | 🪙 سکه امامی: '+d.sekee+' تومان | ✨ طلا ۱۸ عیار: '+d.geram+' تومان';}catch(e){el.textContent='💵 قیمت‌ها به‌زودی روی هاست ایران فعال می‌شوند';}}
loadPrices(); setInterval(loadPrices,300000);
// اعلان
(function(){const b=document.getElementById('notifBtn');if(!b||!('Notification'in window))return;if(Notification.permission==='default')b.hidden=false;b.onclick=async()=>{const perm=await Notification.requestPermission();if(perm==='granted'){b.hidden=true;new Notification('خبرینو',{body:'اعلان خبرهای فوری فعال شد 🔔'});}};})();

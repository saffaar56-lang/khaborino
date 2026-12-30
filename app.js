const CATEGORIES=[
 {id:'all',title:'همه اخبار',icon:'🗞️',color:'#0f2a5c'},
 {id:'political',title:'سیاسی',icon:'🏛️',color:'#7c3aed'},
 {id:'economic',title:'اقتصادی',icon:'📈',color:'#059669'},
 {id:'social',title:'اجتماعی',icon:'👥',color:'#d97706'},
 {id:'sport',title:'ورزشی',icon:'⚽',color:'#dc2626'},
 {id:'art',title:'هنری',icon:'🎬',color:'#db2777'},
 {id:'incident',title:'حوادث',icon:'🚨',color:'#ea580c'},
 {id:'tech',title:'علم و فناوری',icon:'💻',color:'#0891b2'},
];
const KEYWORDS={
 incident:['حادثه','تصادف','آتش‌سوزی','آتش سوزی','زلزله','سیل','آتش','انفجار','قتل','سرقت','دزدی','کلاهبرداری','دستگیری','بازداشت','نجات','غرق','سقوط','برخورد','کشته','زخمی','اعدام','دادگاه','پلیس','آتش‌نشانی'],
 political:['سیاسی','دولت','مجلس','رئیس‌جمهور','وزارت خارجه','انتخابات','دیپلماسی','تحریم','برجام','جنگ','صلح','نماینده','قوه قضائیه','وزیر'],
 economic:['اقتصاد','بورس','دلار','طلا','سکه','بازار','تورم','بانک','واردات','صادرات','نفت','گاز','پول','یارانه','قیمت خودرو','مسکن','ارز'],
 social:['اجتماعی','دانشگاه','مدرسه','آموزش','سلامت','بیمارستان','کرونا','زلزله','سیل','شهرداری','ترافیک','جمعیت','معلمان','دانشجو','هواشناسی'],
 sport:['فوتبال','ورزش','دیدار','بازیکن','مربی','قهرمانی','المپیک','والیبال','بسکتبال','کشتی','تکواندو','پرسپولیس','استقلال','لیگ','گل'],
 art:['هنری','سینما','فیلم','سریال','بازیگر','موسیقی','تئاتر','نمایشگاه','کتاب','هنرمند','جشنواره','کنسرت','ادبیات','شعر'],
 tech:['فناوری','علم','هوش مصنوعی','اینترنت','موبایل','گوشی','اپلیکیشن','رایانه','کامپیوتر','ربات','ماهواره','فضا','ناسا','اینستاگرام','تلگرام','واتساپ','گوگل','اپل','سامسونگ','سایبری','هک','استارتاپ','دیجیتال']
};
/* نام، آدرس RSS، دسته پیش‌فرض (اختیاری) */
const SOURCES=[
 {name:'ایرنا',url:'https://www.irna.ir/rss/tp/0',cat:null},
 {name:'ایسنا',url:'https://www.isna.ir/rss',cat:null},
 {name:'مهر',url:'https://www.mehrnews.com/rss',cat:null},
 {name:'فارس',url:'https://www.farsnews.ir/rss',cat:null},
 {name:'تسنیم',url:'https://www.tasnimnews.com/fa/rss/allnews',cat:null},
 {name:'خبرآنلاین',url:'https://www.khabaronline.ir/rss',cat:null},
 {name:'ورزش۳',url:'https://www.varzesh3.com/rss/all',cat:'sport'},
];
let allNews=[],currentCat='all',shown=20,query='',bookmarks=new Set(JSON.parse(localStorage.getItem('bm')||'[]'));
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
 // عبور از محدودیت CORS با پروکسی عمومی؛ اگر باز نشد، منبع حذف نمی‌شود و در بروزرسانی بعدی تلاش می‌شود
 const target='https://api.allorigins.win/raw?url='+encodeURIComponent(src.url);
 const res=await fetch(target);
 if(!res.ok) throw new Error(src.name);
 const xmlText=await res.text();
 const xml=new DOMParser().parseFromString(xmlText,'text/xml');
 const items=[...xml.querySelectorAll('item')].slice(0,25);
 return items.map(it=>{
   const title=strip(it.querySelector('title')?.textContent);
   const desc=strip(it.querySelector('description')?.textContent);
   const link=it.querySelector('link')?.textContent.trim();
   const date=new Date(it.querySelector('pubDate')?.textContent||Date.now());
   const img=it.querySelector('enclosure')?.getAttribute('url')||it.querySelector('media\\\\:content')?.getAttribute('url')||'';
   return {title,desc,link,date:isNaN(date)?new Date():date,img,source:src.name,cat:categorize(title,desc,src.cat)};
 }).filter(x=>x.title&&x.link);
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
 $('#countAll').textContent=faNum(allNews.length);
 $('#updatedAt').textContent=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 $('#status').textContent=ok?`خبرها از ${faNum(ok)} منبع به‌روز شد.`:'⚠️ فعلاً اتصال به خبرگزاری‌ها برقرار نشد. چند ثانیه دیگر دکمه بروزرسانی ⟳ را بزنید.';
 renderCats();render();
}
function filtered(){
 let list=allNews.filter(x=>currentCat==='all'||x.cat===currentCat);
 if(query) list=list.filter(x=>(x.title+x.desc).includes(query));
 return $('#sortSel').value==='old'?[...list].reverse():list;
}
function catTitle(id){return CATEGORIES.find(c=>c.id===id)?.title||'اجتماعی'}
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
 <a class="open-link" target="_blank" href="${x.link}">خواندن خبر کامل در ${x.source} ←</a>`;
 reader.showModal();
};
function render(){
 const list=filtered();
 $('#sectionTitle').textContent=catTitle(currentCat)+(query?` — نتایج «${query}»`:'');
 const first=list[0];
 $('#featured').innerHTML=(!query&&first)?`<div class="featured" onclick="openNews('${encodeURIComponent(first.link)}')"><span class="badge">🔴 مهم‌ترین خبر</span><h3>${first.title}</h3><p>${first.desc||''}</p><div class="meta"><span class="source">${first.source}</span><span>${relativeTime(first.date)}</span></div></div>`:'';
 const rest=query?list:list.slice(1);
 $('#newsList').innerHTML=rest.slice(0,shown).map(cardHTML).join('')||'<p class="status">خبری پیدا نشد. دسته دیگری را انتخاب کنید یا بعداً بروزرسانی کنید.</p>';
 $('#moreBtn').classList.toggle('hidden',rest.length<=shown);
}
function renderCats(){
 $('#categories').innerHTML=CATEGORIES.map(c=>{
   const n=c.id==='all'?allNews.length:allNews.filter(x=>x.cat===c.id).length;
   return `<button class="cat ${c.id===currentCat?'active':''}" onclick="selectCat('${c.id}')"><span class="ic">${c.icon}</span>${c.title}<br><small>${faNum(n)} خبر</small></button>`;
 }).join('');
}
window.selectCat=id=>{currentCat=id;shown=20;renderCats();render();document.querySelector('main').scrollIntoView({behavior:'smooth'})};
$('#refreshBtn').onclick=()=>loadNews();
$('#sortSel').onchange=render;
$('#moreBtn').onclick=()=>{shown+=20;render()};
$('#searchInput').oninput=e=>{query=e.target.value.trim();shown=20;render()};
$('#themeBtn').onclick=e=>{document.body.classList.toggle('dark');e.target.textContent=document.body.classList.contains('dark')?'☀️':'🌙';localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')};
if(localStorage.getItem('theme')==='dark'){document.body.classList.add('dark');$('#themeBtn').textContent='☀️'}
$('#liveDate').textContent=new Date().toLocaleDateString('fa-IR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
setInterval(()=>loadNews(false),5*60*1000); // بروزرسانی خودکار هر ۵ دقیقه
loadNews();
/* نصب PWA / APK */
let deferredPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').classList.remove('hidden')});
$('#installBtn').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null}};
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

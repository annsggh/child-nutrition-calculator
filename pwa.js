{
// Установка на телефон и обновления.
const $=i=>document.getElementById(i),ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
let ev=null;const alone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(!alone())$('inst').hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
addEventListener('appinstalled',()=>{$('inst').hidden=true});
const mine=()=>{try{const s=JSON.parse(localStorage.getItem('pit-kalk-1'));return s&&!s.doc&&s.c||''}catch{return''}};
const help=()=>(ios&&mine()?`Дневник уже работает здесь, устанавливать приложение не обязательно. В приложении он начнётся с чистого листа, и ID ${mine()} нужно будет ввести ещё раз. `:'')+(/; wv\)|Telegram|Instagram|FBAN|FBAV|VK/i.test(ua)?'Сначала откройте эту страницу в обычном браузере: из мессенджера приложение не ставится. ':'')+(ios?'Откройте страницу в Safari, нажмите «Поделиться», затем «На экран „Домой“». Записи из браузера в приложение не переходят, поэтому сначала установите его, а потом начинайте дневник.':/Android/.test(ua)?'Откройте меню браузера и выберите «Установить приложение» или «Добавить на главный экран».':'Откройте эту страницу на телефоне. В Chrome на компьютере значок установки стоит справа в адресной строке.');
$('ib').onclick=async()=>{if(ev){const e=ev;ev=null;e.prompt();try{if((await e.userChoice).outcome==='accepted')$('inst').hidden=true}catch{}return}$('ih').textContent=help();$('ih').hidden=!$('ih').hidden};
try{navigator.storage?.persist?.().catch(()=>{})}catch{}
if('serviceWorker'in navigator){
 const had=!!navigator.serviceWorker.controller;let ready=false;
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{const u=()=>r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')u();else if(ready)location.reload()});setInterval(u,36e5)}).catch(()=>{});
 // Новая версия: перезагружаем при сворачивании или по кнопке, чтобы не прервать ввод. Записи сохраняются.
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){ready=true;$('upd').hidden=false}});
 $('ub').onclick=()=>location.reload();
}
}

/* 内置浏览器识别与下载跳转 */
(function(){
var ua=navigator.userAgent;
var wechat=/MicroMessenger/i.test(ua), tiktok=/musical_ly|BytedanceWebview|ByteLocale|trill_|aweme/i.test(ua), other=/\bQQ\/|Weibo|Instagram|FBAN|FBAV|Line\//i.test(ua);
var ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1), android=/Android/i.test(ua);
var inapp=wechat||tiktok||other;
var box=document.getElementById('dl');

if(!box){ /* 官网页面：内置浏览器里点下载按钮，先进入中转页 */
  if(inapp) document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-dl]'); if(a){e.preventDefault();location.href=a.getAttribute('data-dl')}
  });
  return;
}

/* 中转页 */
var zh=/^zh/i.test(navigator.language||'zh'), store=box.getAttribute('data-store');
var t=zh?{open:'在 Safari 中打开',store:'前往 App Store 下载',copy:'复制链接',copied:'已复制，请打开 Safari 粘贴访问',fail:'复制失败，请点右上角菜单里的“复制链接”',
 wechat:'点右上角“···”，选择“在浏览器打开”，即可跳转到 App Store',tiktok:'点下面的按钮。如果没有反应，点右上角“···”选择“在浏览器打开”，或复制链接到 Safari',other:'点右上角菜单，选择“在浏览器打开”，或复制链接到 Safari',
 android:'这款应用只支持 iPhone 和 iPad，请在苹果设备上打开本页。',go:'正在打开 App Store，如果没有跳转请点按钮。'}
:{open:'Open in Safari',store:'Download on the App Store',copy:'Copy link',copied:'Copied. Open Safari and paste it.',fail:'Could not copy. Use “Copy link” in the top-right menu.',
 wechat:'Tap "···" at the top right and choose "Open in Browser" to get to the App Store.',tiktok:'Tap the button below. If nothing happens, tap "···" and choose "Open in browser", or copy the link into Safari.',other:'Open the menu at the top right and choose "Open in browser", or copy the link into Safari.',
 android:'This app is for iPhone and iPad only. Open this page on an Apple device.',go:'Opening the App Store. If nothing happens, tap the button.'};
document.documentElement.lang=zh?'zh-CN':'en';
var tip=document.getElementById('tip'),btn=document.getElementById('go'),copy=document.getElementById('copy'),link=document.getElementById('url');
link.textContent=location.href.split('#')[0];
link.hidden=true; /* 地址不显示，只用于复制 */
copy.textContent=t.copy;
function fail(){tip.textContent=t.fail}
function legacy(){var x=document.createElement('textarea');x.value=link.textContent;document.body.appendChild(x);x.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}x.remove();ok?tip.textContent=t.copied:fail()}
copy.onclick=function(){navigator.clipboard?navigator.clipboard.writeText(link.textContent).then(function(){tip.textContent=t.copied},legacy):legacy()};

if(android){tip.textContent=t.android;btn.hidden=true;return}
if(!inapp){btn.textContent=t.store;btn.href=store;copy.hidden=true;
  if(ios){tip.textContent=t.go;location.replace(store)} return}

document.body.classList.add('inapp');
tip.textContent=wechat?t.wechat:tiktok?t.tiktok:t.other;
if(tiktok&&ios&&location.protocol==='https:'){btn.textContent=t.open;btn.href='x-safari-'+location.href.split('#')[0]}
else btn.hidden=true;
})();

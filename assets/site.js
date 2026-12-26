(function(){
var dlg=document.getElementById('qrd');
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-qr]');
 if(b){dlg.querySelector('h3').textContent=b.dataset.name;dlg.querySelector('img').src=b.dataset.qr;if(dlg.showModal)dlg.showModal();else location.href=b.dataset.qr}
 else if(e.target===dlg)dlg.close()});
var cards=[].slice.call(document.querySelectorAll('.card[data-cat]')),q=document.getElementById('q'),cat='all';
function apply(){var k=q.value.trim().toLowerCase(),n=0;cards.forEach(function(c){var ok=(cat==='all'||c.dataset.cat===cat)&&c.dataset.text.indexOf(k)>-1;c.hidden=!ok;if(ok)n++});document.getElementById('empty').hidden=n>0}
if(q){q.addEventListener('input',apply);[].forEach.call(document.querySelectorAll('.chips button'),function(b,_,all){b.addEventListener('click',function(){cat=b.dataset.cat;[].forEach.call(all,function(x){x.setAttribute('aria-pressed',x===b)});apply()})})}
/* 本地没有图标的应用：从 Apple 公开接口读取，失败时保留内置图形 */
var boxes=[].slice.call(document.querySelectorAll('.icon[data-need]')),ids=boxes.map(function(b){return b.dataset.need}).filter(function(v,i,a){return a.indexOf(v)===i}),got={};
function load(i,list){var cs=['us','cn','sg'];if(!list.length||i>=cs.length)return;var cb='_vi'+i,s=document.createElement('script');
 window[cb]=function(d){(d.results||[]).forEach(function(r){got[r.trackId]=r.artworkUrl512||r.artworkUrl100});
  boxes.forEach(function(b){var u=got[b.dataset.need];if(u){var im=new Image();im.alt='';im.onload=function(){b.textContent='';b.appendChild(im)};im.src=u;b.removeAttribute('data-need')}});
  load(i+1,list.filter(function(x){return !got[x]}))};
 s.onerror=function(){load(i+1,list)};s.src='https://itunes.apple.com/lookup?id='+list.join(',')+'&country='+cs[i]+'&callback='+cb;document.body.appendChild(s)}
load(0,ids);
})();

/* ===== ربط الواجهة الجديدة ===== */
(function(){
  var body=document.body;
  function sync(id){document.querySelectorAll('.nx-nv').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-nx')===id)})}
  var _show=window.showScreen;
  window.showScreen=function(id){body.classList.remove('in-story');_show(id);sync(id)};
  var _list=window.switchToStoriesList;
  window.switchToStoriesList=function(){body.classList.remove('in-story');_list();sync('stories')};
  var _story=window.openStoryDetails;
  window.openStoryDetails=function(i){_story(i);body.classList.add('in-story')};
  window.addEventListener('pageshow',function(){var g=document.getElementById('nxGo');g&&g.classList.remove('press')});
  /* الأقسام: تُجلب من موقعك المنشور (نفس النطاق) وتُعرض هنا، ومع فشل الجلب ننتقل إلى الرابط المطلق */
  var SITE='https://luna-korean.github.io/Website/';
  window.nxLesson=function(el,page,title){
    el.classList.add('press');
    var url=SITE+page,isRd=page==='reading-menu.html';
    var HIDE='<'+'script>(function(){function run(){var rx=/openStories|go=stories/i;var els=document.querySelectorAll("a,button,[onclick],div,li,span");for(var i=0;i<els.length;i++){var e=els[i];var sig=(e.getAttribute("onclick")||"")+(e.getAttribute("href")||"");var tx=(e.textContent||"").replace(/[^؀-ۿ ]/g,"").trim();var hit=rx.test(sig)||(e.children.length<=3&&tx==="القصص");if(!hit)continue;var c=e.closest(".card,.menu-card,.menu-item,.option,li,[class*=card],[class*=item]")||e;if(c.querySelectorAll("a,button,[onclick]").length>3)c=e;c.style.display="none"}}document.addEventListener("DOMContentLoaded",function(){run();setTimeout(run,400);setTimeout(run,1200)})})()<\/'+'script>';
    function go(){window.location.href=url}
    function show(h,hide){
      if(hide)h=h.replace(/<\/body>/i,HIDE+'</body>');
      h=h.replace(/<head([^>]*)>/i,'<head$1><base href="'+SITE+'">');
      if(!/<base /i.test(h))h='<base href="'+SITE+'">'+h;
      var HOME='https://luna-korean.github.io/Luna-Korean-preview/';
      h=h.replace(/(?:window\.)?history\.back\s*\(\s*\)\s*;?/g,'window.nxHome();');
      h=h.replace(/(?:window\.)?location\.(?:href|assign|replace)\s*(?:=|\()\s*['"](?:\.\/|\/Website\/|https:\/\/luna-korean\.github\.io\/Website\/)?(?:index\.html)?['"]\s*\)?\s*;?/g,'window.nxHome();');
      h=h.replace(/href\s*=\s*['"](?:\.\/|\/Website\/|https:\/\/luna-korean\.github\.io\/Website\/)?index\.html['"]/gi,'href="'+HOME+'"');
      var BACK='<'+'script>(function(){var HOME="'+HOME+'";function home(){location.href=HOME}window.nxHome=home;window.goToHome=home;try{history.back=home}catch(e){}document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("a,button,[onclick]");if(!t)return;var sig=(t.getAttribute("onclick")||"")+(t.getAttribute("href")||"");var tx=(t.textContent||"").replace(/\s+/g," ").trim();if(/history\.back|goToHome|nxHome|index\.html/.test(sig)||tx==="رجوع"||tx.indexOf("رجوع للرئيسية")>=0){e.preventDefault();e.stopImmediatePropagation();home()}},true)})()<\/'+'script>';
      h=h.replace(/<head([^>]*)>/i,'<head$1>'+BACK);h=h.replace(/<\/body>/i,BACK+'</body>');
      document.open();document.write(h);document.close();
    }
    setTimeout(function(){
      el.classList.remove('press');
      if(!window.fetch)return go();
      var get=function(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text()})};
      if(isRd)get('reading-menu.html').then(function(h){if(!/reading-system/.test(h))throw 0;show(h)}).catch(function(){get(url).then(function(h){show(h,1)}).catch(go)});
      else get(url).then(function(h){show(h)}).catch(go);
    },180);
  };
  /* الإشعارات */
  var NK='nx_notif_v1';
  function nload(){try{var s=JSON.parse(localStorage.getItem(NK));if(s&&s.items)return s}catch(e){}return{on:false,items:[],last:''}}
  function nsave(s){try{localStorage.setItem(NK,JSON.stringify(s))}catch(e){}}
  function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
  function sysNotify(t,b){try{if('Notification' in window&&Notification.permission==='granted')new Notification(t,{body:b})}catch(e){}}
  function ensureDaily(s){
    if(!s.on||s.last===today())return false;
    var nm=pname(),t='تحدي اليوم جاهز'+(nm?' يا '+nm:'')+' 🌸',b='تدرب على مفردات يومية حسب مستواك';
    s.items.unshift({id:Date.now(),t:t,b:b,ts:Date.now(),read:false});s.last=today();
    s.items=s.items.slice(0,30);sysNotify(t,b);return true;
  }
  function when(ts){var d=new Date(ts);return d.toLocaleDateString('ar',{day:'numeric',month:'long'})+' · '+d.toLocaleTimeString('ar',{hour:'2-digit',minute:'2-digit'})}
  function badge(s){var n=s.items.filter(function(i){return!i.read}).length;var b=document.getElementById('nxBell');if(b)b.classList.toggle('has',n>0)}
  function nrender(){
    var s=nload();if(ensureDaily(s))nsave(s);
    var sw=document.getElementById('nxNotifOn');if(sw)sw.checked=s.on;
    var note=document.getElementById('nxNotifNote'),perm=('Notification' in window)?Notification.permission:'unsupported';
    if(note)note.textContent=!s.on?'فعّل الإشعارات لتصلك تذكيرة يومية بتحدي اليوم.':(perm==='granted'?'الإشعارات مفعّلة، ويصلك إشعار يومي بتحدي اليوم.':'الإشعارات مفعّلة داخل التطبيق. إشعارات النظام غير مسموحة من المتصفح حالياً.');
    var l=document.getElementById('nxNotifList');if(!l)return;
    l.innerHTML=s.items.length?s.items.map(function(i){return'<button class="nx-nit'+(i.read?'':' unread')+'" onclick="nxNotifOpen('+i.id+')"><div class="ic">🌸</div><div><b>'+i.t+'</b><span>'+i.b+'</span><em>'+when(i.ts)+'</em></div></button>'}).join(''):'<div class="nx-nempty">لا توجد إشعارات حالياً'+(s.on?'':'<br>فعّل الإشعارات ليصلك تحدي اليوم كل يوم')+'</div>';
    badge(s);
  }
  window.nxNotifToggle=function(on){
    var s=nload();s.on=on;
    if(on){
      try{if('Notification' in window&&Notification.permission==='default'){var p=Notification.requestPermission();p&&p.then&&p.then(function(){nrender()})}}catch(e){}
      s.last='';ensureDaily(s);
    }
    nsave(s);nrender();
  };
  window.nxNotifOpen=function(id){var s=nload();s.items.forEach(function(i){if(i.id===id)i.read=true});nsave(s);nrender();window.nxChallenge(document.getElementById('nxGo')||document.body)};
  window.nxNotifReadAll=function(){var s=nload();s.items.forEach(function(i){i.read=true});nsave(s);nrender()};
  window.nxNotifClear=function(){var s=nload();s.items=[];nsave(s);nrender()};

  /* الاسم والمرافق */
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function pname(){try{var n=(getAchievements().userName||'').trim();return n&&n!=='متعلم'?n:''}catch(e){return''}}
  function cname(e){var o=document.querySelector('.avatar-option[data-avatar="'+e+'"]');return o?o.getAttribute('data-nm'):''}
  window.nxPreview=function(){
    var sel=document.querySelector('.avatar-option.selected'),e=sel?sel.dataset.avatar:'🐰',nm=(document.getElementById('customName').value||'').trim();
    document.getElementById('nxPrevE').textContent=e;
    document.getElementById('nxPrevT').textContent='أهلاً'+(nm?' يا '+nm:'')+'! أنا '+(cname(e)||'مرافقك')+'، رفيقك في التعلم 🌸';
  };
  document.addEventListener('click',function(e){var o=e.target.closest&&e.target.closest('.avatar-option');if(!o)return;
    document.querySelectorAll('.avatar-option').forEach(function(x){x.classList.remove('selected')});o.classList.add('selected');nxPreview()});
  var _lp=window.loadProfile;
  window.loadProfile=function(){_lp();var b=document.getElementById('nxBubble');if(b){var e=(getAchievements().userAvatar)||'';var n=pname(),c=cname(e);b.textContent=c?('أهلاً'+(n?' يا '+n:'')+'! أنا '+c+'، رفيقك في التعلم 🌸'):'تقدمك محفوظ على هذا الجهاز'}};
  var _oe=window.openEditProfile;
  window.openEditProfile=function(){_oe();if(!document.querySelector('.avatar-option.selected')){var f=document.querySelector('.avatar-option');f&&f.classList.add('selected')}nxPreview()};
  var _sc=window.saveCustomProfile;
  window.saveCustomProfile=function(){var i=document.getElementById('customName');if(i)i.value=i.value.replace(/\s+/g,' ').trim().slice(0,20);_sc();nrender()};
  var _show2=window.showScreen;
  window.showScreen=function(id){_show2(id);if(id==='notifications')nrender()};
  nrender();setInterval(function(){var s=nload();if(ensureDaily(s)){nsave(s);nrender()}},60000);
  /* التحدي: يفتح مباشرة من موقعك المنشور */
  var CHURL='https://luna-korean.github.io/Website/daily-challenge.html#start';
  window.nxChallenge=function(btn){
    btn.classList.add('press');
    setTimeout(function(){btn.classList.remove('press');fetch(CHURL.split('#')[0],{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){var HOME='https://luna-korean.github.io/Luna-Korean-preview/';h=h.replace(/<head([^>]*)>/i,'<head$1><base href="https://luna-korean.github.io/Website/">');var B='<'+'script>(function(){function home(){location.href="'+HOME+'"}window.nxHome=home;window.goToHome=home;document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("a,button,[onclick]");if(!t)return;var sig=(t.getAttribute("onclick")||"")+(t.getAttribute("href")||"");var tx=(t.textContent||"").replace(/\s+/g," ").trim();if(/history\.back|goToHome|nxHome|index\.html/.test(sig)||tx.indexOf("رجوع للرئيسية")>=0){e.preventDefault();e.stopImmediatePropagation();home()}},true)})()<\/'+'script>';h=h.replace(/<\/body>/i,B+'</body>');try{history.pushState(null,'','#start')}catch(e){}document.open();document.write(h);document.close()}).catch(function(){window.location.href=CHURL})},220);
  };
})();

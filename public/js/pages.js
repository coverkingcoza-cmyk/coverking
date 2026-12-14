/* ===== About page: routing + slideshow ===== */
(function(){
 var home=document.getElementById('home'),pg=document.getElementById('about-page'),svp=document.getElementById('services-page'),gpg=document.getElementById('gallery-page'),cpg=document.getElementById('contact-page'),dpg=document.getElementById('delivery-page'),base=document.title,was=false;
 function route(){
  var h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
  var ab=h==='about',sv=h==='our-services',gv=h==='gallery',cv=h==='contact-us',dv=h==='delivery',off=ab||sv||gv||cv||dv;
  home.hidden=off;pg.hidden=!ab;svp.hidden=!sv;gpg.hidden=!gv;cpg.hidden=!cv;dpg.hidden=!dv;
  Array.prototype.forEach.call(document.querySelectorAll('nav a[href="#delivery"]'),function(a){a.classList.toggle('on',dv)});
  Array.prototype.forEach.call(document.querySelectorAll('nav a[href="#about"]'),function(a){a.classList.toggle('on',ab)});
  Array.prototype.forEach.call(document.querySelectorAll('nav a[href="#our-services"]'),function(a){a.classList.toggle('on',sv)});
  Array.prototype.forEach.call(document.querySelectorAll('nav a[href="#gallery"]'),function(a){a.classList.toggle('on',gv)});
  document.title=ab?'About Us – Cover King':sv?'Services – Cover King':gv?'Gallery – Cover King':cv?'Contact Us – Cover King':dv?'Delivery – Cover King':base;
  if(off){window.scrollTo({top:0,behavior:'instant'})}
  else if(was){var el=h&&document.getElementById(h);window.scrollTo({top:el?el.getBoundingClientRect().top+window.scrollY-80:0,behavior:'instant'})}
  was=off;
 }
 window.addEventListener('hashchange',route);route();
})();

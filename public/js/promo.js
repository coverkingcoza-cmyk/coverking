/* Special R300 pop-up: appears once, when the visitor scrolls down from the hero */
(function(){
 var pd=document.getElementById('promo'),pf=document.getElementById('pf'),hero=document.getElementById('top');
 if(!pd||!pf||!hero||!pd.showModal)return;
 var KEY='ck_promo_seen';
 function seen(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
 function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
 var shown=seen();

 /* Light yellow confetti burst, about 3 seconds, skipped if the visitor prefers less motion */
 function confetti(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
  c.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:5';
  pd.appendChild(c);var x=c.getContext('2d');if(!x){c.remove();return}
  var d=Math.min(window.devicePixelRatio||1,1.5),W=c.width=innerWidth*d,H=c.height=innerHeight*d;
  var cols=['#ffd400','#ffe14d','#ffc107','#fff176','#f9a825'],P=[],n=innerWidth<600?70:110,i;
  for(i=0;i<n;i++)P.push({x:Math.random()*W,y:-Math.random()*H*0.5,w:(6+Math.random()*7)*d,h:(4+Math.random()*5)*d,vx:(Math.random()-.5)*3*d,vy:(2+Math.random()*4)*d,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  var t0=null;
  function f(t){
   if(!t0)t0=t;var e=t-t0;x.clearRect(0,0,W,H);
   x.globalAlpha=e>2300?Math.max(0,1-(e-2300)/700):1;
   for(var k=0;k<P.length;k++){var q=P[k];q.x+=q.vx;q.y+=q.vy;q.vy+=.04*d;q.r+=q.vr;
    x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillStyle=q.c;x.fillRect(-q.w/2,-q.h/2,q.w,q.h);x.restore()}
   if(e<3000&&pd.open)requestAnimationFrame(f);else c.remove();
  }
  requestAnimationFrame(f);
 }
 function check(){
  if(shown)return;
  var home=document.getElementById('home');
  if(!home||home.hidden)return;
  if(window.scrollY>hero.offsetHeight*0.3){
   if(document.querySelector('dialog[open]'))return;
   shown=true;mark();window.removeEventListener('scroll',check);pd.showModal();confetti();
  }
 }
 if(!shown)window.addEventListener('scroll',check,{passive:true});
 pd.addEventListener('click',function(e){if(e.target.closest('.x')||e.target===pd)pd.close()});
 pf.addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;
  var msg='SPECIAL DISCOUNT: R300 OFF (same-day request and deposit)\nHi Cover King, I would like to claim the R300 discount.\nName: '+f.n.value+'\nPhone: '+f.p.value+'\nVehicle: '+f.v.value+'\nNeed: '+f.m.value;
  window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),'_blank','noopener');
 });
})();

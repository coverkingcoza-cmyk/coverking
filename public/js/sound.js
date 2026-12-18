/* Soft embroidery-machine sound when the Special Request band scrolls into view.
   Browsers only allow sound after the visitor has tapped/clicked/pressed a key on the page,
   so if the very first scroll is the first interaction, it starts on their next tap or key press. */
(function(){
 var band=document.querySelector('.sr-band');if(!band||!('IntersectionObserver' in window))return;
 var VOL=0.6,KEY='ck-sound-off',COOLDOWN=20000;
 var off=false;try{off=localStorage.getItem(KEY)==='1'}catch(e){}
 var a=new Audio('audio/embroidery-machine.mp3');a.preload='none';a.volume=0;
 var visible=false,waiting=false,fade=null,endedAt=0;
 a.addEventListener('ended',function(){endedAt=Date.now()});
 var btn=document.createElement('button');btn.type='button';btn.className='sr-sound';band.appendChild(btn);
 function label(){btn.textContent=off?'🔇':'🔊';btn.setAttribute('aria-label',off?'Turn embroidery sound on':'Turn embroidery sound off');btn.setAttribute('aria-pressed',off?'true':'false')}
 function ramp(to,ms,done){clearInterval(fade);var from=a.volume,t0=Date.now();fade=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(fade);if(done)done()}},40)}
 function arm(){
  if(waiting)return;waiting=true;
  var ev=['pointerdown','touchend','click','keydown'];
  function go(){ev.forEach(function(n){document.removeEventListener(n,go,true)});waiting=false;start()}
  ev.forEach(function(n){document.addEventListener(n,go,true)});
 }
 function start(){
  if(off||!visible||document.hidden||!a.paused)return;
  if(endedAt&&Date.now()-endedAt<COOLDOWN)return;
  a.volume=0;
  var p=a.play();
  if(p&&p.then)p.then(function(){ramp(VOL,800)}).catch(arm);else ramp(VOL,800);
 }
 function stop(){if(a.paused)return;ramp(0,500,function(){a.pause()})}
 btn.addEventListener('click',function(){
  off=!off;try{localStorage.setItem(KEY,off?'1':'0')}catch(e){}
  label();if(off)stop();else start();
 });
 new IntersectionObserver(function(es){
  visible=es[0].intersectionRatio>=0.5;
  if(visible)start();else stop();
 },{threshold:[0,0.5]}).observe(band);
 document.addEventListener('visibilitychange',function(){if(document.hidden){clearInterval(fade);a.pause()}else start()});
 label();
})();

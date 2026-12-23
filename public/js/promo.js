/* Special 20% pop-up: appears once, just after the visitor scrolls past "Other Things We Make" */
(function(){
 if(document.getElementById('promo'))return;
 var s=document.createElement('style');s.textContent="/* 20% special pop-up: red so it stands apart from the other forms */\n#promo{max-width:520px;background:linear-gradient(170deg,#d62828 0%,#a4161a 55%,#7d0e12 100%);color:#fff;overflow:auto}\n#promo .x{color:#fff;z-index:2;text-shadow:0 1px 6px rgba(0,0,0,.6)}\n#promo .promo-img{display:block;width:100%;height:auto}\n#promo .dlg{padding:18px 22px 22px}\n#promo .dlg h3{font-size:1.8rem;margin-bottom:6px}\n#promo .dlg .lead{color:#ffe4e4}\n#promo label{color:#fff}\n#promo input:not([type=checkbox]),#promo textarea{background:#fff;color:#111;border:2px solid #fff}\n#promo label.dep{border:2px dashed #fff;background:rgba(0,0,0,.18);color:#fff}\n#promo label.dep input{accent-color:#fff}\n#promo .btn{background:#fff;color:#a4161a;border:0;font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,.3)}\n#promo .promo-foot{margin:18px 0 0;padding-top:14px;border-top:3px dotted #fff;text-align:center;font-weight:800;letter-spacing:1px;line-height:1.5}\n/* 20% special: flyer on the left, red form panel on the right */\n#promo{max-width:1020px;width:calc(100% - 24px);background:transparent;box-shadow:none;border-radius:0;max-height:none;overflow:visible}\n#promo .promo-grid{display:grid;grid-template-columns:46fr 54fr;align-items:center}\n#promo .promo-img{display:block;width:106%;max-width:none;height:auto;margin-right:-6%;position:relative;z-index:1;filter:drop-shadow(0 14px 30px rgba(0,0,0,.5))}\n#promo .promo-panel{padding:26px 30px 22px 46px;border-radius:0 56px 56px 0;max-height:90vh;overflow:auto;background:linear-gradient(170deg,#d62828 0%,#a4161a 55%,#7d0e12 100%);box-shadow:0 20px 60px rgba(0,0,0,.45)}\n#promo .dlg h3{font-size:1.9rem}\n#promo label{margin-bottom:10px}\n#promo .x{top:12px;right:18px}\n@media(max-width:760px){\n #promo{max-height:92vh;overflow:auto}\n #promo .promo-grid{grid-template-columns:1fr}\n #promo .promo-img{width:78%;max-width:340px;margin:0 auto -34px;filter:drop-shadow(0 10px 22px rgba(0,0,0,.5))}\n #promo .promo-panel{padding:48px 20px 20px;border-radius:28px;max-height:none;overflow:visible}\n #promo .x{top:8px;right:10px;z-index:3}\n}\n@media(min-width:761px){\n #promo .promo-panel{padding-top:20px;padding-bottom:16px}\n #promo .dlg h3{font-size:1.7rem;margin-bottom:4px}\n #promo .dlg .lead{margin:0 0 8px;font-size:.92rem}\n #promo label{margin-bottom:4px;font-size:.88rem}\n #promo input:not([type=checkbox]){padding-top:8px;padding-bottom:8px}\n #promo label.dep{margin:6px 0;padding:8px 12px;font-size:.82rem}\n #promo .btn{margin-top:10px}\n #promo .promo-foot{margin-top:10px;padding-top:8px;font-size:.82rem}\n}";document.head.appendChild(s);
 document.body.insertAdjacentHTML('beforeend',"<dialog id=\"promo\" aria-label=\"Special discount\"><button class=\"x\" aria-label=\"Close\">\u00d7</button>\n<div class=\"promo-grid\"><img class=\"promo-img\" src=\"images/brand/promo-special.webp?v=20\" alt=\"Cover King special offer\" width=\"860\" height=\"857\">\n<div class=\"dlg promo-panel\">\n<h3>Save 20% Today!</h3>\n<p class=\"lead\">Request <b>and</b> pay your deposit on the <b>same day</b> and get 20% off, whatever you order. Use this form to claim it.</p>\n<form id=\"pf\">\n<label>Your name<input name=\"n\" required></label>\n<label>Phone number<input name=\"p\" type=\"tel\" required></label>\n<label>Vehicle make, model and year<input name=\"v\" placeholder=\"e.g. Toyota Hilux 2019 double cab\"></label>\n<label>What do you need?<textarea name=\"m\" rows=\"2\"></textarea></label>\n<label class=\"dep\"><input type=\"checkbox\" name=\"same\" required><span>I will request <b>and</b> pay my deposit <b>today</b>.</span></label>\n<label class=\"dep\"><input type=\"checkbox\" name=\"dep\" required><span>I understand that <b>no work starts without a deposit of at least 50%</b> (<b>60% for outdoor blinds</b>).</span></label>\n<button class=\"btn\" type=\"submit\">Claim My 20% Discount</button>\n</form>\n<p class=\"promo-foot\">\u2605 SPECIAL DISCOUNT \u2605<br>20% off any order when you request and pay your deposit on the same day.</p>\n</div></div></dialog>");
})();
(function(){
 var pd=document.getElementById('promo'),pf=document.getElementById('pf'),other=document.getElementById('other');
 if(!pd||!pf||!other||!pd.showModal)return;
 var shown=false;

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
  if(home?home.hidden:location.hash.length>1&&location.hash!=='#top')return;
  if(other.getBoundingClientRect().bottom<=window.innerHeight*0.8){
   if(document.querySelector('dialog[open]'))return;
   shown=true;window.removeEventListener('scroll',check);pd.showModal();confetti();
  }
 }
 window.addEventListener('scroll',check,{passive:true});
 pd.addEventListener('click',function(e){if(e.target.closest('.x')||e.target===pd)pd.close()});
 pf.addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;
  var msg='SPECIAL DISCOUNT: 20% OFF (same-day request and deposit)\nHi Cover King, I would like to claim the 20% discount.\nName: '+f.n.value+'\nPhone: '+f.p.value+'\nVehicle: '+f.v.value+'\nNeed: '+f.m.value;
  var m=document.getElementById('pm');
  if(!m){m=document.createElement('div');m.id='pm';m.className='msg';m.setAttribute('role','status');f.appendChild(m)}
  function say(t){m.textContent=t;m.hidden=!t}
  say('');
  Enquiry.both(f,{subject:'20% discount claim from the Cover King website',name:f.n.value.trim(),phone:f.p.value.trim(),vehicle:f.v.value.trim(),details:'20% SAME-DAY DISCOUNT\n'+f.m.value.trim()},[],say,msg).then(function(how){m.innerHTML=Enquiry.note(how);m.hidden=false}).catch(function(){});
 });
})();

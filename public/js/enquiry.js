/* ===== Quote pop-up + photo upload (used by the Get A Quote buttons and the Contact page form) ===== */
var Enquiry=(function(){
 var MAXF=8,MAXMB=10;
 var PHOTO_HTML='<div class="pb"><label>Photos (optional)<span class="drop"><b>+ Add photos</b><small>Up to '+MAXF+' images, '+MAXMB+'MB each</small><input type="file" accept="image/*" multiple></span></label><div class="thumbs"></div><div class="msg err" role="alert" hidden></div></div>';
 function photoBox(root){
  var fi=root.querySelector('input[type=file]'),th=root.querySelector('.thumbs'),er=root.querySelector('.msg.err'),picks=[];
  function err(t){er.textContent=t||'';er.hidden=!t}
  function draw(){
   th.innerHTML='';
   picks.forEach(function(f,i){
    var d=document.createElement('div'),im=document.createElement('img'),b=document.createElement('button');
    im.alt=f.name;im.src=URL.createObjectURL(f);im.onload=function(){URL.revokeObjectURL(im.src)};
    b.type='button';b.textContent='×';b.setAttribute('aria-label','Remove '+f.name);
    b.onclick=function(){picks.splice(i,1);draw()};
    d.appendChild(im);d.appendChild(b);th.appendChild(d);
   });
  }
  fi.onchange=function(){
   err('');
   Array.prototype.forEach.call(fi.files,function(f){
    if(picks.length>=MAXF)return err('You can add up to '+MAXF+' photos.');
    if(!/^image\//.test(f.type))return err(f.name+' is not an image.');
    if(f.size>MAXMB*1048576)return err(f.name+' is larger than '+MAXMB+'MB.');
    picks.push(f);
   });
   fi.value='';draw();
  };
  return {files:function(){return picks},err:err,clear:function(){picks=[];draw();err('')}};
 }
 /* Every form: opens WhatsApp AND emails the enquiry (once /api/enquiry is set up) */
 var lastWa='';
 function both(form,data,files,err,text){
  var ready=QUOTE_ENDPOINT&&form.cap!=null;
  if(ready&&!grecaptcha.getResponse(form.cap)){err('Please tick "I\'m not a robot".');return Promise.reject(new Error('captcha'))}
  if(files.length)text+='\nPhotos: '+files.length+' (I can send them in this chat)';
  lastWa='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(text);
  window.open(lastWa,'_blank','noopener'); /* must run during the click or the browser blocks it */
  if(!ready)return Promise.resolve('wa');
  var fd=new FormData();
  Object.keys(data).forEach(function(k){fd.append(k,data[k])});
  return Captcha.post(form,fd,files,err).then(function(){return 'both'},function(){return 'wa'});
 }
 function note(how){
  return (how==='both'?'Your request has been emailed to us. ':'')+'Please press send in WhatsApp too. Attach any photos there. <a href="'+lastWa+'" target="_blank" rel="noopener">Open WhatsApp again</a>';
 }
 function send(f,pb,intro,subject){
  var d={subject:subject,name:f.n.value.trim(),phone:f.p.value.trim(),email:f.e.value.trim(),vehicle:f.v.value.trim(),details:f.m.value.trim()};
  var m=intro+'\nName: '+d.name+'\nPhone: '+d.phone+(d.email?'\nEmail: '+d.email:'')+(d.vehicle?'\nVehicle: '+d.vehicle:'')+'\nMessage: '+d.details;
  return both(f,d,pb.files(),pb.err,m);
 }
 function popup(){
  view.innerHTML='<h3>Get A Quote</h3><p class="lead">Fill in your details, add photos if you have them, and we’ll get back to you with a quote.</p><form id="gq"><label>Your name<input name="n" required autocomplete="name"></label><label>Phone / WhatsApp number<input name="p" type="tel" required autocomplete="tel"></label><label>Email address (optional)<input name="e" type="email" autocomplete="email"></label><label>Vehicle make, model and year (if relevant)<input name="v" placeholder="e.g. Toyota Hilux 2019 double cab"></label><label>What do you need?<textarea name="m" rows="3" required placeholder="Tell us the product, sizes, colours and anything else we should know"></textarea></label>'+PHOTO_HTML+'<label class="dep"><input type="checkbox" name="dep" required><span>I understand that <b>no work starts without a deposit of '+DEP_ALL+'</b>.</span></label><button class="btn" type="submit">Send Quote Request</button></form>';
  var f=document.getElementById('gq'),pb=photoBox(f),btn=f.querySelector('button.btn');
  f.onsubmit=function(e){
   e.preventDefault();btn.disabled=true;var t=btn.textContent;btn.textContent='Sending…';
   send(f,pb,'Hi Cover King, I would like a quote.','Quote request from the Cover King website').then(function(how){
    view.innerHTML='<h3>Almost done!</h3><p class="lead">'+note(how)+'</p><button class="btn" id="dn" type="button">Close</button>';
    document.getElementById('dn').onclick=function(){dlg.close()};
   }).catch(function(){btn.disabled=false;btn.textContent=t;pb.err('Something went wrong sending your request. Please try again or contact us directly.')});
  };
  if(!dlg.open)dlg.showModal();
 }
 return {photoBox:photoBox,send:send,popup:popup,both:both,note:note,photoHtml:PHOTO_HTML};
})();

/* ===== reCAPTCHA + email. WhatsApp only until /api/enquiry reports it is fully set up ===== */
var Captcha=(function(){
 var key='',loaded;
 function load(){
  return loaded||(loaded=new Promise(function(ok,no){
   window.onCaptchaLoad=ok;
   var s=document.createElement('script');
   s.src='https://www.google.com/recaptcha/api.js?onload=onCaptchaLoad&render=explicit';
   s.onerror=no;document.head.appendChild(s);
  }));
 }
 function add(form){
  if(!key||!form||form.cap!==undefined)return;
  var box=document.createElement('div');box.style.marginTop='14px';
  form.insertBefore(box,form.querySelector('button[type=submit]'));
  form.cap=null;
  load().then(function(){form.cap=grecaptcha.render(box,{sitekey:key,size:window.innerWidth<380?'compact':'normal'})});
 }
 /* make photos small: Vercel rejects uploads over about 4.5MB */
 function shrink(file){
  return createImageBitmap(file).then(function(img){
   var k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');
   c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
   var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
   return new Promise(function(ok){c.toBlob(function(b){ok(new File([b],file.name.replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}))},'image/jpeg',.75)});
  }).catch(function(){return file});
 }
 function post(form,fd,files,err){
  var token=form.cap!=null?grecaptcha.getResponse(form.cap):'';
  if(!token){err('Please tick "I\'m not a robot".');return Promise.reject(new Error('captcha'))}
  err('');
  return Promise.all(files.map(shrink)).then(function(small){
   if(small.reduce(function(t,p){return t+p.size},0)>4*1048576){err('These photos are too large together. Please remove some.');throw new Error('size')}
   fd.append('g-recaptcha-response',token);
   small.forEach(function(p){fd.append('photos',p,p.name)});
   return fetch(QUOTE_ENDPOINT,{method:'POST',body:fd});
  }).then(function(r){if(!r.ok)throw new Error('bad')})
   .finally(function(){grecaptcha.reset(form.cap)});
 }
 /* "Tick to enter" screen, once per visit. Live domain only, so it cannot lock you out elsewhere */
 function gate(){
  if(!/^(www\.)?coverking\.co\.za$/.test(location.hostname))return;
  try{if(sessionStorage.getItem('ck-passed'))return}catch(e){}
  load().then(function(){
   var g=document.createElement('div'),root=document.documentElement;
   g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label','Visitor check');
   g.style.cssText='position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.9)';
   g.innerHTML='<div style="background:#fff;color:#111;padding:24px 16px;border-radius:16px;text-align:center"><p style="margin:0 0 16px;font-weight:700">Please tick the box to enter</p><div></div></div>';
   document.body.appendChild(g);
   var rest=Array.prototype.filter.call(document.body.children,function(el){return el!==g&&el.tagName!=='SCRIPT'&&el.querySelector('iframe[src*="recaptcha"]')===null&&!el.inert});
   rest.forEach(function(el){el.inert=true});root.style.overflow='hidden';
   grecaptcha.render(g.firstChild.lastChild,{sitekey:key,size:window.innerWidth<380?'compact':'normal',callback:function(){
    try{sessionStorage.setItem('ck-passed','1')}catch(e){}
    g.remove();root.style.overflow='';rest.forEach(function(el){el.inert=false});
   }});
  });
 }
 function start(cfg){
  key=cfg.siteKey;QUOTE_ENDPOINT='/api/enquiry';
  gate();
  /* Google's picture challenge hides behind a modal dialog, so open the pop-up non-modally */
  var d=document.getElementById('svc'),css=document.createElement('style');
  css.textContent='#svc[open]{position:fixed;inset:0;margin:auto;height:fit-content;z-index:1000;box-shadow:0 0 0 100vmax rgba(0,0,0,.65)}';
  document.head.appendChild(css);
  d.showModal=function(){d.show()};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.open)d.close()});
  var p=document.getElementById('promo');
  function addPromo(){
   p=document.getElementById('promo');if(!p)return;
   css.textContent+='#promo[open]{position:fixed;inset:0;margin:auto;height:fit-content;z-index:1001;box-shadow:0 0 0 100vmax rgba(0,0,0,.65)}';
   p.showModal=function(){p.show()};
   add(p.querySelector('#pf'));
  }
  if(p)addPromo();else document.addEventListener('DOMContentLoaded',addPromo);
  var cf=document.getElementById('ct-form');
  cf.querySelector('button.btn').textContent='Send Message';
  add(cf);
  new MutationObserver(function(){add(d.querySelector('#gq'));add(d.querySelector('#qf'));add(d.querySelector('#sf'))}).observe(d,{childList:true,subtree:true});
 }
 fetch('/api/enquiry').then(function(r){return r.json()}).then(function(c){if(c.ready)start(c)}).catch(function(){});
 return {post:post};
})();

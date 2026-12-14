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
 /* Sends by email endpoint (with photos) when QUOTE_ENDPOINT is set, otherwise opens WhatsApp with the details */
 function send(f,pb,intro,subject){
  var d={n:f.n.value.trim(),p:f.p.value.trim(),e:f.e.value.trim(),v:f.v.value.trim(),m:f.m.value.trim()},files=pb.files();
  if(QUOTE_ENDPOINT){
   var fd=new FormData();
   fd.append('subject',subject);fd.append('name',d.n);fd.append('phone',d.p);fd.append('email',d.e);fd.append('vehicle',d.v);fd.append('details',d.m);
   files.forEach(function(p){fd.append('photos',p,p.name)});
   return fetch(QUOTE_ENDPOINT,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){if(!r.ok)throw new Error('bad');return 'email'});
  }
  var m=intro+'\nName: '+d.n+'\nPhone: '+d.p+(d.e?'\nEmail: '+d.e:'')+(d.v?'\nVehicle: '+d.v:'')+'\nMessage: '+d.m+(files.length?'\nPhotos: I will send '+files.length+' photo'+(files.length>1?'s':'')+' in this chat.':'');
  window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(m),'_blank','noopener');
  return Promise.resolve('wa');
 }
 var WA_NOTE='WhatsApp is opening with your details. If you added photos, please attach them in the chat.';
 function popup(){
  view.innerHTML='<h3>Get A Quote</h3><p class="lead">Fill in your details, add photos if you have them, and we’ll get back to you with a quote.</p><form id="gq"><label>Your name<input name="n" required autocomplete="name"></label><label>Phone / WhatsApp number<input name="p" type="tel" required autocomplete="tel"></label><label>Email address (optional)<input name="e" type="email" autocomplete="email"></label><label>Vehicle make, model and year (if relevant)<input name="v" placeholder="e.g. Toyota Hilux 2019 double cab"></label><label>What do you need?<textarea name="m" rows="3" required placeholder="Tell us the product, sizes, colours and anything else we should know"></textarea></label>'+PHOTO_HTML+'<label class="dep"><input type="checkbox" name="dep" required><span>I understand that <b>no work starts without a deposit of at least 40%</b>.</span></label><button class="btn" type="submit">'+(QUOTE_ENDPOINT?'Send Quote Request':'Send via WhatsApp')+'</button></form>';
  var f=document.getElementById('gq'),pb=photoBox(f),btn=f.querySelector('button.btn');
  f.onsubmit=function(e){
   e.preventDefault();btn.disabled=true;var t=btn.textContent;btn.textContent='Sending…';
   send(f,pb,'Hi Cover King, I would like a quote.','Quote request from the Cover King website').then(function(how){
    view.innerHTML='<h3>'+(how==='wa'?'Almost done!':'Thank you!')+'</h3><p class="lead">'+(how==='wa'?WA_NOTE:'We’ve received your request and will get back to you with a quote soon.')+'</p><button class="btn" id="dn" type="button">Close</button>';
    document.getElementById('dn').onclick=function(){dlg.close()};
   }).catch(function(){btn.disabled=false;btn.textContent=t;pb.err('Something went wrong sending your request. Please try again or contact us directly.')});
  };
  if(!dlg.open)dlg.showModal();
 }
 return {photoBox:photoBox,send:send,popup:popup,waNote:WA_NOTE,photoHtml:PHOTO_HTML};
})();

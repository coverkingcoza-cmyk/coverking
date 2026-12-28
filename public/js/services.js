/* Add photos per service: images:['images/gallery/seat1.jpg','images/gallery/seat2.jpg'] */
var S={
'seat-covers':{i:'<img class="si" src="images/real/t-seat-covers.webp" alt="">',t:'Seat Covers',d:'Custom fitted to your exact vehicle, in premium canvas.',f:['Made for all makes and models','Oil, dust and water resistant','Machine washable','Variety of colours'],images:['images/gallery/slide-03.jpg']},
'rooflining':{i:'<img class="si" src="images/real/t-rooflining.webp" alt="">',t:'Rooflining Repairs',d:'Sagging roof lining stripped and re-covered.',f:['Old lining stripped out','New lining fitted','Fixes sagging roofs'],images:['images/real/roofline-before.webp','images/real/roofline-stripped.webp','images/real/roofline-after.webp']},
'dash-covers':{i:'<img class="si" src="images/real/t-dash-covers.webp" alt="">',t:'Dash Covers',d:'Protect your dashboard from sun damage and cracking.',f:['Custom fit','Sun and UV protection','Easy to clean'],images:[]},
'transmission-covers':{i:'<img class="si" src="images/real/t-transmission-covers.webp" alt="">',t:'Transmission Covers',d:'Neat, durable and easy to clean.',f:['Fitted to your vehicle','Hard wearing canvas','Colours to match'],images:[]},
'centre-consoles':{i:'🛋️',t:'Centre Consoles',d:'Made to match your interior.',f:['Custom made','Added comfort and storage','Variety of colours'],images:[]},
'cushions':{i:'<img class="si" src="images/real/t-cushions.webp" alt="">',t:'Cushions',d:'Extra comfort for long trips.',f:['Durable canvas','Washable','Made to size'],images:[]},
'spare-wheel-covers':{i:'🛞',t:'Spare Wheel Covers',d:'Keep your spare wheel clean and protected.',f:['Waterproof','Dust resistant','Fits all wheel sizes'],images:[]},
'outdoor-blinds':{i:'<img class="si" src="images/real/t-outdoor-blinds.webp" alt="">',t:'Outdoor Blinds',d:'Shade and weather protection for your outdoor spaces.',f:['Made to measure','Waterproof canvas','Long lasting'],images:['images/gallery/slide-04.jpg','images/gallery/slide-07.jpg']},
'cooler-boxes':{i:'<img class="si" src="images/real/t-cooler-boxes.webp" alt="">',t:'Custom Cooler Boxes',d:'Custom cooler boxes built for the road and the bush.',f:['Made to your size','Tough canvas finish','Colour options'],images:['images/gallery/slide-06.jpg']},
'bike-bags':{i:'<img class="si" src="images/real/t-bike-bags.webp" alt="">',t:'Motorbike Bags',d:'Rugged bags for motorbike adventures.',f:['Waterproof','Dust resistant','Made for your bike'],images:[]},
'campaign-bags':{i:'<img class="si" src="images/real/t-campaign-bags.webp" alt="">',t:'Campaign Bags',d:'Branded and custom canvas bags for businesses and events.',f:['Custom sizes','Branding available','Bulk orders'],images:[]},
'cattle-rail-cushions':{i:'<img class="si" src="images/real/t-cattle-rail-cushions.webp" alt="">',t:'Cattle Rail Cushions',d:'Comfortable, hard wearing cushions for cattle rails.',f:['Weather resistant','Custom made','Easy to fit'],images:[]},
'canvas-canopies':{i:'<img class="si" src="images/real/t-canvas-canopies.webp" alt="">',t:'Canvas Canopies',d:'Custom canvas canopies built for South African conditions.',f:['Made to measure','Waterproof','Heavy duty'],images:['images/gallery/slide-01.jpg','images/gallery/slide-02.jpg']}
};
document.getElementById('wa').href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Hi Cover King, I would like some information.');
var dlg=document.getElementById('svc'),view=document.getElementById('view'),cur;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function detail(id){
 cur=id;var s=S[id],g='';
 if(s.images.length){s.images.forEach(function(u){g+='<img src="'+esc(u)+'" alt="'+esc(s.t)+'" loading="lazy">'})}
 else{for(var k=0;k<3;k++)g+='<div class="ph"><b>'+s.i+'</b>Photo coming soon</div>'}
 view.innerHTML='<h3>'+s.i+' '+esc(s.t)+'</h3><p class="lead">'+esc(s.d)+'</p><div class="gal">'+g+'</div><ul class="tick">'+s.f.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><p class="dep">⚠️ <span><b>Please note:</b> no work starts without a deposit of '+DEP_ALL+'.</span></p><button class="btn" id="rq">Request a Quotation</button>';
 document.getElementById('rq').onclick=function(){quote()};
}
function quote(mode){
 var s=S[cur],rq=mode==='request',verb=rq?'Request':'Quote';
 view.innerHTML='<button class="back" id="bk">← Back</button><h3>'+verb+': '+esc(s.t)+'</h3><p class="lead">Fill in your details and we’ll get back to you.</p><form id="qf"><label>Your name<input name="n" required></label><label>Phone number<input name="p" type="tel" required></label><label>Vehicle make, model and year<input name="v" placeholder="e.g. Toyota Hilux 2019 double cab"></label><label>Anything else?<textarea name="m" rows="3"></textarea></label><label class="dep"><input type="checkbox" name="dep" required><span>I understand that <b>no work starts without a deposit of '+DEP_ALL+'</b>.</span></label><button class="btn" type="submit">Send '+verb+' via WhatsApp</button></form>';
 document.getElementById('bk').onclick=function(){detail(cur)};
 var qcap=Captcha.mount(document.getElementById('qf'));
 document.getElementById('qf').onsubmit=function(e){
  e.preventDefault();if(!qcap.ok())return;var f=e.target;
  var msg='Hi Cover King, I would like to '+(rq?'request: ':'get a quote for: ')+s.t+'\nName: '+f.n.value+'\nPhone: '+f.p.value+'\nVehicle: '+f.v.value+'\nNotes: '+f.m.value;
  window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),'_blank','noopener');qcap.reset();
 };
}

/* ===== Special request form ===== */
var MAX_FILES=8,MAX_MB=10,picks=[],scap;
function special(){
 picks=[];
 view.innerHTML='<h3>Special Request</h3><p class="lead">Tell us in detail what you’re looking for and add photos if you have them. We’ll come back to you with a quote.</p><p class="dep">⚠️ <span><b>Please note:</b> no work starts without a deposit of '+DEP_ALL+'.</span></p><form id="sf" novalidate><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><label>Your name<input name="name" required autocomplete="name"></label><label>Phone / WhatsApp number<input name="phone" type="tel" required autocomplete="tel"></label><label>Email address<input name="email" type="email" required autocomplete="email"></label><label>What are you looking for?<textarea name="details" rows="5" required placeholder="Tell us about the item, vehicle or product, sizes, colours and anything else we should know"></textarea></label><label>Photos (optional)<span class="drop" id="dz"><b>+ Add photos</b><small>Up to '+MAX_FILES+' images, '+MAX_MB+'MB each</small><input type="file" id="fi" accept="image/*" multiple></span></label><div class="thumbs" id="th"></div><div class="msg err" id="er" hidden></div><label class="dep"><input type="checkbox" name="dep" required><span>I understand that <b>no work starts without a deposit of '+DEP_ALL+'</b>.</span></label><button class="btn" type="submit" id="go">Send Request</button></form>';
 var fi=document.getElementById('fi');
 fi.onchange=function(){
  var er=document.getElementById('er');er.hidden=true;
  Array.prototype.forEach.call(fi.files,function(f){
   if(picks.length>=MAX_FILES){return showErr('You can add up to '+MAX_FILES+' photos.')}
   if(!/^image\//.test(f.type)){return showErr(f.name+' is not an image.')}
   if(f.size>MAX_MB*1048576){return showErr(f.name+' is larger than '+MAX_MB+'MB.')}
   picks.push(f);
  });
  fi.value='';drawThumbs();
 };
 scap=Captcha.mount(document.getElementById('sf'));
 document.getElementById('sf').onsubmit=sendSpecial;
}
function showErr(t){var e=document.getElementById('er');e.textContent=t;e.hidden=false}
function drawThumbs(){
 var th=document.getElementById('th');th.innerHTML='';
 picks.forEach(function(f,i){
  var d=document.createElement('div'),im=document.createElement('img'),b=document.createElement('button');
  im.alt=f.name;im.src=URL.createObjectURL(f);im.onload=function(){URL.revokeObjectURL(im.src)};
  b.type='button';b.textContent='×';b.setAttribute('aria-label','Remove '+f.name);
  b.onclick=function(){picks.splice(i,1);drawThumbs()};
  d.appendChild(im);d.appendChild(b);th.appendChild(d);
 });
}
function sendSpecial(e){
 e.preventDefault();var f=e.target;
 if(f.website.value)return; /* spam trap */
 if(!f.name.value.trim()||!f.phone.value.trim()||!f.email.value.trim()||!f.details.value.trim()){return showErr('Please fill in your name, phone, email and details.')}
 if(!/^\S+@\S+\.\S+$/.test(f.email.value.trim())){return showErr('Please enter a valid email address.')}
 if(!f.dep.checked){return showErr('Please tick the box to confirm the deposit.')}
 if(!QUOTE_ENDPOINT){return showErr('This form is not connected to email yet. Please contact us directly for now.')}
 if(!scap.ok())return;
 var fd=new FormData();
 fd.append('subject','Special request from the Cover King website');
 ['name','phone','email','details'].forEach(function(k){fd.append(k,f[k].value.trim())});
 picks.forEach(function(p){fd.append('photos',p,p.name)});
 var go=document.getElementById('go');go.disabled=true;go.textContent='Sending…';
 fetch(QUOTE_ENDPOINT,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){
  if(!r.ok)throw new Error('bad');
  view.innerHTML='<h3>Thank you!</h3><p class="lead">We’ve received your request and will get back to you with a quote soon.</p><button class="btn" id="dn">Close</button>';
  document.getElementById('dn').onclick=function(){dlg.close()};
 }).catch(function(){scap.reset();go.disabled=false;go.textContent='Send Request';showErr('Something went wrong sending your request. Please try again or contact us directly.')});
}

/* ===== Contact page ===== */
(function(){
 var soon='<span style="opacity:.7">[Coming soon]</span>',c=CONTACT;
 function val(v,href){return v?(href?'<a class="val" href="'+esc(href)+'">'+esc(v)+'</a>':esc(v)):soon}
 var hrs=c.hours.map(function(r){return '<div class="hrs"><span>'+esc(r[0])+'</span><b>'+(r[1]?esc(r[1]):'—')+'</b></div>'}).join('');
 document.getElementById('ct-cards').innerHTML=
  '<div class="ct-card"><div class="ic"><img src="icons/contact-phone.png" alt=""></div><h3>CALL US</h3><p>'+val(c.phone,c.phone&&'tel:'+c.phone.replace(/[^+\d]/g,''))+'</p></div>'+
  '<div class="ct-card"><div class="ic"><img src="icons/contact-chat.png" alt=""></div><h3>WHATSAPP</h3><p><a class="val" href="https://wa.me/'+esc(WHATSAPP)+'" target="_blank" rel="noopener">'+(c.whatsapp?esc(c.whatsapp):'Chat with us')+'</a></p></div>'+
  '<div class="ct-card"><div class="ic"><img src="icons/contact-email.png" alt=""></div><h3>EMAIL</h3><p>'+val(c.email,c.email&&'mailto:'+c.email)+'</p></div>'+
  '<div class="ct-card"><a class="ic" href="'+esc(c.mapLink)+'" target="_blank" rel="noopener" aria-label="Open our location in Google Maps"><img src="icons/contact-pin.png" alt=""></a><h3>VISIT US</h3><p>'+val(c.address)+'</p></div>'+
  '<div class="ct-card"><div class="ic"><img src="icons/contact-hours.png" alt=""></div><h3>OPEN HOURS</h3>'+hrs+'</div>';
 document.getElementById('ct-addr-line').innerHTML=c.address?esc(c.address)+' · <a class="val" style="color:var(--accent);font-weight:700" target="_blank" rel="noopener" href="'+esc(c.mapLink)+'">Get directions</a>':'Our address will be added here soon.';
 if(c.mapEmbed)document.getElementById('ct-map').innerHTML='<iframe src="'+esc(c.mapEmbed)+'" loading="lazy" title="Map" referrerpolicy="no-referrer-when-downgrade"></iframe>';
 document.getElementById('ct-soc').innerHTML=SOCIAL.map(function(s){return s[2]?'<a class="soc" href="'+esc(s[2])+'" target="_blank" rel="noopener"><i aria-hidden="true">'+s[1]+'</i>'+s[0]+'</a>':'<a class="soc soon" href="#contact-us" title="Link coming soon" onclick="return false"><i aria-hidden="true">'+s[1]+'</i>'+s[0]+'</a>'}).join('');
 var cf=document.getElementById('ct-form'),cok=document.getElementById('ct-ok');
 document.getElementById('ct-pb').outerHTML=Enquiry.photoHtml;
 var cpb=Enquiry.photoBox(cf),cgo=cf.querySelector('button.btn');
 if(QUOTE_ENDPOINT)cgo.textContent='Send Message';
 cf.onsubmit=function(e){e.preventDefault();var t=cgo.textContent;cgo.disabled=true;cgo.textContent='Sending…';cok.hidden=true;cok.classList.remove('err');
  Enquiry.send(cf,cpb,'Hi Cover King, I have an enquiry.','Enquiry from the Cover King website').then(function(how){
   cok.textContent=how==='wa'?Enquiry.waNote:'Thank you! We’ve received your message and will get back to you soon.';cok.hidden=false;
   if(how==='email'){cf.reset();cpb.clear()}
  }).catch(function(){cok.classList.add('err');cok.textContent='Something went wrong sending your message. Please try again or contact us directly.';cok.hidden=false})
  .then(function(){cgo.disabled=false;cgo.textContent=t})};
})();

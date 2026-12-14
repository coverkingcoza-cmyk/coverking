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
 document.getElementById('ct-form').onsubmit=function(e){e.preventDefault();var f=e.target;
  var m='Hi Cover King, I have an enquiry.\nName: '+f.n.value+'\nPhone: '+f.p.value+(f.e.value?'\nEmail: '+f.e.value:'')+(f.v.value?'\nVehicle: '+f.v.value:'')+'\nMessage: '+f.m.value;
  window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(m),'_blank','noopener')};
})();

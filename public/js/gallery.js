/* ===== Gallery page ===== */
(function(){
 var g=document.getElementById('gl-grid'),html='';
 if(GALLERY.length){GALLERY.forEach(function(p,i){html+='<figure class="gl-item"><button type="button" data-gl="'+i+'" aria-label="View photo: '+esc(p.t||'')+'"><img src="'+esc(p.s)+'" alt="'+esc(p.t||'Cover King work')+'" loading="lazy"></button>'+(p.t?'<figcaption>'+esc(p.t)+'</figcaption>':'')+'</figure>'})}
 else{for(var k=0;k<9;k++)html+='<figure class="gl-item"><div class="gl-ph"><b>📷</b>Photo coming soon</div></figure>'}
 g.innerHTML=html;
 g.addEventListener('click',function(e){var b=e.target.closest('[data-gl]');if(!b)return;var p=GALLERY[b.getAttribute('data-gl')];
  view.innerHTML='<img class="gl-full" src="'+esc(p.s)+'" alt="'+esc(p.t||'Cover King work')+'">'+(p.t?'<p class="lead" style="margin:12px 0 0">'+esc(p.t)+'</p>':'');if(!dlg.open)dlg.showModal()});
})();

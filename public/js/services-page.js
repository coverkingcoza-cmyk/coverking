/* ===== Services page: cards + filter ===== */
(function(){
 var CAT=[['all','All'],['vehicle','Vehicle'],['outdoor','Outdoor'],['bags','Bags']],
  MAP={'seat-covers':'vehicle','rooflining':'vehicle','dash-covers':'vehicle','transmission-covers':'vehicle','centre-consoles':'vehicle','cushions':'vehicle','spare-wheel-covers':'vehicle','outdoor-blinds':'outdoor','cooler-boxes':'outdoor','canvas-canopies':'outdoor','cattle-rail-cushions':'outdoor','bike-bags':'bags','campaign-bags':'bags'},
  grid=document.getElementById('sv-grid'),chips=document.getElementById('sv-chips'),html='',ids=Object.keys(MAP).filter(function(id){return S[id]});
 ids.forEach(function(id){var s=S[id];
  html+='<article class="sv" data-cat="'+MAP[id]+'"><button type="button" class="sv-hd" data-service="'+id+'" aria-label="'+esc(s.t)+' details"><div class="ic">'+s.i+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p></button><div class="sv-act"><button type="button" class="btn ghost" data-view="'+id+'">View Images</button><button type="button" class="btn" data-quote="'+id+'">Quote</button></div></article>'});
 grid.innerHTML=html;
 chips.innerHTML=CAT.map(function(c,i){var n=c[0]==='all'?ids.length:ids.filter(function(k){return MAP[k]===c[0]}).length;
  return '<button type="button" class="chip'+(i?'':' on')+'" data-f="'+c[0]+'" aria-pressed="'+(i?'false':'true')+'">'+c[1]+' <i>'+n+'</i></button>'}).join('');
 chips.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;var f=b.getAttribute('data-f');
  Array.prototype.forEach.call(chips.children,function(c){var on=c===b;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
  Array.prototype.forEach.call(grid.children,function(a){a.hidden=f!=='all'&&a.getAttribute('data-cat')!==f})});
})();

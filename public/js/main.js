function openForm(id,mode){if(!S[id])return;cur=id;quote(mode);if(!dlg.open)dlg.showModal();}
function openImages(id){if(!S[id])return;cur=id;var s=S[id];
 view.innerHTML='<h3>'+s.i+' '+esc(s.t)+'</h3>'+(s.images.length?'<div class="gal">'+s.images.map(function(u){return '<img src="'+esc(u)+'" alt="'+esc(s.t)+'">'}).join('')+'</div>':'<p class="lead">Photos coming soon.</p>')+'<p class="dep">⚠️ <span><b>Please note:</b> no work starts without a deposit of at least '+depPct(id)+'%.</span></p><button type="button" class="btn" data-quote="'+id+'">Get A Quote</button>';
 if(!dlg.open)dlg.showModal();}
function openSvc(id){if(!S[id])return;detail(id);if(!dlg.open)dlg.showModal();}
document.addEventListener('click',function(e){
 if(e.target.closest('[data-enquiry]')){e.preventDefault();Enquiry.popup();return}
 var rb=e.target.closest('[data-req],[data-quote]');
 if(rb){e.preventDefault();openForm(rb.getAttribute('data-req')||rb.getAttribute('data-quote'),rb.hasAttribute('data-req')?'request':'quote');return}
 if(e.target.closest('[data-special]')){e.preventDefault();special();if(!dlg.open)dlg.showModal();return}
 var vb=e.target.closest('[data-view]');
 if(vb){e.preventDefault();openImages(vb.getAttribute('data-view'));return}
 var el=e.target.closest('[data-service]');
 if(el){e.preventDefault();openSvc(el.getAttribute('data-service'));return}
 if(e.target.closest('.x')||e.target===dlg)dlg.close();
});
document.addEventListener('keydown',function(e){
 if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.card[data-service],.tag[data-service]')){e.preventDefault();openSvc(e.target.getAttribute('data-service'))}
});

/* Phone menu (burger) */
(function(){
 var b=document.getElementById('burger'),n=document.getElementById('nav');if(!b||!n)return;
 function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu')}
 b.addEventListener('click',function(){set(!n.classList.contains('open'))});
 n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
 document.addEventListener('click',function(e){if(n.classList.contains('open')&&!e.target.closest('header'))set(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
 window.addEventListener('hashchange',function(){set(false)});
 window.matchMedia('(min-width:701px)').addEventListener('change',function(e){if(e.matches)set(false)});
})();

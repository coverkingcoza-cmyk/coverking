function openForm(id,mode){if(!S[id])return;cur=id;quote(mode);if(!dlg.open)dlg.showModal();}
function openSvc(id){if(!S[id])return;detail(id);if(!dlg.open)dlg.showModal();}
document.addEventListener('click',function(e){
 var rb=e.target.closest('[data-req],[data-quote]');
 if(rb){e.preventDefault();openForm(rb.getAttribute('data-req')||rb.getAttribute('data-quote'),rb.hasAttribute('data-req')?'request':'quote');return}
 if(e.target.closest('[data-special]')){e.preventDefault();special();if(!dlg.open)dlg.showModal();return}
 var el=e.target.closest('[data-service]');
 if(el){e.preventDefault();openSvc(el.getAttribute('data-service'));return}
 if(e.target.closest('.x')||e.target===dlg)dlg.close();
});
document.addEventListener('keydown',function(e){
 if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.card[data-service],.tag[data-service]')){e.preventDefault();openSvc(e.target.getAttribute('data-service'))}
});

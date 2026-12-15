/* Special R300 pop-up: appears once, when the visitor scrolls down from the hero */
(function(){
 var pd=document.getElementById('promo'),pf=document.getElementById('pf'),hero=document.getElementById('top');
 if(!pd||!pf||!hero||!pd.showModal)return;
 var KEY='ck_promo_seen';
 function seen(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
 function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
 var shown=seen();
 function check(){
  if(shown)return;
  var home=document.getElementById('home');
  if(!home||home.hidden)return;
  if(window.scrollY>hero.offsetHeight*0.3){
   if(document.querySelector('dialog[open]'))return;
   shown=true;mark();window.removeEventListener('scroll',check);pd.showModal();
  }
 }
 if(!shown)window.addEventListener('scroll',check,{passive:true});
 pd.addEventListener('click',function(e){if(e.target.closest('.x')||e.target===pd)pd.close()});
 pf.addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;
  var msg='SPECIAL DISCOUNT: R300 OFF (same-day request and deposit)\nHi Cover King, I would like to claim the R300 discount.\nName: '+f.n.value+'\nPhone: '+f.p.value+'\nVehicle: '+f.v.value+'\nNeed: '+f.m.value;
  window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),'_blank','noopener');
 });
})();

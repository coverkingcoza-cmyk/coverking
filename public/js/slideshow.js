/* ===== About page slideshow ===== */
(function(){
 var show=document.getElementById('show'),stage=document.getElementById('stage'),slides=document.getElementById('slides'),ths=document.getElementById('ths'),
  prog=document.getElementById('prog'),cap=document.getElementById('cap'),cTag=document.getElementById('cTag'),cH=document.getElementById('cH'),cP=document.getElementById('cP'),cnt=document.getElementById('cnt'),
  pp=document.getElementById('pp'),sl=[],tb=[],cur=0,N=PICS.length;
 function pad(n){return n<10?'0'+n:''+n}
 PICS.forEach(function(p,i){
  var d=document.createElement('div');d.className='sl';d.setAttribute('aria-hidden','true');
  var bg=new Image();bg.className='bg';bg.alt='';bg.src=p.t;
  var fg=new Image();fg.className='fg';fg.alt=p.h;fg.src=p.s;
  d.appendChild(bg);d.appendChild(fg);slides.appendChild(d);sl.push(d);
  var b=document.createElement('button');b.type='button';b.className='th';b.setAttribute('aria-label','Show photo '+(i+1)+': '+p.h);
  var im=new Image();im.alt='';im.src=p.t;b.appendChild(im);b.onclick=function(){go(i,i>cur?1:-1)};ths.appendChild(b);tb.push(b);
 });
 var tm=[];
 function go(n,dir,first){
  n=(n+N)%N;dir=dir||1;
  if(!first){
   var o=sl[cur];o.classList.remove('on');o.classList.add(dir>0?'to-l':'to-r');o.setAttribute('aria-hidden','true');
   tb[cur].classList.remove('on');tb[cur].removeAttribute('aria-current');
   (function(o){clearTimeout(tm[sl.indexOf(o)]);tm[sl.indexOf(o)]=setTimeout(function(){o.classList.remove('to-l','to-r')},1250)})(o);
  }
  cur=n;var p=PICS[n],inc=sl[n];
  clearTimeout(tm[n]);inc.classList.remove('to-l','to-r');
  if(!first){if(dir<0)inc.classList.add('from-l');void inc.offsetWidth;inc.classList.remove('from-l')}
  inc.classList.add('on');inc.removeAttribute('aria-hidden');tb[n].classList.add('on');tb[n].setAttribute('aria-current','true');
  cap.classList.remove('in');void cap.offsetWidth;
  cTag.textContent=p.tag;cH.textContent=p.h;cP.textContent=p.d;cnt.textContent=pad(n+1)+' / '+pad(N);
  cap.classList.add('in');
  prog.style.animation='none';void prog.offsetWidth;prog.style.animation='';
  var t=tb[n];ths.scrollTo({left:t.offsetLeft-(ths.clientWidth-t.clientWidth)/2,behavior:first?'auto':'smooth'});
 }
 prog.addEventListener('animationend',function(){go(cur+1,1)});
 document.getElementById('nx').onclick=function(){go(cur+1,1)};
 document.getElementById('pv').onclick=function(){go(cur-1,-1)};
 pp.onclick=function(){var on=show.classList.toggle('paused');pp.setAttribute('aria-pressed',on);pp.setAttribute('aria-label',on?'Play slideshow':'Pause slideshow');
  document.getElementById('ppi').innerHTML=on?'<path d="M3 1.2v11.6a.8.8 0 0 0 1.2.7l9-5.8a.8.8 0 0 0 0-1.4l-9-5.8A.8.8 0 0 0 3 1.2z"/>':'<rect x="2" y="1" width="3.5" height="12" rx="1"/><rect x="8.5" y="1" width="3.5" height="12" rx="1"/>'};
 stage.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1,1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1,-1)}});
 var sx=null;
 stage.addEventListener('pointerdown',function(e){if(e.target.closest('button'))return;sx=e.clientX});
 stage.addEventListener('pointerup',function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1),dx<0?1:-1)});
 stage.addEventListener('pointercancel',function(){sx=null});
 go(0,1,true);
})();

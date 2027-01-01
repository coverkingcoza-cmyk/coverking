    (function () {
      var list = document.getElementById('ck-list');
      var pause = document.getElementById('ck-pause');
      var paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var held = false;
      function move(dir) {
        var card = list.querySelector('.ck-review');
        var step = card.offsetWidth + 20;
        var max = list.scrollWidth - list.clientWidth;
        var to = list.scrollLeft + dir * step;
        if (dir > 0 && list.scrollLeft >= max - 5) to = 0;
        if (dir < 0 && list.scrollLeft <= 5) to = max;
        list.scrollTo({ left: to, behavior: 'smooth' });
      }
      function label() {
        pause.textContent = paused ? 'Play' : 'Pause';
        pause.setAttribute('aria-pressed', paused);
      }
      document.getElementById('ck-prev').onclick = function () { move(-1); };
      document.getElementById('ck-next').onclick = function () { move(1); };
      pause.onclick = function () { paused = !paused; label(); };
      list.addEventListener('mouseenter', function () { held = true; });
      list.addEventListener('mouseleave', function () { held = false; });
      list.addEventListener('touchstart', function () { held = true; }, { passive: true });
      list.addEventListener('touchend', function () { setTimeout(function () { held = false; }, 4000); });
      list.addEventListener('focus', function () { held = true; });
      list.addEventListener('blur', function () { held = false; });
      label();
      setInterval(function () {
        if (!paused && !held && !document.hidden && list.offsetWidth) move(1);
      }, 5000);
    })();
    

/* Hide a courier logo if its picture is missing */
Array.prototype.forEach.call(document.querySelectorAll('.lg img'),function(i){
 if(i.complete&&!i.naturalWidth)i.remove();else i.addEventListener('error',function(){i.remove()});
});

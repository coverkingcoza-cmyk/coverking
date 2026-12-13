var t=document.getElementById('track');
t.innerHTML+=t.innerHTML.replace(/<a /g,'<a aria-hidden="true" tabindex="-1" ');

(function(){var s=document.getElementById('other');if(!s)return;
if(!('IntersectionObserver' in window)){s.classList.add('live');return}
new IntersectionObserver(function(e){s.classList.toggle('live',e[e.length-1].isIntersecting)}).observe(s)})();

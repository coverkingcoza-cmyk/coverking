/* ===== Cookie notice + Privacy Policy ===== */
(function(){
 var KEY='ck-cookies',MAIL='bow@coverking.co.za';
 var css=document.createElement('style');
 css.textContent=
  '#ck-bar{position:fixed;left:0;right:0;bottom:0;z-index:1500;background:var(--bg);color:var(--text);border-top:4px solid var(--accent);box-shadow:0 -6px 24px rgba(0,0,0,.2);padding:16px 24px calc(16px + env(safe-area-inset-bottom,0px));display:flex;gap:24px;align-items:center;justify-content:space-between}'+
  '#ck-bar h2{margin:0 0 4px;font-size:1.05rem;text-align:left}#ck-bar p{margin:0;font-size:.9rem;color:var(--mute)}'+
  '#ck-bar button.link{background:none;border:0;padding:0;font:inherit;color:var(--accent);text-decoration:underline;cursor:pointer}'+
  '.ck-btns{display:flex;gap:10px;flex:none}#ck-no,#ck-ok{min-width:140px;padding:12px 28px;border:2px solid var(--accent);border-radius:999px;font:inherit;font-weight:700;cursor:pointer}#ck-no{background:none;color:var(--text)}#ck-ok{background:var(--gold-grad);color:var(--accent-t)}'+
  '#ck-policy{width:min(640px,92vw);max-height:85vh;overflow:auto;border:3px solid var(--accent);border-radius:20px;padding:24px;background:var(--bg);color:var(--text)}'+
  '#ck-policy::backdrop{background:rgba(0,0,0,.65)}#ck-policy h2{margin-top:0}#ck-policy h3{color:var(--accent);margin:18px 0 4px}#ck-policy a{color:var(--accent)}'+
  '@media(max-width:700px){#ck-bar{flex-direction:column;align-items:stretch;gap:12px;padding-left:16px;padding-right:16px}.ck-btns button{flex:1;min-width:0!important}}';
 document.head.appendChild(css);

 var pol=document.createElement('dialog');pol.id='ck-policy';pol.setAttribute('aria-label','Privacy Policy');
 pol.innerHTML='<h2>Privacy &amp; Cookie Policy</h2>'+
  '<h3>What you send us</h3><p>When you ask for a quote or contact us, we receive the details you give: name, phone number, email, vehicle, message and photos. We use them to reply to you and do your job.</p>'+
  '<h3>Cookies and browser storage</h3><p>Your browser remembers whether you accepted or declined cookies, whether you muted the sound, and that you passed the “I’m not a robot” check during your visit.</p>'+
  '<h3>Other companies</h3><p>Some parts of this site are provided by others, who may set their own cookies or receive details such as your IP address: Google (reCAPTCHA and maps) and Common Ninja (website widget). Vercel hosts the site and Resend delivers form messages to our email. Some of these may process information outside South Africa. WhatsApp applies its own policy when you chat with us.</p>'+
  '<h3>Your choices and rights</h3><p>If you choose Decline, we do not load the Google map or the Common Ninja widget. reCAPTCHA still runs because it protects our forms from spam. To change your choice, use Cookie Settings at the bottom of any page. You can delete or block cookies in your browser settings, though some features may then not work. Under POPIA you may ask to see, correct or delete your personal information, or object to our use of it. Email <a href="mailto:'+MAIL+'">'+MAIL+'</a>. You may also complain to the Information Regulator of South Africa.</p>'+
  '<p><button type="button" class="btn">Close</button></p>';
 document.body.appendChild(pol);
 pol.querySelector('button').onclick=function(){pol.close()};
 function open(e){e.preventDefault();pol.showModal();pol.scrollTop=0}

 function choice(){try{return localStorage.getItem(KEY)}catch(e){return null}}

 /* Optional extras load only after "Got it" */
 var map=document.querySelector('iframe[title="Map"]');
 if(map)map.style.display='none';
 function allow(){
  if(map){map.src=map.dataset.src;map.style.display=''}
  var s=document.createElement('script');s.src='https://cdn.commoninja.com/sdk/latest/commonninja.js';document.head.appendChild(s);
 }

 var bar;
 function ask(){
  if(bar&&bar.isConnected)return;
  bar=document.createElement('div');bar.id='ck-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label','Cookie notification');
  bar.innerHTML='<div><h2>Cookie Notification</h2><p>We use cookies and similar storage to run this site, protect our forms and remember your choices. Tap “Got it” to also allow the map and other extras from outside companies. See our <button type="button" class="link">Privacy Policy</button>.</p></div><div class="ck-btns"><button type="button" id="ck-no">Decline</button><button type="button" id="ck-ok">Got it</button></div>';
  document.body.appendChild(bar);
  bar.querySelector('.link').onclick=open;
  bar.querySelector('#ck-no').onclick=function(){set('no')};
  bar.querySelector('#ck-ok').onclick=function(){set('yes')};
 }
 function set(v){
  var was=choice();
  try{localStorage.setItem(KEY,v)}catch(e){}
  bar.remove();
  if(v==='yes'&&was!=='yes')allow();
  if(v==='no'&&was==='yes')location.reload(); /* unloads anything already running */
 }

 var foot=document.querySelector('footer');
 if(foot){
  [['Privacy Policy',open],['Cookie Settings',function(e){e.preventDefault();ask()}]].forEach(function(l){
   var a=document.createElement('a');a.href='#';a.textContent=l[0];a.onclick=l[1];foot.append(' · ',a);
  });
 }

 if(choice()==='yes')allow();else if(choice()!=='no')ask();
})();

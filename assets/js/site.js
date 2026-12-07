/* ===== SETTINGS: fill these in ===== */
var CONFIG={
  WHATSAPP:'923219266428',      // e.g. '15551234567' (country code, digits only)
  EMAIL:'info@bausio.com',         // e.g. 'hello@yourdomain.com'
  PHONE:'',         // optional
  BOOKING:'https://calendly.com/theusmanshakeel/30min',       // e.g. Calendly link
  FORM_ENDPOINT:'', // e.g. Formspree / Web3Forms / your own endpoint (accepts JSON POST)
  GA_ID:''          // e.g. 'G-XXXXXXXXXX'. Analytics loads only after the visitor accepts cookies. Leave empty to disable.
};
(function(){
var d=document,$=function(i){return d.getElementById(i)};
d.documentElement.className+=' js';
/* analytics (loads only if GA_ID is set) */
function track(n,p){if(window.gtag)gtag('event',n,p||{})}
function loadGA(){if(!CONFIG.GA_ID||window.gtag)return;var g=d.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+CONFIG.GA_ID;d.head.appendChild(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CONFIG.GA_ID)}
function clearGA(){d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ga')===0){d.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';d.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.'+location.hostname.replace(/^www\./,'')}})}
function getC(){try{return localStorage.getItem('bausio_consent')}catch(e){return null}}
function setC(v){try{localStorage.setItem('bausio_consent',v)}catch(e){}}
function banner(){var o=$('cb');if(o)o.remove();var b=d.createElement('div');b.id='cb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookie consent');
b.innerHTML='<p>We use optional analytics cookies to understand how visitors use this site. They are only set if you accept. <a href="/cookies/">Cookie policy</a></p><div><button type="button" class="btn" data-c="granted">Accept</button><button type="button" class="btn" data-c="denied">Reject</button></div>';
d.body.appendChild(b);d.body.classList.add('cb-open');
b.querySelectorAll('button').forEach(function(x){x.addEventListener('click',function(){var v=x.getAttribute('data-c');setC(v);b.remove();d.body.classList.remove('cb-open');if(v==='granted')loadGA();else clearGA()})})}
var cc=getC();if(cc==='granted')loadGA();if(!cc)banner();
d.querySelectorAll('.cset').forEach(function(x){x.addEventListener('click',banner)});
/* menu */
var h=d.querySelector('header'),b=d.querySelector('.burger');
if(b){b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open')){h.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}})}
/* contact links */
d.querySelectorAll('[data-wa]').forEach(function(x){var a=x.tagName==='A'?x:x.querySelector('a');if(CONFIG.WHATSAPP){a.href='https://wa.me/'+CONFIG.WHATSAPP.replace(/\D/g,'');a.addEventListener('click',function(){track('contact_click',{method:'whatsapp'})})}else x.style.display='none'});
d.querySelectorAll('[data-book]').forEach(function(x){var a=x.querySelector('a');if(CONFIG.BOOKING){a.href=CONFIG.BOOKING;a.addEventListener('click',function(){track('contact_click',{method:'booking'})})}else x.style.display='none'});
var ci=$('cinfo');if(ci){if(CONFIG.EMAIL){var a=d.createElement('a');a.href='mailto:'+CONFIG.EMAIL;a.textContent=CONFIG.EMAIL;a.className='link';a.addEventListener('click',function(){track('contact_click',{method:'email'})});ci.appendChild(a)}else ci.style.display='none'}
/* motion */
(function(){
var bar=d.createElement('div');bar.id='bar';d.body.appendChild(bar);var hd2=d.querySelector('header'),tk=0;
function sc(){tk=0;var e=d.documentElement,m=e.scrollHeight-e.clientHeight;bar.style.transform='scaleX('+(m>0?e.scrollTop/m:0)+')';hd2.classList.toggle('scrolled',e.scrollTop>8)}
window.addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(sc)}},{passive:true});sc();
if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(a,o){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add(x.target.tagName==='EM'?'on':'show');o.unobserve(x.target)}})},{threshold:.15,rootMargin:'0px 0px -30px 0px'});
d.querySelectorAll('.kick,h2,.phead h1,.phead .lead,.row,.steps>div,.plan,.team>div,details,.notes li,.tw,.cta-band .btn,.contact>div').forEach(function(el){if(el.closest('.hero'))return;el.classList.add('rv');var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',Math.min(i,5)*.08+'s');io.observe(el)});
d.querySelectorAll('em').forEach(function(el){io.observe(el)});
})();
/* form */
var f=$('cf');if(!f)return;
function se(i,m){$(i+'e').textContent=m;$(i).setAttribute('aria-invalid',m?'true':'false')}
f.addEventListener('submit',function(ev){ev.preventDefault();
var n=$('n').value.trim(),e=$('e').value.trim(),m=$('m').value.trim(),st=$('fs'),bad=0;
se('n',n?'':'Please enter your name.');if(!n)bad=1;
var ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);se('e',ok?'':'Please enter a valid email address.');if(!ok)bad=1;
se('m',m.length>=10?'':'Please tell us a little about your business (at least 10 characters).');if(m.length<10)bad=1;
if(bad){st.className='bad';st.textContent='Please fix the highlighted fields.';return}
if($('hp').value)return;
var p={name:n,email:e,service:$('s').value,message:m,page:location.href};
if(!CONFIG.FORM_ENDPOINT){st.className='bad';st.textContent='The contact form is not connected yet. Please check back soon.';return}
st.className='';st.textContent='Sending...';
fetch(CONFIG.FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(p)})
.then(function(r){if(!r.ok)throw 0;st.textContent='Thank you! We will reply within one business day.';f.reset();track('generate_lead',{form:'contact',service:p.service})})
.catch(function(){st.className='bad';st.textContent='Something went wrong. Please try again.';track('form_error',{form:'contact'})})})
})();

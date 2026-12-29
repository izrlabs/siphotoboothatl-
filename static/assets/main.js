// SI Photo Booth - Main JavaScript

// Sticky nav
window.addEventListener('scroll', function() {
  document.getElementById('si-nav').classList.toggle('scrolled', window.scrollY > 50);
});

// Active nav link
(function() {
  var path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(function(link) {
    var href = link.getAttribute('href');
    if (href && path.includes(href.replace(/.*\//, '').replace('/', ''))) {
      link.classList.add('active');
    }
    if ((path === '/' || path === '') && link.dataset.home) {
      link.classList.add('active');
    }
  });
})();

// Testimonial slider
var tests = [
  {t: "Absolutely magical. Our guests are STILL talking about the photo booth months later. The prints were stunning quality and every detail was perfect.", n: "Sarah & Michael", e: "Wedding Reception · Ritz-Carlton"},
  {t: "Professional, seamless, and our branding looked incredible. The social sharing feature drove massive engagement — best investment of the night.", n: "TechVentures Inc.", e: "Annual Gala · Four Seasons"},
  {t: "Made our daughter's celebration unforgettable. The props, the backdrops, the attendants — everything was absolutely perfect.", n: "The Castillo Family", e: "Quinceañera · Private Estate"},
  {t: "We booked the 360° booth and it was the highlight of our 25th anniversary. Every guest left with amazing videos.", n: "Jennifer & David", e: "Anniversary Party · Ponce City Market"}
];
var ti = 0;
function setTest(i) {
  ti = i;
  var tt = document.getElementById('t-text');
  var tn = document.getElementById('t-name');
  var te = document.getElementById('t-event');
  if (tt) tt.textContent = tests[i].t;
  if (tn) tn.textContent = tests[i].n;
  if (te) te.textContent = tests[i].e;
  document.querySelectorAll('.test-dot').forEach(function(d, j) {
    d.style.width = j === i ? '28px' : '7px';
    d.style.background = j === i ? '#FF2E93' : 'rgba(255,255,255,.1)';
  });
}
if (document.querySelector('.test-dot')) {
  setInterval(function() { setTest((ti + 1) % tests.length); }, 5500);
}

// Gallery filter
function filterGallery(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  document.querySelectorAll('.gal-item').forEach(function(item) {
    item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
  });
}

// Lightbox
function openLb(src, title, loc) {
  document.getElementById('lb-img').src = src;
  document.getElementById('lb-title').textContent = title;
  document.getElementById('lb-loc').textContent = loc;
  document.getElementById('si-lightbox').classList.add('open');
}
function closeLb() {
  document.getElementById('si-lightbox').classList.remove('open');
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLb();
});

// FAQ
function toggleFaq(i) {
  var ans = document.getElementById('fa' + i);
  var icon = document.getElementById('fi' + i);
  var isOpen = ans && ans.classList.contains('open');
  document.querySelectorAll('.faq-ans').forEach(function(a) { a.classList.remove('open'); });
  document.querySelectorAll('.faq-icon').forEach(function(ic) { ic.classList.remove('open'); });
  if (!isOpen && ans) {
    ans.classList.add('open');
    icon.classList.add('open');
  }
}

// Fade in on scroll
var fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length && 'IntersectionObserver' in window) {
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(function(el) { obs.observe(el); });
}

/* Preselect the booth on the quote form from ?booth=open-air|enclosed|360|glam */
(function(){try{var b=new URLSearchParams(window.location.search).get('booth');var s=document.getElementById('booth');
if(b&&s){for(var i=0;i<s.options.length;i++){if(s.options[i].value===b){s.selectedIndex=i;break;}}}}catch(e){}})();

/* Quote form: number the request (1, 2, 3...), send in the background, show a thank-you message */
(function(){var f=document.querySelector('form.si-form');if(!f)return;
/* Sends through a Google web app on the SI account; the script is in the SI Google account as "SI quote form" */
var SENDER='https://script.google.com/macros/s/AKfycbxJ4JsmseaSZc4UlKx2HylfhvxpicHPAoAG33hh2Sg_pGT3zMLKQguapGJL1mWN6ifk/exec';
var COUNTER='https://abacus.jasoncameron.dev/hit/siphotoboothatl/quotes';
function fallback(){var n=new Date(),z=function(x){return ('0'+x).slice(-2);};return 'SI-'+z(n.getMonth()+1)+z(n.getDate())+z(n.getHours())+z(n.getMinutes());}
var note=null;
function details(num){var g=function(n){var el=f.elements[n];return el&&el.value?el.value.trim():'';};
var out=['Hi SI Photo Booth, I would like a quote.'];if(num)out.push('Ref: '+num);
[['Name','name'],['Phone','phone'],['Email','email'],['Event date','event_date'],['Event','event_type'],['Hours','hours'],['Booth','booth'],['Venue','venue'],['City','city'],['ZIP','zip'],['Notes','message']].forEach(function(x){var v=g(x[1]);if(v)out.push(x[0]+': '+v);});
return out.join('\n');}
/* Shown when sending is slow or did not work, so nobody is left waiting on a button */
function show(msg,num){if(!note){note=document.createElement('div');note.className='si-form-note';note.setAttribute('role','alert');
note.style.cssText='width:100%;box-sizing:border-box;margin-top:14px;padding:16px;border:2px solid #FF2E93;border-radius:14px;background:#fff;color:#1a0f14;font:600 15px/1.5 sans-serif;text-align:center';
f.querySelector('.si-form-btn').insertAdjacentElement('afterend',note);}
var body=encodeURIComponent(details(num)),ios=/iPad|iPhone|iPod/.test(navigator.userAgent);
var a='display:inline-block;margin:10px 6px 0;padding:10px 18px;border-radius:40px;background:#D81B7A;color:#fff!important;text-decoration:none';
note.textContent=msg;var links=document.createElement('div');
links.innerHTML='<a style="'+a+'" href="sms:+19432552632'+(ios?'&':'?')+'body='+body+'">Text it to us</a><a style="'+a+'" href="mailto:siphotoboothatl@gmail.com?subject=Quote%20request&body='+body+'">Email it</a><a style="'+a+'" href="tel:+19432552632">Call</a>';
note.appendChild(links);note.hidden=false;}
function hide(){if(note)note.hidden=true;}
/* Coming back with the Back button (iPhone Safari keeps the old page) must not show Sending */
window.addEventListener('pageshow',function(ev){if(ev.persisted){var b=f.querySelector('.si-form-btn');b.disabled=false;b.textContent='Get My Free Quote';hide();}});
function nextNumber(){var c=new AbortController();var t=setTimeout(function(){c.abort();},6000);
return fetch(COUNTER+'?t='+Date.now(),{signal:c.signal,cache:'no-store'}).then(function(r){return r.json();}).then(function(d){clearTimeout(t);return (d&&d.value)?'SI-'+d.value:fallback();}).catch(function(){clearTimeout(t);return fallback();});}
f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('.si-form-btn');b.disabled=true;b.textContent='Sending...';hide();
var ref='',done=false,c=window.AbortController?new AbortController():null;
var slow=setTimeout(function(){if(!done)show('Still sending. This can take a minute. In a hurry? Send us your details directly.',ref);},8000);
var stop,limit=new Promise(function(res,rej){stop=setTimeout(function(){if(c)c.abort();rej(new Error('timeout'));},45000);});
var g=function(n){var el=f.elements[n];return el?el.value.trim():'';};
var d=g('event_date');if(d){var q=d.split('-');if(q.length===3)d=q[1]+'/'+q[2]+'/'+q[0];}
nextNumber().then(function(num){
ref=num;var h=f.elements['quote_number'];if(!h){h=document.createElement('input');h.type='hidden';h.name='quote_number';f.appendChild(h);}h.value=num;
(function(){var BOOK_PATH='/preview-book/';var ss=document.querySelector('link[rel=stylesheet][href*="assets/main.css"]');var base=ss?ss.getAttribute('href').split('/assets/')[0]:'';
var bk=g('booth');var parts=[['q',num],['name',g('name')],['email',g('email')],['phone',g('phone')],['event_date',g('event_date')],['event_type',g('event_type')],['venue',g('venue')],['city',g('city')],['zip',g('zip')]];
if(bk&&bk!=='unsure')parts.push(['booth',bk]);
var qs=parts.filter(function(x){return x[1];}).map(function(x){return x[0]+'='+encodeURIComponent(x[1]);}).join('&');
var l=f.elements['booking_link'];if(!l){l=document.createElement('input');l.type='hidden';l.name='booking_link';f.appendChild(l);}
l.value=location.origin+base+BOOK_PATH+'#'+qs;})();
f.elements['_subject'].value='Quote #'+num+' | '+(d||'No date yet')+' | '+g('city')+' '+g('zip');
var send=fetch(SENDER,{method:'POST',body:new URLSearchParams(new FormData(f)),keepalive:true,signal:c?c.signal:undefined}).then(function(r){return r.json();});
return Promise.race([send,limit]);
}).then(function(d2){
if(d2&&(d2.success===true||d2.success==='true')){done=true;clearTimeout(slow);clearTimeout(stop);location.href='/thank-you/';}else{throw new Error('x');}
}).catch(function(){done=true;clearTimeout(slow);clearTimeout(stop);b.disabled=false;b.textContent='Get My Free Quote';show('We could not confirm your request went through. Please send it to us directly.',ref);});});})();

/* Event date: open the calendar when the field is clicked anywhere */
(function(){document.querySelectorAll('input[type=date]').forEach(function(el){
var open=function(){try{if(el.showPicker)el.showPicker();}catch(e){}};
el.addEventListener('click',open);el.addEventListener('focus',open);});})();

/* quote form: collect add-on checkboxes into one field */
(function(){var h=document.getElementById('addons-val');if(!h)return;var bs=document.querySelectorAll('.qa');
function up(){var v=[];bs.forEach(function(b){if(b.checked)v.push(b.value);});h.value=v.join(', ');}
bs.forEach(function(b){b.addEventListener('change',up);});})();

/* floating quote button: hide while another quote button or the quote form is on screen */
(function(){
  var fb=document.getElementById('floatBook'); if(!fb) return;
  if(/\/get-a-quote\//.test(location.pathname)){fb.classList.add('fb-hide');return;}
  function sel(){return Array.prototype.filter.call(document.querySelectorAll('a[href*="get-a-quote"],a.rose-btn,.mobile-cta-bar,.rose-band,.hero-wrap .btn'),function(e){return e!==fb;});}
  var els=[];
  function check(){
    var vh=window.innerHeight,hit=false;
    for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect();if(r.height>0&&r.bottom>60&&r.top<vh-40){hit=true;break;}}
    fb.classList.toggle('fb-hide',hit);
  }
  window.addEventListener('load',function(){els=sel();check();});
  window.addEventListener('scroll',check,{passive:true});
  window.addEventListener('resize',check);
})();

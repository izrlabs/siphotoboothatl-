(function(){
var D=document,KEY='siPicks',mem={};
function get(){var s=mem;try{var r=JSON.parse(localStorage.getItem(KEY));if(r)s=r}catch(e){}if(s.at&&Date.now()-s.at>2592000000)s={};return s}
function put(s){s.at=Date.now();mem=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function set(k,v){var s=get();s[k]=v;put(s);bar()}
function lines(){var s=get(),o=[];if(s.b)o.push('Backdrop: '+s.b);(s.a||[]).forEach(function(n){o.push('Add-on: '+n)});return o}
var barEl=D.getElementById('sp-bar');
function bar(){if(!barEl)return;var n=lines().length;barEl.querySelector('span').textContent=n+(n===1?' pick saved':' picks saved');barEl.hidden=!n}
var cards=[].slice.call(D.querySelectorAll('[data-backdrop]'));
cards.forEach(function(c){var label=c.getAttribute('data-backdrop');
if(get().b===label)c.setAttribute('aria-pressed','true');
c.addEventListener('click',function(){var on=get().b===label;cards.forEach(function(x){x.setAttribute('aria-pressed','false')});if(!on)c.setAttribute('aria-pressed','true');set('b',on?'':label)})});
var dlg=D.querySelector('dialog');
[].slice.call(D.querySelectorAll('[data-addon]')).forEach(function(c){
var name=c.getAttribute('data-addon'),b=c.querySelector('.sp-add');
function show(){var on=(get().a||[]).indexOf(name)>-1;c.classList.toggle('on',on);b.textContent=on?'\u2713 Added':'Add this';b.setAttribute('aria-pressed',on)}
b.addEventListener('click',function(){var a=(get().a||[]).slice(),i=a.indexOf(name);if(i>-1)a.splice(i,1);else a.push(name);set('a',a);show()});show();
[].slice.call(c.querySelectorAll('.zoom')).forEach(function(z){z.addEventListener('click',function(){var im=z.querySelector('img'),big=dlg.querySelector('img');big.src=im.src;big.alt=im.alt;dlg.showModal()})});
});
if(dlg){dlg.querySelector('button').addEventListener('click',function(){dlg.close()});dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()})}
var f=D.getElementById('sp-send');
if(f){
if(/[?&]sent=1/.test(location.search)){try{localStorage.removeItem(KEY)}catch(e){}f.outerHTML='<p class="sp-done" id="send">Got your picks! We will set them up for your event.</p>';D.getElementById('send').scrollIntoView({block:'center'})}
else{var box=f.elements['picks'],auto=lines().join('\n');if(auto)box.value=auto;
f.addEventListener('submit',function(){var d=f.elements['event_date'].value.split('-');f.elements['_subject'].value='Picks from '+f.elements['name'].value.trim()+' for event '+(d.length===3?d[1]+'/'+d[2]+'/'+d[0]:'')})}
}
bar();
})();

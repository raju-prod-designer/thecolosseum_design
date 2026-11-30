/* Feedback page. Mounts into #feedback[data-side="candidate|company"]. */
(function(){
var root=document.getElementById('feedback');if(!root)return;
var SIDE=root.getAttribute('data-side')==='company'?'company':'candidate';
var css=''
+'.page.fb{max-width:680px}'
+'.fb-title{font-family:"P22Mackinac",serif;font-weight:500;font-size:32px;letter-spacing:-.02em;line-height:1.1;margin:0 0 6px;text-align:center}'
+'.fb-sub{font-size:14.5px;color:var(--t-body);margin:0 0 28px;text-align:center;text-wrap:pretty}'
+'.fb-card{border:1px solid var(--line);border-radius:18px;background:#fff;padding:26px 28px;display:grid;gap:26px}'
+'.fb-q{display:grid;gap:12px;border:0;margin:0;padding:0;min-width:0}'
+'.fb-q legend,.fb-lbl{font-size:13px;font-weight:700;color:var(--ink2);padding:0;margin:0 0 12px}.fb-lbl{margin:0}'
+'.fb-q legend em,.fb-lbl em{font-style:normal;font-weight:500;color:var(--t-faint);margin-left:6px}'
+'.fb-seg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}'
+'.fb-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:42px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13.5px;font-weight:600;color:var(--ink2);cursor:pointer;transition:border-color .15s,background .15s,color .15s}'
+'.fb-pill:hover{border-color:var(--ink2)}.fb-pill.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.fb-chips{display:flex;flex-wrap:wrap;gap:8px}'
+'.fb-chip{height:36px;padding:0 15px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;transition:border-color .15s,background .15s,color .15s}'
+'.fb-chip:hover{border-color:var(--ink2)}.fb-chip.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.fb-feat[hidden]{display:none}'
+'.fb-rate{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'
+'.fb-rate .fb-pill{height:auto;min-height:48px;padding:9px 12px;font-size:13.5px;line-height:1.25;text-align:center;gap:9px}.fb-emo{width:24px;height:24px;flex:none;display:block}'
+'.fb-ta{width:100%;box-sizing:border-box;min-height:140px;resize:vertical;font:inherit;font-size:14.5px;line-height:1.55;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:16px;padding:14px 18px;outline:none;transition:border-color .15s,box-shadow .15s,background .15s}'
+'.fb-ta::placeholder{color:var(--t-faint)}.fb-ta:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}'
+'.fb-ta.bad{border-color:oklch(0.6 0.13 25)}'
+'.fb-count{font-size:12px;color:var(--t-faint);text-align:right;margin:-4px 0 0}'
+'.fb-check{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;color:var(--t-body);cursor:pointer;line-height:1.45}'
+'.fb-check input{appearance:none;width:18px;height:18px;flex:none;margin:1px 0 0;border:1.5px solid var(--line);border-radius:5px;background:#fff;cursor:pointer;display:grid;place-items:center;transition:background .15s,border-color .15s}'
+'.fb-check input:checked{background:var(--ink2);border-color:var(--ink2)}'
+'.fb-check input:checked::after{content:"";width:5px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}'
+'.fb-acts{display:flex;align-items:center;justify-content:space-between;gap:12px 16px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:22px}'
+'.fb-err{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:0;min-height:18px}'
+'.fb-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 24px;border-radius:999px;border:1px solid var(--ink2);background:var(--ink2);color:#fff;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;transition:opacity .15s}'
+'.fb-btn:hover{opacity:.85}.fb-btn.ghost{background:#fff;color:var(--ink2);border-color:var(--line)}.fb-btn.ghost:hover{opacity:1;border-color:var(--ink2)}'
+'.fb-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
+'.fb-done{border:1px solid var(--line);border-radius:18px;background:#fff;padding:44px 28px;text-align:center;display:grid;justify-items:center;gap:6px}'
+'.fb-done[hidden],.fb-card[hidden]{display:none}'
+'.fb-tick{width:52px;height:52px;border-radius:50%;background:rgba(47,109,74,.1);display:grid;place-items:center;margin-bottom:10px}'
+'.fb-tick svg{width:24px;height:24px;fill:none;stroke:#2f6d4a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'
+'.fb-done h2{font-family:"P22Mackinac",serif;font-weight:500;font-size:22px;letter-spacing:-.01em;margin:0}'
+'.fb-done p{font-size:14px;color:var(--t-body);margin:0 0 18px;max-width:420px;text-wrap:pretty}'
+'.fb-foot{font-size:13px;color:var(--t-body);text-align:center;margin:22px 0 0}.fb-foot a{text-decoration:underline;text-underline-offset:2px}'
+'@media (max-width:640px){.fb-title{font-size:28px}.fb-sub{margin-bottom:22px}.fb-card{padding:22px 18px;gap:24px}.fb-rate{gap:8px}.fb-rate .fb-pill{font-size:12.5px;padding:12px 6px;flex-direction:column;gap:7px;border-radius:18px}.fb-emo{width:30px;height:30px}.fb-acts{flex-direction:column-reverse;align-items:stretch}.fb-acts .fb-btn{height:48px;font-size:14px}.fb-err:empty{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var FEATURES={
candidate:['Dashboard','Challenges & Jobs','Submissions','AI interview','My applications','Leaderboard','Profile','Payouts','Notifications','Messages','Help & Vesta'],
company:['Dashboard','Challenges & Jobs','Creating a challenge','Candidate matching','Comparison','Pipeline','AI interviews','Funds & billing','Team & settings','Messages','Help & Vesta']}[SIDE];
var RATE=['Could be better','Good','Love it'],EMO=['1f615','1f642','1f60d'],EURL='assets/emoji/';EMO.forEach(function(e){new Image().src=EURL+e+'.webp';});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var SEND='<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>';

root.innerHTML='<h1 class="fb-title">Share feedback</h1><p class="fb-sub">Tell us what is working and what is not. Every message is read by the product team.</p>'
+'<form class="fb-card" id="fbForm" novalidate>'
+'<fieldset class="fb-q"><legend>What is your feedback about?</legend><div class="fb-seg" id="fbScope"><button type="button" class="fb-pill on" data-s="product">theColosseum app</button><button type="button" class="fb-pill" data-s="feature">A specific feature</button></div></fieldset>'
+'<fieldset class="fb-q fb-feat" id="fbFeatWrap" hidden><legend>Which feature?</legend><div class="fb-chips" id="fbFeat">'+FEATURES.map(function(f){return '<button type="button" class="fb-chip" data-f="'+esc(f)+'">'+esc(f)+'</button>';}).join('')+'</div></fieldset>'
+'<fieldset class="fb-q"><legend>How is it working for you?<em>Optional</em></legend><div class="fb-rate" id="fbRate">'+RATE.map(function(r,i){return '<button type="button" class="fb-pill" data-r="'+(i+1)+'"><img class="fb-emo" alt="" aria-hidden="true" src="'+EURL+EMO[i]+'.svg" data-e="'+EMO[i]+'">'+r+'</button>';}).join('')+'</div></fieldset>'
+'<div class="fb-q"><label class="fb-lbl" for="fbMsg">Your feedback</label><textarea class="fb-ta" id="fbMsg" maxlength="2000" placeholder="What happened, what you expected, or what would make it better"></textarea><p class="fb-count" id="fbCount">0 / 2000</p>'
+'<label class="fb-check"><input type="checkbox" id="fbOk" checked><span>The team can contact me about this feedback</span></label></div>'
+'<div class="fb-acts"><p class="fb-err" id="fbErr"></p><button type="submit" class="fb-btn">Send feedback'+SEND+'</button></div>'
+'</form>'
+'<div class="fb-done" id="fbDone" hidden><span class="fb-tick"><svg viewBox="0 0 24 24"><polyline points="5 12.5 10 17.5 19 7"/></svg></span><h2>Thanks for your feedback</h2><p id="fbDoneP"></p><button type="button" class="fb-btn ghost" id="fbAgain">Send more feedback</button></div>'
+'<p class="fb-foot">Need help with an issue? Visit <a href="'+(SIDE==='company'?'Company':'Candidate')+' - Help.html">Get help</a> or email <a href="mailto:support@thecolosseum.ai">support@thecolosseum.ai</a>.</p>';

var form=root.querySelector('#fbForm'),scopeEl=root.querySelector('#fbScope'),featWrap=root.querySelector('#fbFeatWrap'),featEl=root.querySelector('#fbFeat'),rateEl=root.querySelector('#fbRate'),msg=root.querySelector('#fbMsg'),cnt=root.querySelector('#fbCount'),err=root.querySelector('#fbErr'),done=root.querySelector('#fbDone');
var scope='product',feat=null,rate=null;
function pick(wrap,attr,val){wrap.querySelectorAll('['+attr+']').forEach(function(b){b.classList.toggle('on',b.getAttribute(attr)===val);});}
scopeEl.addEventListener('click',function(e){var b=e.target.closest('[data-s]');if(!b)return;scope=b.getAttribute('data-s');pick(scopeEl,'data-s',scope);featWrap.hidden=scope!=='feature';err.textContent='';});
featEl.addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;feat=b.getAttribute('data-f');pick(featEl,'data-f',feat);err.textContent='';});
rateEl.addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;var v=b.getAttribute('data-r');rate=rate===v?null:v;pick(rateEl,'data-r',rate);anim();});
function anim(){rateEl.querySelectorAll('.fb-emo').forEach(function(im){var on=im.parentNode.classList.contains('on'),e=im.getAttribute('data-e');im.src=EURL+e+(on?'.webp':'.svg');});}
msg.addEventListener('input',function(){cnt.textContent=msg.value.length+' / 2000';msg.classList.remove('bad');if(msg.value.trim())err.textContent='';});
form.addEventListener('submit',function(e){e.preventDefault();
 if(scope==='feature'&&!feat){err.textContent='Choose the feature your feedback is about.';return;}
 if(!msg.value.trim()){err.textContent='Add a few words about your feedback.';msg.classList.add('bad');msg.focus();return;}
 var entry={side:SIDE,scope:scope,feature:scope==='feature'?feat:null,rating:rate?+rate:null,message:msg.value.trim(),contact:root.querySelector('#fbOk').checked,at:new Date().toISOString()};
 try{var k='tc-feedback',a=JSON.parse(localStorage.getItem(k))||[];a.push(entry);localStorage.setItem(k,JSON.stringify(a.slice(-50)));}catch(x){}
 root.querySelector('#fbDoneP').textContent=(entry.feature?'Your feedback on '+entry.feature+' has been sent to the product team.':'Your feedback has been sent to the product team.')+(entry.contact?' We may reach out if we have questions.':'');
 form.hidden=true;done.hidden=false;window.scrollTo(0,0);});
root.querySelector('#fbAgain').addEventListener('click',function(){form.reset();scope='product';feat=null;rate=null;pick(scopeEl,'data-s','product');pick(featEl,'data-f','');pick(rateEl,'data-r','');anim();featWrap.hidden=true;cnt.textContent='0 / 2000';err.textContent='';done.hidden=true;form.hidden=false;});
})();

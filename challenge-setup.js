/* Challenge creation: Timeline & reward entry variants (desktop >760px). Tweak chsetup/ui = chips | inline | guided | steps */
(function(){
var nav=window.__chNav,detail=document.querySelector('.ch-view .ch-detail')||document.querySelector('.ch-detail');if(!nav||!detail)return;
var root=document.documentElement,aiBar=detail.querySelector('.ch-ai'),aiLog=aiBar&&aiBar.querySelector('.ch-ai-log'),T0=Date.now();
function mode(){var m=root.getAttribute('data-tw-chsetup-ui')||'steps';return window.innerWidth>760||m==='steps'?m:'chips';}
function cur(){return nav.info()[nav.cur()];}
function live(it){return !!(it&&!it.published&&!it.draft);}
var PRE=[['24 hours','24 hours'],['3 days','3 days'],['5 days','5 days'],['7 days','1 week'],['14 days','2 weeks']];
function parse(v){var m=String(v||'').match(/(\d+)\s*(hour|day)/i);return m?{n:+m[1],u:m[2].toLowerCase()+'s'}:null;}
function fmt(n,u){return n+' '+(n==1?u.replace(/s$/,''):u);}
function norm(v){var p=parse(v);return p?fmt(p.n,p.u):'';}
function num(s){return parseInt(String(s||'').replace(/[^0-9]/g,''),10)||0;}
function money(n){return '$'+n.toLocaleString('en-US');}
function sum(a){return (a||[]).reduce(function(t,v){return t+num(v);},0);}
function wallet(){return typeof window.__wallet==='function'?window.__wallet():2150;}
function needTL(it){return !norm(it&&it.window);}
function needRW(it){return !sum(it&&it.split);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var TICK='<svg viewBox="0 0 24 24"><polyline points="5 12.5 10 17 19 7"/></svg>';
var MEDAL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>';

var css=''
+'.cs-in{display:none}'
+'@media (min-width:761px){html[data-tw-chsetup-ui="inline"] .ch-detail:not(.is-published):not(.ch-published):not(.ch-drafting) .cs-in{display:block}'
+'html[data-tw-chsetup-ui="inline"] .ch-detail:not(.is-published):not(.ch-published) .ch-chip-timeline,html[data-tw-chsetup-ui="inline"] .ch-detail:not(.is-published):not(.ch-published) .ch-chip-reward{display:none!important}}'
+'.cs-pills{display:flex;flex-wrap:wrap;gap:6px}'
+'.cs-pill{font:inherit;font-size:13px;font-weight:600;color:var(--t-body);background:var(--field);border:1px solid var(--field);border-radius:999px;padding:8px 14px;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}'
+'.cs-pill:hover{border-color:#c9c8c3}.cs-pill.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.cs-pill:focus-visible,.cs-type:focus-visible,.cs-unit button:focus-visible{outline:2px solid var(--blue);outline-offset:2px}'
+'.cs-custom{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}.cs-custom[hidden]{display:none}'
+'.cs-stp{display:flex;align-items:center;height:38px;box-sizing:border-box;border:1px solid var(--line);border-radius:999px;background:#fff;padding:0 3px}'
+'.cs-stp button{width:30px;height:30px;border:0;border-radius:50%;background:none;font:inherit;font-size:16px;line-height:1;color:var(--ink2);cursor:pointer}.cs-stp button:hover{background:var(--field)}'
+'.cs-n{width:30px;border:0;outline:none;text-align:center;font:inherit;font-size:14px;font-weight:700;color:var(--ink2);background:none;font-variant-numeric:tabular-nums;padding:0}'
+'.cs-unit{display:flex;gap:2px;padding:3px;background:var(--field);border-radius:999px}'
+'.cs-unit button{border:0;background:none;font:inherit;font-size:12.5px;font-weight:600;color:var(--t-mute);padding:7px 13px;border-radius:999px;cursor:pointer}'
+'.cs-unit button.on{background:#fff;color:var(--ink2);box-shadow:0 1px 3px rgba(31,33,32,.12)}'
+'.cs-ok{font:inherit;font-size:12.5px;font-weight:700;color:#fff;background:var(--ink2);border:0;border-radius:999px;padding:10px 18px;cursor:pointer;transition:background .15s}.cs-ok:hover{background:var(--blue)}.cs-ok:disabled{background:#d9d8d4;cursor:default}'
+'.cs-amts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'
+'.cs-amt{display:flex;align-items:center;gap:6px;height:42px;box-sizing:border-box;padding:0 12px;background:var(--field);border:1px solid var(--field);border-radius:12px;cursor:text;min-width:0;transition:border-color .15s,box-shadow .15s,background .15s}'
+'.cs-amt:hover{border-color:#c9c8c3}.cs-amt:focus-within{background:#fff;border-color:#8fa7cc;box-shadow:0 0 0 3px rgba(103,141,198,.16)}'
+'.cs-md{flex:none;display:grid}.cs-md svg{width:15px;height:15px;stroke:var(--t-mute);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'
+'.cs-pl{flex:none;font-size:12px;font-weight:700;color:var(--t-mute);margin-right:4px}'
+'.cs-cur{flex:none;font-size:14px;font-weight:600;color:var(--t-mute);margin-right:-3px}'
+'.cs-amt input{flex:1;width:0;min-width:0;border:0;background:none;outline:none;font:inherit;font-size:14px;font-weight:600;color:var(--ink2);text-align:left;font-variant-numeric:tabular-nums;padding:0}'
+'.cs-in .cs-amts{display:flex;flex-wrap:wrap;gap:8px}.cs-in .cs-amt{flex:0 0 146px;height:38px}'
+'.cs-amt input::placeholder{color:#b8b9b6}'
+'.cs-rwf{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:10px;font-size:12.5px;font-weight:500;color:var(--t-mute)}'
+'.cs-tot b{margin-left:3px;color:var(--ink2);font-weight:700;font-variant-numeric:tabular-nums}'
+'.cs-wal{font-variant-numeric:tabular-nums}.cs-wv{font-weight:600;color:var(--t-body);margin-left:2px}.cs-wal.over .cs-wv{color:oklch(0.55 0.13 25)}'
+'.cs-rwf .cs-fund{flex:none;margin-left:auto;padding:8px 14px;font-size:12px}'
+'.cs-in{box-sizing:border-box;width:100%;background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow-card);padding:22px 40px 10px;margin:0 0 16px}'
+'.cs-in-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:2px}'
+'.cs-in-h h4{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#b8b9b6;margin:0}'
+'.cs-st{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#8a6a24;background:rgba(201,162,74,.14);border-radius:999px;padding:4px 10px}'
+'.cs-st.ok{color:#2f6f49;background:rgba(63,143,95,.12)}.cs-st svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}'
+'.cs-row{display:flex;flex-wrap:wrap;gap:12px 28px;padding:16px 0;border-radius:14px;transition:background .25s,box-shadow .25s}'
+'.cs-row+.cs-row{border-top:1px solid var(--line);border-top-left-radius:0;border-top-right-radius:0}'
+'.cs-rl{flex:0 0 200px;display:flex;gap:10px;align-items:flex-start}'
+'.cs-rt{display:flex;flex-direction:column;gap:3px}.cs-rt b{font-size:14px;font-weight:700;color:var(--ink2)}.cs-rt span{font-size:12.5px;line-height:1.45;color:var(--t-mute);text-wrap:pretty}'
+'.cs-dot{flex:none;width:16px;height:16px;margin-top:2px}.cs-dot svg{width:16px;height:16px;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
+'.cs-dot .y{display:none;stroke:#3f8f5f}.cs-dot .n{stroke:#c9c7c1}.cs-row.ok .cs-dot .y{display:block}.cs-row.ok .cs-dot .n{display:none}'
+'.cs-rc{flex:1 1 340px;min-width:0}'
+'.cs-row.cs-need{background:rgba(201,162,74,.07);box-shadow:0 0 0 1px rgba(201,162,74,.5);padding:16px 14px;margin:6px -14px 0}.cs-row.cs-need .cs-dot .n{stroke:#c9a24a}'
+'.cs-ask{display:flex;flex-direction:column;gap:8px;align-self:stretch}.cs-ask .ch-msg{align-self:flex-start}'
+'.cs-ask-c{padding:12px;border:1px solid var(--line);border-radius:14px;background:#fff}'
+'.ch-ai .cs-ask .cs-amts{display:flex;flex-wrap:wrap;gap:8px}.ch-ai .cs-ask .cs-amt{flex:1 1 140px;height:46px;padding:0 14px}'
+'.ch-ai .cs-ask input,.ch-ai .cs-ask input:focus{width:0;flex:1;min-width:0;height:auto;padding:0;border:0;border-radius:0;background:none;box-shadow:none;font-size:15px;font-weight:600;color:var(--ink2);opacity:1}'
+'.ch-ai .cs-ask .cs-n,.ch-ai .cs-ask .cs-n:focus{flex:none;width:30px;text-align:center;font-size:14px;font-weight:700}'
+'.ch-ai .cs-ask input::placeholder{color:#b8b9b6}'
+'html[data-tw-chsetup-ui="steps"] .ch-detail.cs-hide-tl .ch-chip-timeline,html[data-tw-chsetup-ui="steps"] .ch-detail.cs-hide-rw .ch-chip-reward{display:none!important}'
+'.cs-ask.cs-pulse .cs-ask-c{animation:csPulse 1.1s ease 2}'
+'@keyframes csPulse{0%,100%{box-shadow:0 0 0 0 rgba(201,162,74,0)}40%{box-shadow:0 0 0 4px rgba(201,162,74,.32)}}'
+'.cs-pmb{position:fixed;inset:0;z-index:310;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(31,33,32,.42);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:csFade .2s ease}'
+'.cs-pm{position:relative;width:min(500px,100%);max-height:calc(100vh - 48px);overflow:auto;box-sizing:border-box;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 26px 70px rgba(31,33,32,.24);padding:26px 28px 22px;text-align:left;animation:csRise .26s cubic-bezier(.2,.7,.3,1)}'
+'@keyframes csFade{from{opacity:0}}@keyframes csRise{from{transform:translateY(10px) scale(.985)}}'
+'.cs-pm-x{position:absolute;top:14px;right:14px;width:32px;height:32px;border:0;border-radius:50%;background:none;cursor:pointer;display:grid;place-items:center}.cs-pm-x:hover{background:var(--field)}'
+'.cs-pm-x svg{width:16px;height:16px;stroke:var(--t-mute);fill:none;stroke-width:2;stroke-linecap:round}'
+'.cs-pm-bars{display:flex;gap:6px;width:calc(100% - 44px);margin:4px 0 18px}.cs-pm-bars i{flex:1;height:3px;border-radius:2px;background:var(--line);transition:background .3s}.cs-pm-bars i.on{background:var(--ink2)}'
+'.cs-pm-k{display:block;font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;font-weight:800;color:var(--t-faint);margin-bottom:8px}'
+'.cs-pm-t{margin:0 0 6px;font-family:"P22Mackinac",serif;font-weight:500;font-size:20px;letter-spacing:-.01em;color:var(--ink2)}'
+'.cs-pm-p{margin:0 0 20px;font-size:13.5px;line-height:1.6;color:var(--t-body);text-wrap:pretty}'
+'.cs-pm-f{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:24px;padding-top:18px;border-top:1px solid var(--line)}'
+'.cs-pm-bk{font:inherit;font-size:13px;font-weight:600;color:var(--t-mute);background:none;border:0;padding:10px 4px;cursor:pointer}.cs-pm-bk:hover{color:var(--ink2)}'
+'.cs-pm-go{font:inherit;font-size:13.5px;font-weight:700;color:#fff;background:var(--ink2);border:0;border-radius:999px;padding:12px 22px;cursor:pointer;transition:background .15s}.cs-pm-go:hover{background:var(--blue)}.cs-pm-go:disabled{background:#d9d8d4;cursor:default}'
+'.cs-types{display:flex;flex-direction:column;gap:8px}'
+'.cs-medal{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}.cs-medal svg{width:16px;height:16px;fill:#fff;stroke:none}'
+'.cs-medal.bronze{background:linear-gradient(135deg,#cd7f32,#a9691f)}.cs-medal.gold{background:linear-gradient(135deg,#e6c200,#b8901a)}.cs-medal.platinum{background:linear-gradient(135deg,#dfe3e8,#a7adba)}'
+'.cs-def{font-style:normal;font-size:10px;letter-spacing:.06em;text-transform:uppercase;font-weight:800;color:var(--t-mute);background:var(--field);border-radius:999px;padding:2px 7px;margin-left:8px;vertical-align:1px}'
+'.cs-type{display:flex;align-items:center;gap:13px;width:100%;text-align:left;font:inherit;padding:13px 16px;border:1px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;transition:border-color .15s,box-shadow .15s}'
+'.cs-type:hover{border-color:#c9c8c3}.cs-type.on{border-color:var(--ink2);box-shadow:0 0 0 1px var(--ink2)}'
+'.cs-type-ic{flex:none;display:grid}.cs-type-ic svg{width:20px;height:20px;stroke:var(--t-mute);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.cs-type.on .cs-type-ic svg{stroke:var(--ink2)}'
+'.cs-type-tx{flex:1;display:flex;flex-direction:column;gap:3px;min-width:0}.cs-type-tx b{font-size:13.5px;font-weight:700;color:var(--ink2)}.cs-type-tx span{font-size:12px;line-height:1.4;color:var(--t-mute)}'
+'.cs-radio{flex:none;width:18px;height:18px;border-radius:50%;border:1.5px solid #c9c8c3;box-sizing:border-box;transition:border .15s}.cs-type.on .cs-radio{border:5px solid var(--ink2)}'
+'@media (max-width:760px){.cs-pmb{align-items:flex-end;padding:0;z-index:1200}.cs-pm{width:100%;max-height:calc(100dvh - 40px);border-radius:20px 20px 0 0;border-bottom:0;padding:22px 18px calc(16px + env(safe-area-inset-bottom));animation:csUp .28s cubic-bezier(.2,.7,.3,1)}.cs-pm-x{top:12px;right:10px;width:40px;height:40px}.cs-pm-bars{width:calc(100% - 48px);margin:6px 0 16px}.cs-pm-t{font-size:19px;padding-right:8px}.cs-pm-p{font-size:13px;margin-bottom:16px}.cs-type{padding:12px 14px;min-height:56px}.cs-pill{padding:10px 14px}.cs-pm .cs-amts{grid-template-columns:1fr}.cs-pm .cs-amt{height:48px}.cs-pm .cs-amt input{font-size:16px}.cs-pm .cs-n{font-size:16px}.cs-pm .cs-stp button{width:36px;height:36px}.cs-pm .cs-stp{height:44px}.cs-pm .cs-unit button{padding:9px 15px}.cs-pm .cs-rwf{gap:8px 12px}.cs-pm .cs-rwf .cs-fund{margin-left:0}.cs-pm-f{position:sticky;bottom:calc(-16px - env(safe-area-inset-bottom));background:#fff;margin:20px -18px 0;padding:14px 18px calc(16px + env(safe-area-inset-bottom));}.cs-pm-go{flex:1;max-width:220px;padding:14px 22px}}'
+'@media (hover:none){.cs-pm-go:hover:not(:disabled){background:var(--ink2)}.cs-pill:hover{border-color:var(--field)}.cs-pill.on:hover{border-color:var(--ink2)}.cs-type:hover{border-color:var(--line)}.cs-type.on:hover{border-color:var(--ink2)}.cs-pm-x:hover{background:none}}'
+'@keyframes csUp{from{transform:translateY(100%)}}'
+'html.cs-lock,html.cs-lock body{overflow:hidden}';
var st=document.createElement('style');st.id='cs-css';st.textContent=css;document.head.appendChild(st);

function refresh(){try{if(window.__chLayout)window.__chLayout();}catch(e){}}
function setTL(v){var it=cur();if(!it)return;it.window=v;var w=detail.querySelector('.ch-window');if(w)w.textContent=v;refresh();syncAll();}
function setRW(a){var it=cur();if(!it)return;it.split=[0,1,2].map(function(k){var n=num(a[k]);return n?n.toLocaleString('en-US'):'';});
  detail.querySelectorAll('.ch-split-in').forEach(function(el){el.textContent=it.split[+el.getAttribute('data-idx')]||'';});
  var b=detail.querySelector('.ch-budget');if(b){var t=sum(it.split);b.textContent=t?t.toLocaleString('en-US'):'0';}refresh();syncAll();}

/* Timeline control */
function tlHTML(confirm){return '<div class="cs-pills">'+PRE.map(function(p){return '<button type="button" class="cs-pill" data-v="'+p[0]+'">'+p[1]+'</button>';}).join('')+'<button type="button" class="cs-pill cs-cust">Custom</button></div>'
  +'<div class="cs-custom" hidden><div class="cs-stp"><button type="button" data-d="-1" aria-label="Fewer">\u2212</button><input class="cs-n" inputmode="numeric" maxlength="2" aria-label="Amount" /><button type="button" data-d="1" aria-label="More">+</button></div><div class="cs-unit"><button type="button" data-u="hours">Hours</button><button type="button" data-u="days">Days</button></div>'+(confirm?'<button type="button" class="cs-ok cs-tlok">Set</button>':'')+'</div>';}
function tlSync(box,v){var val=box.__tmp||norm(v),pre=PRE.some(function(p){return p[0]===val;}),cust=!!box.__cust||(!!val&&!pre);
  box.querySelectorAll('.cs-pill[data-v]').forEach(function(b){b.classList.toggle('on',!cust&&b.getAttribute('data-v')===val);});
  box.querySelector('.cs-cust').classList.toggle('on',cust);box.querySelector('.cs-custom').hidden=!cust;
  var p=parse(val)||{n:5,u:'days'},n=box.querySelector('.cs-n');if(document.activeElement!==n)n.value=p.n;
  box.querySelectorAll('.cs-unit button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-u')===p.u);});}
function tlBind(box,get,set,confirm){
  function put(v){if(confirm){box.__tmp=v;tlSync(box,get());}else set(v);}
  function base(){return parse(box.__tmp||get())||{n:5,u:'days'};}
  box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!box.contains(b))return;
    if(b.hasAttribute('data-v')){box.__cust=false;box.__tmp=null;set(b.getAttribute('data-v'));return;}
    if(b.classList.contains('cs-cust')){box.__cust=true;var p=base();put(fmt(p.n,p.u));var n=box.querySelector('.cs-n');setTimeout(function(){n.focus();n.select();},0);return;}
    var p2=base();
    if(b.hasAttribute('data-d')){put(fmt(Math.max(1,Math.min(p2.u==='hours'?24:30,p2.n+(+b.getAttribute('data-d')))),p2.u));return;}
    if(b.hasAttribute('data-u')){var u=b.getAttribute('data-u');put(fmt(Math.max(1,Math.min(u==='hours'?24:30,p2.n)),u));return;}
    if(b.classList.contains('cs-tlok')){var v=box.__tmp||norm(get());if(v){box.__tmp=null;set(v);}}});
  var n=box.querySelector('.cs-n');
  n.addEventListener('input',function(){var d=n.value.replace(/[^0-9]/g,'');if(n.value!==d)n.value=d;if(!d)return;var p=base();put(fmt(Math.max(1,Math.min(p.u==='hours'?24:30,+d)),p.u));});
  n.addEventListener('blur',function(){tlSync(box,get());});
  n.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var ok=box.querySelector('.cs-tlok');if(ok)ok.click();else n.blur();});}

/* Reward control */
function rwHTML(btn){return '<div class="cs-amts">'+['1st','2nd','3rd'].map(function(p,k){return '<label class="cs-amt"><span class="cs-md">'+MEDAL+'</span><span class="cs-pl">'+p+'</span><span class="cs-cur">$</span><input data-k="'+k+'" inputmode="numeric" placeholder="0" autocomplete="off" aria-label="'+p+' place reward" /></label>';}).join('')+'</div>'
  +'<div class="cs-rwf"><span class="cs-tot">Total<b>$0</b></span><span class="cs-wal">Wallet balance <b class="cs-wv"></b></span><button type="button" class="wt-add cs-fund">Add funds</button>'+(btn?'<button type="button" class="cs-ok cs-rwok">'+btn+'</button>':'')+'</div>';}
function rwSync(box,split){var a=box.__tmp||split||['','',''];
  box.querySelectorAll('.cs-amt input').forEach(function(i){var n=num(a[+i.getAttribute('data-k')]);if(document.activeElement!==i)i.value=n?n.toLocaleString('en-US'):'';});
  var t=sum(a),rem=wallet()-t,wl=box.querySelector('.cs-wal');box.querySelector('.cs-tot b').textContent=money(t);
  tween(wl.querySelector('.cs-wv'),rem);wl.classList.toggle('over',rem<0);
  var ok=box.querySelector('.cs-rwok');if(ok)ok.disabled=!t;}
function wfmt(n){n=Math.round(n);return (n<0?'\u2212':'')+money(Math.abs(n));}
function tween(el,to){if(!el)return;if(el.__to===to)return;var from=el.__n==null?to:el.__n;el.__to=to;if(el.__raf)cancelAnimationFrame(el.__raf);
  if(from===to){el.__n=to;el.textContent=wfmt(to);return;}var t0=performance.now(),D=450;
  (function step(now){var k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);el.__n=from+(to-from)*e;el.textContent=wfmt(el.__n);if(k<1)el.__raf=requestAnimationFrame(step);else{el.__raf=0;el.__n=to;}})(t0);}
function rwBind(box,get,set,confirm){
  function vals(){return [].map.call(box.querySelectorAll('.cs-amt input'),function(i){return i.value.replace(/[^0-9]/g,'');});}
  box.addEventListener('input',function(e){var i=e.target.closest('.cs-amt input');if(!i)return;var d=i.value.replace(/[^0-9]/g,'').slice(0,7);if(i.value!==d)i.value=d;if(confirm){box.__tmp=vals();rwSync(box,get());}else set(vals());});
  box.addEventListener('focusout',function(e){if(e.target.closest('.cs-amt input'))setTimeout(function(){rwSync(box,get());},0);});
  box.addEventListener('keydown',function(e){if(e.key!=='Enter'||!e.target.closest('.cs-amt input'))return;e.preventDefault();var ok=box.querySelector('.cs-rwok');if(ok&&!ok.disabled)ok.click();else e.target.blur();});
  var ok=box.querySelector('.cs-rwok');if(ok)ok.addEventListener('click',function(){var a=box.__tmp||get()||[];if(!sum(a))return;box.__tmp=null;set(a);});}

/* Option 1: inside the brief */
var inl=null;
function dot(){return '<span class="cs-dot"><svg class="n" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/></svg><svg class="y" viewBox="0 0 24 24"><polyline points="5 12.5 10 17 19 7"/></svg></span>';}
function buildInline(){if(inl&&inl.isConnected)return inl;var card=detail.querySelector('.ch-card');if(!card)return null;
  inl=document.createElement('div');inl.className='cs-in cs-own';
  inl.innerHTML='<div class="cs-in-h"><h4>Timeline &amp; reward</h4><span class="cs-st"></span></div>'
    +'<div class="cs-row" data-r="tl"><div class="cs-rl">'+dot()+'<span class="cs-rt"><b>Timeline</b><span>How long candidates have to submit once invited</span></span></div><div class="cs-rc cs-tl">'+tlHTML(false)+'</div></div>'
    +'<div class="cs-row" data-r="rw"><div class="cs-rl">'+dot()+'<span class="cs-rt"><b>Reward</b><span>Split across the top 3 performers</span></span></div><div class="cs-rc cs-rw">'+rwHTML()+'</div></div>';
  card.parentNode.insertBefore(inl,card);
  tlBind(inl.querySelector('.cs-tl'),function(){return (cur()||{}).window;},setTL,false);
  rwBind(inl.querySelector('.cs-rw'),function(){return (cur()||{}).split;},setRW,false);
  return inl;}
function syncInline(){if(mode()!=='inline')return;var it=cur();if(!it)return;var s=buildInline();if(!s)return;
  if(s.__for!==it){s.__for=it;var tb=s.querySelector('.cs-tl');tb.__cust=false;tb.__tmp=null;s.querySelectorAll('.cs-row').forEach(function(r){r.classList.remove('cs-need');});}
  tlSync(s.querySelector('.cs-tl'),it.window);rwSync(s.querySelector('.cs-rw'),it.split);
  var a=!needTL(it),b=!needRW(it),rt=s.querySelector('[data-r="tl"]'),rr=s.querySelector('[data-r="rw"]');
  rt.classList.toggle('ok',a);rr.classList.toggle('ok',b);if(a)rt.classList.remove('cs-need');if(b)rr.classList.remove('cs-need');
  var stt=s.querySelector('.cs-st');stt.classList.toggle('ok',a&&b);stt.innerHTML=a&&b?TICK+'Set':'Required to publish';}
function scrollToEl(el){var p=el.parentElement;while(p&&p!==document.body){var cs=getComputedStyle(p);if(/(auto|scroll)/.test(cs.overflowY)&&p.scrollHeight>p.clientHeight+2)break;p=p.parentElement;}
  var r=el.getBoundingClientRect();if(!p||p===document.body){window.scrollTo({top:r.top+window.scrollY-120,behavior:'smooth'});return;}
  p.scrollTo({top:p.scrollTop+r.top-p.getBoundingClientRect().top-90,behavior:'smooth'});}
function nudgeInline(){var s=buildInline();if(!s)return;syncInline();var it=cur();
  s.querySelector('[data-r="tl"]').classList.toggle('cs-need',needTL(it));s.querySelector('[data-r="rw"]').classList.toggle('cs-need',needRW(it));scrollToEl(s);
  setTimeout(function(){var f=needTL(it)?s.querySelector('.cs-tl .cs-pill'):s.querySelector('.cs-amt input');if(f)try{f.focus({preventScroll:true});}catch(e){}},420);}

/* Option 2: the assistant asks */
var ask=null;
function askStep(it){if(!live(it))return null;if(!it.__tlAns)return 'tl';if(!it.__rwAns)return 'rw';return null;}
function buildAsk(stp,it){var el=document.createElement('div');el.className='cs-ask cs-own';el.__st=stp;el.__for=it;
  var q=stp==='tl'?'Two quick details before this goes live. How long should candidates have to submit once invited?':'And the reward? Split it across the top 3 performers.';
  el.innerHTML='<div class="ch-msg ai">'+q+'</div><div class="cs-ask-c '+(stp==='tl'?'cs-tl':'cs-rw')+'">'+(stp==='tl'?tlHTML(true):rwHTML('Set reward'))+'</div>';
  var box=el.querySelector('.cs-ask-c');
  if(stp==='tl')tlBind(box,function(){return (cur()||{}).window;},function(v){answer('tl',v);},true);
  else rwBind(box,function(){return (cur()||{}).split;},function(a){answer('rw',a);},true);
  return el;}
function ensureAsk(){if(!aiLog)return;var it=cur(),stp=mode()==='guided'&&!detail.classList.contains('ch-drafting')&&!aiBar.classList.contains('busy')?askStep(it):null;
  if(!stp){if(ask&&ask.parentNode)ask.remove();return;}
  if(!ask||ask.__st!==stp||ask.__for!==it){if(ask&&ask.parentNode)ask.remove();ask=buildAsk(stp,it);}
  if(aiLog.lastElementChild!==ask){aiLog.appendChild(ask);aiLog.scrollTop=aiLog.scrollHeight;}
  var box=ask.querySelector('.cs-ask-c');if(stp==='tl')tlSync(box,it.window);else rwSync(box,it.split);}
function say(role,html){var it=cur();(it.convo||(it.convo=[])).push({role:role,text:html});var d=document.createElement('div');d.className='ch-msg '+role;d.innerHTML=html;aiLog.appendChild(d);}
function answer(stp,v){setTimeout(function(){answerNow(stp,v);openLog();},0);}
function answerNow(stp,v){var it=cur();if(!it)return;var q=ask?ask.querySelector('.ch-msg').innerHTML:'';if(ask&&ask.parentNode)ask.remove();ask=null;
  say('ai',q);
  if(stp==='tl'){it.__tlAns=1;say('user',esc(v));setTL(v);}
  else{it.__rwAns=1;var a=[0,1,2].map(function(k){return num(v[k]);});
    say('user',a.map(function(n,k){return n?['1st','2nd','3rd'][k]+' '+money(n):'';}).filter(Boolean).join(' \u00b7 '));setRW(a.map(String));
    say('ai','All set. Candidates get '+esc(norm(it.window))+' to submit and the reward pool is '+money(sum(it.split))+'. Publish when you\u2019re ready.');}
  ensureAsk();aiLog.scrollTop=aiLog.scrollHeight;}
function openLog(){if(!aiBar)return;aiBar.classList.add('open');aiLog.scrollTop=aiLog.scrollHeight;}
function nudgeGuided(){var it=cur();if(needTL(it))it.__tlAns=0;if(needRW(it))it.__rwAns=0;if(!needTL(it)&&!needRW(it))return;ensureAsk();openLog();
  if(ask){ask.classList.remove('cs-pulse');void ask.offsetWidth;ask.classList.add('cs-pulse');}}

/* Option 3: publish steps */
var pm=null,COARSE=matchMedia('(pointer:coarse)');
function closeSteps(){if(pm){pm.remove();pm=null;}root.classList.remove('cs-lock');}
function openSteps(){var it=cur();if(!it)return;closeSteps();
  var TY=['bounty','hiring','job'].map(function(k){var o=detail.querySelector('.ch-pub-opt[data-pub="'+k+'"]'),t=o?o.querySelector('.ch-pub-t').textContent.replace(/^Publish as an? /,''):k;
    return{k:k,ic:o?o.querySelector('.ch-pub-ic').innerHTML:'',t:t.charAt(0).toUpperCase()+t.slice(1),s:o?o.querySelector('.ch-pub-s').textContent:''};});
  var S={type:['bounty','hiring','job'].indexOf(it.kind)>=0?it.kind:'',i:0};
  var bk=document.createElement('div');bk.className='cs-pmb cs-own';pm=bk;
  bk.innerHTML='<div class="cs-pm" role="dialog" aria-modal="true" aria-labelledby="csPmT"><button type="button" class="cs-pm-x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="cs-pm-bars"></div><span class="cs-pm-k"></span><h3 class="cs-pm-t" id="csPmT"></h3><p class="cs-pm-p"></p><div class="cs-pm-b"></div><div class="cs-pm-f"><button type="button" class="cs-pm-bk">Back</button><button type="button" class="cs-pm-go">Continue</button></div></div>';
  document.body.appendChild(bk);root.classList.add('cs-lock');
  function steps(){return S.type==='job'?['type']:['type','tier','tl','rw'];}
  if(!it.tier)it.tier='bronze';
  var TIERS=[['bronze','Bronze','Open to every candidate. The widest reach, and the usual place to start.','Default'],['gold','Gold','Only candidates who have completed 3 or more challenges. A smaller, more experienced pool.',''],['platinum','Platinum','Only candidates who have won a Gold challenge. The most proven pool, for your hardest problems.','']];
  function upd(){var sl=steps(),k=sl[S.i],c=cur(),ok=k==='type'?!!S.type:k==='tier'?!!c.tier:k==='tl'?!needTL(c):!needRW(c),last=S.i===sl.length-1,go=bk.querySelector('.cs-pm-go');
    go.disabled=!ok;go.textContent=!last?'Continue':S.type==='bounty'?'Publish bounty':'Continue';bk.querySelector('.cs-pm-bk').style.visibility=S.i?'visible':'hidden';}
  function render(){var sl=steps(),k=sl[S.i],T=bk.querySelector('.cs-pm-t'),P=bk.querySelector('.cs-pm-p'),B=bk.querySelector('.cs-pm-b'),c=cur();
    bk.querySelector('.cs-pm-bars').innerHTML=sl.map(function(_,j){return '<i'+(j<=S.i?' class="on"':'')+'></i>';}).join('');
    bk.querySelector('.cs-pm-k').textContent=sl.length>1?'Step '+(S.i+1)+' of '+sl.length:'Publish';
    if(k==='type'){T.textContent='How should this go live?';P.textContent='Bounty and hiring challenges need a tier, a timeline and a reward next.';
      B.innerHTML='<div class="cs-types" role="radiogroup">'+TY.map(function(t){return '<button type="button" role="radio" aria-checked="'+(S.type===t.k)+'" class="cs-type'+(S.type===t.k?' on':'')+'" data-k="'+t.k+'"><span class="cs-type-ic">'+t.ic+'</span><span class="cs-type-tx"><b>'+esc(t.t)+'</b><span>'+esc(t.s)+'</span></span><span class="cs-radio"></span></button>';}).join('')+'</div>';}
    else if(k==='tier'){T.textContent='Who can enter?';P.textContent='Tiers decide which candidates see this challenge.';
      B.innerHTML='<div class="cs-types cs-tiers" role="radiogroup" aria-label="Challenge tier">'+TIERS.map(function(t){var on=c.tier===t[0];return '<button type="button" role="radio" aria-checked="'+on+'" class="cs-type cs-tier'+(on?' on':'')+'" data-tier="'+t[0]+'"><span class="cs-medal '+t[0]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/></svg></span><span class="cs-type-tx"><b>'+t[1]+(t[3]?'<em class="cs-def">'+t[3]+'</em>':'')+'</b><span>'+t[2]+'</span></span><span class="cs-radio"></span></button>';}).join('')+'</div>';}
    else if(k==='tl'){T.textContent='How long do candidates have?';P.textContent='The clock starts when a candidate is invited. Pick a preset or set your own.';
      B.innerHTML='<div class="cs-tl">'+tlHTML(false)+'</div>';var bx=B.firstChild;tlBind(bx,function(){return cur().window;},function(v){cur().__pmTL=1;setTL(v);tlSync(bx,v);upd();},false);tlSync(bx,c.window);}
    else{T.textContent='Set the reward';P.textContent=S.type==='hiring'?'Split it across the top 3. First place is paid as a signing bonus to the winning hire.':'Paid out for solving the problem, split across the top 3.';
      B.innerHTML='<div class="cs-rw">'+rwHTML()+'</div>';var rb=B.firstChild;rwBind(rb,function(){return cur().split;},function(a){if(sum(a))cur().__pmRW=1;setRW(a);rwSync(rb,cur().split);upd();},false);rwSync(rb,c.split);
      if(!COARSE.matches)setTimeout(function(){var f=rb.querySelector('input');if(f&&!num(f.value))f.focus();},60);}
    upd();}
  function finish(){var t=S.type;closeSteps();var o=detail.querySelector('.ch-pub-opt[data-pub="'+t+'"]');if(o)o.click();}
  bk.addEventListener('click',function(e){
    if(e.target===bk||e.target.closest('.cs-pm-x')){closeSteps();return;}
    var tr=e.target.closest('.cs-tier');if(tr){cur().tier=tr.getAttribute('data-tier');render();return;}
    var ty=e.target.closest('.cs-type');if(ty){S.type=ty.getAttribute('data-k');render();return;}
    if(e.target.closest('.cs-pm-bk')){if(S.i>0){S.i--;render();}return;}
    var go=e.target.closest('.cs-pm-go');if(go&&!go.disabled){var sk=steps()[S.i],c=cur();if(sk==='tl')c.__pmTL=1;if(sk==='rw')c.__pmRW=1;syncChips();if(S.i<steps().length-1){S.i++;render();}else finish();}});
  bk.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();closeSteps();}});
  render();if(!COARSE.matches)setTimeout(function(){var f=bk.querySelector('.cs-type.on')||bk.querySelector('.cs-type');if(f)f.focus();},40);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pm)closeSteps();});

/* Publish interception */
window.addEventListener('click',function(e){var m=mode();if(m==='chips')return;var t=e.target;if(!t||!t.closest||!detail.contains(t))return;
  var it=cur();if(!it||it.published)return;
  if(m==='steps'&&t.closest('.ch-ai-pub')){e.preventDefault();e.stopPropagation();openSteps();return;}
  var o=t.closest('.ch-pub-opt');if(!o)return;var k=o.getAttribute('data-pub');if(k!=='bounty'&&k!=='hiring')return;
  if(!needTL(it)&&!needRW(it))return;
  e.preventDefault();e.stopPropagation();var w=detail.querySelector('.ch-pub-wrap');if(w)w.classList.remove('open');
  if(m==='inline')nudgeInline();else if(m==='guided')setTimeout(nudgeGuided,0);else if(m==='steps')openSteps();},true);

/* Sync */
function syncChips(){var it=cur(),on=mode()==='steps'&&live(it);detail.classList.toggle('cs-hide-tl',on);detail.classList.toggle('cs-hide-rw',on);}
function syncAll(){syncChips();syncInline();ensureAsk();}
var q=0;function sched(){if(q)return;q=1;requestAnimationFrame(function(){q=0;syncAll();});}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target,el=t.nodeType===1?t:t.parentElement;if(el&&!el.closest('.cs-own')){sched();return;}}}).observe(detail,{subtree:true,childList:true,characterData:true});
new MutationObserver(sched).observe(detail,{attributes:true,attributeFilter:['class']});
if(aiBar)new MutationObserver(sched).observe(aiBar,{attributes:true,attributeFilter:['class']});
document.addEventListener('chcenter',function(){setTimeout(function(){syncAll();if(mode()==='guided'&&Date.now()-T0>1500&&askStep(cur()))openLog();},0);});
window.addEventListener('resize',sched);
window.__csApply=function(){if(mode()!=='steps')closeSteps();if(inl)inl.__for=null;syncAll();};
syncAll();
})();

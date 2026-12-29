/* Company payments on Stripe: card on file, card-payment total, business verification over $5,000.
   Shared by Company - Funds Escrow (Add funds) and the wallet top-up in Challenges / Onboarding.
   window.TCStripe: card(), cardText(), paid(), biz(), gate(charge), cardModal(cb), bizModal(cb), box(el), charged(amount), on(fn) */
(function(){
if(window.TCStripe)return;
var KEY='tc-co-stripe-v1',TWK='tc-co-stripe-tw',LIMIT=5000;
var DEF={card:{b:'Visa',l:'4242',e:'09/28',n:'NimbusLab GmbH'},paid:3000,biz:'none',tries:0};
var S;try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!S||typeof S!=='object')S=JSON.parse(JSON.stringify(DEF));
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
var subs=[];function emit(){save();subs.forEach(function(f){try{f();}catch(e){}});}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var REASON='The registration number doesn\u2019t match the company name on the commercial register.';
var IC={
 lock:'<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 card:'<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h3"/></svg>',
 check:'<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
 x:'<svg viewBox="0 0 24 24"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 alert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>'
};
var CSS=`
.sc-mb{position:fixed;inset:0;z-index:700;display:none;align-items:center;justify-content:center;padding:28px;background:rgba(28,28,26,.3);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);text-align:left}
.sc-mb.on{display:flex}
.sc-md{position:relative;width:min(470px,100%);box-sizing:border-box;background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 24px 60px rgba(28,28,26,.22);padding:26px 28px 28px;max-height:88vh;overflow:auto;scrollbar-width:none;animation:scRise .22s cubic-bezier(.2,.7,.3,1);color:var(--ink2)}
.sc-md::-webkit-scrollbar{display:none}
@keyframes scRise{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}
.sc-x{position:absolute;top:18px;right:20px;width:30px;height:30px;border:0;background:var(--field);border-radius:50%;cursor:pointer;display:grid;place-items:center}
.sc-x svg{width:14px;height:14px;stroke:var(--ink2);stroke-width:2;fill:none;stroke-linecap:round}
.sc-md h3{font-family:"P22Mackinac",serif;font-weight:500;font-size:21px;letter-spacing:-.02em;margin:0 0 5px;padding-right:36px}
.sc-sub{font-size:13px;color:var(--t-mute);margin:0 0 20px;line-height:1.55;text-wrap:pretty}
.sc-lbl{display:block;font-size:12.5px;font-weight:700;color:var(--ink2);margin:0 0 7px}
.sc-fld{margin:0 0 14px}
.sc-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.sc-in{width:100%;box-sizing:border-box;font-family:inherit;font-size:14.5px;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:12px;padding:12px 14px;outline:none;transition:border-color .15s,box-shadow .15s}
.sc-in:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}
.sc-in.bad{border-color:oklch(0.6 0.13 25)}
.sc-in.num{font-variant-numeric:tabular-nums;letter-spacing:.02em}
select.sc-in{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a8a86' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:14px;padding-right:38px}
.sc-err{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:-4px 0 12px;min-height:0}
.sc-err:empty{display:none}
.sc-pm{display:flex;align-items:center;gap:11px;border:1px solid var(--line);border-radius:13px;padding:12px 14px}
.sc-pm-ic{width:40px;height:27px;border:1px solid var(--line);border-radius:6px;display:grid;place-items:center;flex:none;font-size:9px;font-weight:800;letter-spacing:.04em;color:var(--t-mute);text-transform:uppercase}
.sc-pm-ic svg{width:18px;height:18px;stroke:var(--t-faint);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sc-pm-id{flex:1;min-width:0}
.sc-pm-id b{display:block;font-size:13px;font-weight:700;color:var(--ink2)}
.sc-pm-id span{display:block;font-size:11.5px;color:var(--t-faint);font-weight:600;margin-top:2px}
.sc-pm.none .sc-pm-id b{color:var(--t-mute)}
.sc-tag{font-size:10.5px;font-weight:700;letter-spacing:.03em;color:#2f6d4a;background:rgba(47,109,74,.09);border-radius:999px;padding:3px 9px;white-space:nowrap}
.sc-note{display:flex;gap:9px;margin:16px 0 0;font-size:12px;line-height:1.55;color:var(--t-mute)}
.sc-note svg{width:15px;height:15px;flex:none;stroke:var(--t-mute);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}
.sc-act{display:flex;align-items:center;gap:10px;margin:22px 0 0}
.sc-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:inherit;font-size:13.5px;font-weight:700;color:#fff;background:var(--ink2);border:0;border-radius:999px;padding:13px 20px;cursor:pointer;transition:background .15s}
.sc-btn:hover{background:var(--blue)}
.sc-btn[disabled]{opacity:.5;cursor:default;background:var(--ink2)}
.sc-line{font-family:inherit;font-size:13px;font-weight:600;color:var(--ink2);background:#fff;border:1px solid var(--line);border-radius:999px;padding:10px 18px;cursor:pointer;transition:border-color .15s;flex:none}
.sc-line:hover{border-color:var(--ink2)}
.sc-spin{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:scSpin .7s linear infinite}
@keyframes scSpin{to{transform:rotate(360deg)}}
.sc-ok{text-align:center;padding:8px 0 0}
.sc-ok-ic{width:52px;height:52px;border-radius:50%;background:rgba(47,109,74,.1);display:grid;place-items:center;margin:0 auto 16px}
.sc-ok-ic svg{width:24px;height:24px;stroke:var(--green,#2f6d4a);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sc-ok h3{padding:0}
.sc-ok .sc-sub{margin:8px 0 0}
.sc-demo{font-size:11.5px;color:var(--t-faint);margin:-6px 0 14px}
/* gate inside Add funds */
.sc-gate{display:flex;gap:12px;margin:16px 0 0;padding:14px 15px;border-radius:14px;background:oklch(0.75 0.11 75 / .12);border:1px solid oklch(0.7 0.11 75 / .28)}
.sc-gate.red{background:oklch(0.62 0.14 25 / .07);border-color:oklch(0.62 0.14 25 / .22)}
.sc-gate.blue{background:oklch(0.62 0.08 255 / .08);border-color:oklch(0.62 0.08 255 / .22)}
.sc-gate>svg{width:20px;height:20px;flex:none;fill:none;stroke:#8a5f18;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}
.sc-gate.red>svg{stroke:oklch(0.55 0.14 25)}.sc-gate.blue>svg{stroke:oklch(0.5 0.1 255)}
.sc-gate b{display:block;font-size:13.5px;font-weight:700;color:var(--ink2);margin:0 0 3px}
.sc-gate p{margin:0;font-size:12.5px;line-height:1.55;color:var(--t-body);text-wrap:pretty}
.sc-gate .sc-gacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}
.sc-gate .sc-gacts button{font-family:inherit;font-size:12.5px;font-weight:700;border-radius:999px;padding:8px 14px;cursor:pointer}
.sc-gate .sc-gp{color:#fff;background:var(--ink2);border:0}
.sc-gate .sc-gs{color:var(--ink2);background:#fff;border:1px solid var(--line)}
/* verification box on the Funds page */
.sc-box{display:flex;align-items:flex-start;gap:16px;margin:22px 0 0;padding:20px 22px;border:1px solid var(--line);border-radius:18px;background:#fff}
.sc-box-ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;flex:none;background:var(--field)}
.sc-box-ic svg{width:21px;height:21px;fill:none;stroke:var(--ink2);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.sc-box-b{flex:1;min-width:0}
.sc-box-h{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;margin:0 0 4px}
.sc-box-h h3{font-family:"P22Mackinac",serif;font-weight:500;font-size:19px;letter-spacing:-.01em;margin:0;color:var(--ink2)}
.sc-box p{margin:0;font-size:13px;line-height:1.6;color:var(--t-body);max-width:68ch;text-wrap:pretty}
.sc-box p+p{margin-top:6px}
.sc-box .sc-why{font-weight:600;color:var(--ink2)}
.sc-box-a{display:flex;flex-wrap:wrap;gap:8px;flex:none;align-self:center}
.sc-box-a .sc-btn{flex:none;padding:11px 20px;font-size:13px}
.sc-meter{display:flex;align-items:center;gap:10px;margin:10px 0 0;font-size:12px;font-weight:600;color:var(--t-mute)}
.sc-meter i{flex:1;max-width:240px;height:6px;border-radius:9px;background:var(--field);overflow:hidden;position:relative}
.sc-meter i u{position:absolute;inset:0 auto 0 0;background:#c98a3a;border-radius:9px}
.sc-pill{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;border-radius:999px;padding:4px 10px;white-space:nowrap}
.sc-pill i{width:6px;height:6px;border-radius:50%;background:currentColor}
.sc-pill.need{color:#8a5f18;background:rgba(201,138,58,.14)}
.sc-pill.rev{color:oklch(0.45 0.1 255);background:oklch(0.62 0.1 255 / .12)}
.sc-pill.no{color:oklch(0.52 0.15 25);background:oklch(0.62 0.14 25 / .1)}
.sc-pill.ok{color:#2f6d4a;background:rgba(47,109,74,.09)}
.sc-box.need{border-color:oklch(0.7 0.11 75 / .45);background:linear-gradient(0deg,oklch(0.75 0.11 75 / .05),oklch(0.75 0.11 75 / .05)),#fff}
.sc-box.need .sc-box-ic{background:rgba(201,138,58,.14)}.sc-box.need .sc-box-ic svg{stroke:#8a5f18}
.sc-box.no{border-color:oklch(0.62 0.14 25 / .3)}
.sc-box.no .sc-box-ic{background:oklch(0.62 0.14 25 / .1)}.sc-box.no .sc-box-ic svg{stroke:oklch(0.52 0.15 25)}
.sc-box.rev .sc-box-ic{background:oklch(0.62 0.1 255 / .12)}.sc-box.rev .sc-box-ic svg{stroke:oklch(0.45 0.1 255)}
.sc-box.ok{padding:14px 18px;align-items:center}.sc-box.ok .sc-box-ic{width:34px;height:34px;background:rgba(47,109,74,.09)}.sc-box.ok .sc-box-ic svg{stroke:#2f6d4a;width:18px;height:18px}
.sc-box.ok h3{font-size:16px}
@media (max-width:640px){
.sc-mb{padding:0;align-items:flex-end}
.sc-md{width:100%;max-height:92dvh;border:0;border-radius:22px 22px 0 0;padding:12px 20px calc(24px + env(safe-area-inset-bottom));animation:scUp .3s cubic-bezier(.2,.8,.2,1);overscroll-behavior:contain}
.sc-md::before{content:"";display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto 14px}
@keyframes scUp{from{transform:translateY(40px);opacity:.6}to{transform:none;opacity:1}}
.sc-x{top:14px;right:14px;width:36px;height:36px}
.sc-md h3{font-size:22px;padding-right:44px}
.sc-in{font-size:16px;min-height:50px}
.sc-act{flex-direction:column-reverse;align-items:stretch}
.sc-act .sc-line,.sc-act .sc-btn{width:100%;min-height:50px;font-size:15px}
.sc-box{flex-direction:column;gap:12px;padding:18px}
.sc-box-a{align-self:stretch}.sc-box-a .sc-btn{flex:1;min-height:48px}
.sc-box.ok{flex-direction:row}
.sc-gate .sc-gacts button{min-height:42px;padding:10px 16px}
}
`;
function addCss(){if(document.getElementById('sc-css'))return;var st=document.createElement('style');st.id='sc-css';st.textContent=CSS;document.head.appendChild(st);}
addCss();
var mb,md,closeCb=null;
function ensure(){if(mb)return;mb=document.createElement('div');mb.className='sc-mb';mb.innerHTML='<div class="sc-md" role="dialog" aria-modal="true"></div>';document.body.appendChild(mb);md=mb.firstChild;
 mb.addEventListener('click',function(e){if(e.target===mb)close();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mb.classList.contains('on')){e.stopImmediatePropagation();close();}},true);}
function open(html){ensure();md.innerHTML='<button class="sc-x" type="button" aria-label="Close">'+IC.x+'</button>'+html;mb.classList.add('on');md.querySelector('.sc-x').onclick=close;md.scrollTop=0;}
function close(){if(!mb)return;mb.classList.remove('on');var f=closeCb;closeCb=null;if(f)f();}
function q(s){return md.querySelector(s);}

function card(){return S.card;}
function cardText(){return S.card?S.card.b+' \u00b7\u00b7\u00b7\u00b7 '+S.card.l:'';}
function brandOf(d){return /^4/.test(d)?'Visa':/^(5[1-5]|2[2-7])/.test(d)?'Mastercard':/^3[47]/.test(d)?'Amex':'Card';}
function luhn(d){var s=0,alt=false;for(var i=d.length-1;i>=0;i--){var n=+d[i];if(alt){n*=2;if(n>9)n-=9;}s+=n;alt=!alt;}return s%10===0;}
function pmHTML(withBtn){var c=S.card;
 if(!c)return '<div class="sc-pm none"><span class="sc-pm-ic">'+IC.card+'</span><span class="sc-pm-id"><b>No card on file</b><span>Add one to pay when your wallet doesn\u2019t cover it</span></span>'+(withBtn?'<button class="sc-line" type="button" data-sc="card">Add card</button>':'')+'</div>';
 return '<div class="sc-pm"><span class="sc-pm-ic">'+esc(c.b==='Mastercard'?'MC':c.b)+'</span><span class="sc-pm-id"><b>'+esc(cardText())+'</b><span>'+esc(c.n)+' \u00b7 exp '+esc(c.e)+'</span></span>'+(withBtn?'<button class="sc-line" type="button" data-sc="card">Change</button>':'<span class="sc-tag">Card on file</span>')+'</div>';}

/* ---- card on file ---- */
function cardModal(cb,startForm){
 closeCb=null;
 function view(){
  open('<h3>Card on file</h3><p class="sc-sub">We charge this card when your wallet doesn\u2019t cover an Add funds payment. Payments are processed by Stripe.</p>'
   +pmHTML(false)
   +'<div class="sc-note">'+IC.lock+'Card details go straight to Stripe. theColosseum never sees or stores your full card number.</div>'
   +'<div class="sc-act"><button class="sc-btn" type="button" id="scChg">'+(S.card?'Change card':'Add card')+'</button><button class="sc-line" type="button" id="scDone">Close</button></div>');
  q('#scChg').onclick=form;q('#scDone').onclick=close;
 }
 function form(){
  open('<h3>'+(S.card?'Change card':'Add a card')+'</h3><p class="sc-sub">'+(S.card?'The new card replaces '+esc(cardText())+' for future payments.':'Add a company card to pay for Add funds when your wallet is short.')+'</p>'
   +'<div class="sc-fld"><label class="sc-lbl" for="scNm">Name on card</label><input class="sc-in" id="scNm" autocomplete="cc-name" value="'+esc(S.card?S.card.n:'NimbusLab GmbH')+'" /></div>'
   +'<div class="sc-fld"><label class="sc-lbl" for="scNo">Card number</label><input class="sc-in num" id="scNo" inputmode="numeric" autocomplete="cc-number" placeholder="1234 1234 1234 1234" maxlength="23" /></div>'
   +'<div class="sc-row"><div class="sc-fld"><label class="sc-lbl" for="scEx">Expiry</label><input class="sc-in num" id="scEx" inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY" maxlength="7" /></div>'
   +'<div class="sc-fld"><label class="sc-lbl" for="scCv">Security code</label><input class="sc-in num" id="scCv" inputmode="numeric" autocomplete="cc-csc" placeholder="CVC" maxlength="4" /></div></div>'
   +'<p class="sc-err" id="scErr" role="alert"></p><p class="sc-demo">Prototype: try 4242 4242 4242 4242 or 5555 5555 5555 4444 with any future date.</p>'
   +'<div class="sc-note" style="margin-top:4px">'+IC.lock+'Secured by Stripe. Your bank may ask you to confirm the card.</div>'
   +'<div class="sc-act"><button class="sc-btn" type="button" id="scSave">Save card</button><button class="sc-line" type="button" id="scBack">Cancel</button></div>');
  var no=q('#scNo'),ex=q('#scEx'),cv=q('#scCv'),nm=q('#scNm'),er=q('#scErr');
  no.oninput=function(){var d=no.value.replace(/\D/g,'').slice(0,19);no.value=d.replace(/(.{4})/g,'$1 ').trim();no.classList.remove('bad');er.textContent='';};
  ex.oninput=function(e){var d=ex.value.replace(/\D/g,'').slice(0,4);ex.value=d.length>2?d.slice(0,2)+' / '+d.slice(2):d;ex.classList.remove('bad');er.textContent='';};
  cv.oninput=function(){cv.value=cv.value.replace(/\D/g,'').slice(0,4);cv.classList.remove('bad');er.textContent='';};
  q('#scBack').onclick=function(){if(startForm)close();else view();};
  setTimeout(function(){no.focus();},40);
  q('#scSave').onclick=function(){
   var d=no.value.replace(/\D/g,''),e=ex.value.replace(/\D/g,''),c=cv.value;
   function bad(el,t){el.classList.add('bad');er.textContent=t;el.focus();}
   if(!nm.value.trim())return bad(nm,'Enter the name on the card.');
   if(d.length<13||!luhn(d))return bad(no,'That card number isn\u2019t valid. Check it and try again.');
   var mm=+e.slice(0,2),yy=+e.slice(2,4),now=new Date(),cy=now.getFullYear()%100,cm=now.getMonth()+1;
   if(e.length!==4||mm<1||mm>12)return bad(ex,'Enter the expiry as MM / YY.');
   if(yy<cy||(yy===cy&&mm<cm))return bad(ex,'This card has expired.');
   if(c.length<3)return bad(cv,'Enter the 3 or 4-digit security code.');
   var b=q('#scSave');b.disabled=true;b.innerHTML='<span class="sc-spin"></span>Saving\u2026';
   setTimeout(function(){
    S.card={b:brandOf(d),l:d.slice(-4),e:e.slice(0,2)+'/'+e.slice(2),n:nm.value.trim()};emit();
    closeCb=cb||null;
    open('<div class="sc-ok"><div class="sc-ok-ic">'+IC.check+'</div><h3>Card saved</h3><p class="sc-sub">'+esc(cardText())+' is now your card on file. We\u2019ll use it whenever your wallet doesn\u2019t cover a payment.</p><div class="sc-act" style="justify-content:center"><button class="sc-btn" type="button" id="scOk">Done</button></div></div>');
    q('#scOk').onclick=close;
   },900);
  };
 }
 if(startForm)form();else view();
}

/* ---- business verification ---- */
var COUNTRIES=['Germany','United States','United Kingdom','Canada','Switzerland','France','Netherlands','Spain','Italy','Ireland','Portugal','Sweden','Poland','Austria','Belgium'];
function bizModal(cb){
 closeCb=null;
 open('<h3>Verify your business</h3><p class="sc-sub">Your card payments have passed '+money(LIMIT)+', so Stripe, our payments partner, needs to confirm who NimbusLab is. You only do this once.</p>'
  +(S.biz==='rejected'?'<div class="sc-gate red" style="margin:0 0 18px">'+IC.alert+'<div><b>Last check wasn\u2019t approved</b><p>'+esc(REASON)+'</p></div></div>':'')
  +'<div class="sc-fld"><label class="sc-lbl" for="bvName">Legal business name</label><input class="sc-in" id="bvName" value="NimbusLab GmbH" autocomplete="organization" /></div>'
  +'<div class="sc-row"><div class="sc-fld"><label class="sc-lbl" for="bvCty">Country of registration</label><select class="sc-in" id="bvCty">'+COUNTRIES.map(function(c){return '<option'+(c==='Germany'?' selected':'')+'>'+c+'</option>';}).join('')+'</select></div>'
  +'<div class="sc-fld"><label class="sc-lbl" for="bvReg">Registration number</label><input class="sc-in" id="bvReg" placeholder="e.g. HRB 123456" /></div></div>'
  +'<div class="sc-fld"><label class="sc-lbl" for="bvAddr">Registered address</label><input class="sc-in" id="bvAddr" value="Torstra\u00dfe 92, 10119 Berlin" autocomplete="street-address" /></div>'
  +'<div class="sc-row"><div class="sc-fld"><label class="sc-lbl" for="bvRep">Your full name</label><input class="sc-in" id="bvRep" value="Sofia Marin" autocomplete="name" /></div>'
  +'<div class="sc-fld"><label class="sc-lbl" for="bvRole">Your role</label><select class="sc-in" id="bvRole"><option>Director</option><option>Owner</option><option>Executive</option><option>Authorised signatory</option></select></div></div>'
  +'<p class="sc-err" id="bvErr" role="alert"></p>'
  +'<div class="sc-note" style="margin-top:2px">'+IC.lock+'Shared only with Stripe to meet card payment rules. Checks usually take 1\u20132 business days.</div>'
  +'<div class="sc-act"><button class="sc-btn" type="button" id="bvGo">Send for review</button><button class="sc-line" type="button" id="bvNo">Cancel</button></div>');
 q('#bvNo').onclick=close;
 q('#bvGo').onclick=function(){
  var er=q('#bvErr'),miss=['#bvName','#bvReg','#bvAddr','#bvRep'].filter(function(s){var el=q(s);var bad=!el.value.trim();el.classList.toggle('bad',bad);return bad;});
  if(miss.length){er.textContent='Fill in every field to continue.';q(miss[0]).focus();return;}
  var b=q('#bvGo');b.disabled=true;b.innerHTML='<span class="sc-spin"></span>Sending\u2026';
  setTimeout(function(){S.biz='review';S.tries=(S.tries||0)+1;emit();closeCb=cb||null;
   open('<div class="sc-ok"><div class="sc-ok-ic">'+IC.check+'</div><h3>Sent for review</h3><p class="sc-sub">Stripe is checking NimbusLab\u2019s details, usually within 1\u20132 business days. Until then you can still add up to '+money(Math.max(0,LIMIT-S.paid))+' by card, and wallet funds work as normal.</p><div class="sc-act" style="justify-content:center"><button class="sc-btn" type="button" id="bvOk">Done</button></div></div>');
   q('#bvOk').onclick=close;},900);
 };
 setTimeout(function(){var r=q('#bvReg');if(r)r.focus();},40);
}

/* ---- gate shown inside Add funds / funding ---- */
function gate(charge){
 charge=Math.max(0,Math.round(charge||0));
 if(charge<=0)return '';
 if(!S.card)return '<div class="sc-gate blue">'+IC.card+'<div><b>Add a card to continue</b><p>Your wallet doesn\u2019t cover this, so the rest goes on a card. There\u2019s no card on file yet.</p><div class="sc-gacts"><button type="button" class="sc-gp" data-sc="card-add">Add card</button></div></div></div>';
 if(S.biz==='verified'||S.paid+charge<=LIMIT)return '';
 var room=Math.max(0,LIMIT-S.paid),sofar=money(S.paid);
 var lower=room>0?' You can still pay up to <b style="display:inline">'+money(room)+'</b> by card without it.':'';
 if(S.biz==='review')return '<div class="sc-gate blue">'+IC.clock+'<div><b>Business verification in review</b><p>Card payments above '+money(LIMIT)+' unlock once Stripe approves NimbusLab ('+sofar+' paid by card so far).'+lower+'</p>'+(room>0?'<div class="sc-gacts"><button type="button" class="sc-gs" data-sc="lower" data-v="'+room+'">Use '+money(room)+'</button></div>':'')+'</div></div>';
 if(S.biz==='rejected')return '<div class="sc-gate red">'+IC.alert+'<div><b>Business verification not approved</b><p>'+esc(REASON)+' Update your details to make card payments above '+money(LIMIT)+'.'+lower+'</p><div class="sc-gacts"><button type="button" class="sc-gp" data-sc="verify">Update details</button>'+(room>0?'<button type="button" class="sc-gs" data-sc="lower" data-v="'+room+'">Use '+money(room)+'</button>':'')+'</div></div></div>';
 return '<div class="sc-gate">'+IC.shield+'<div><b>Verify your business to continue</b><p>This payment takes your card payments past '+money(LIMIT)+' ('+sofar+' so far). Stripe needs to verify NimbusLab first. It takes a few minutes.'+lower+'</p><div class="sc-gacts"><button type="button" class="sc-gp" data-sc="verify">Verify business</button>'+(room>0?'<button type="button" class="sc-gs" data-sc="lower" data-v="'+room+'">Use '+money(room)+'</button>':'')+'</div></div></div>';
}
function blocked(charge){return gate(charge)!=='';}
/* wire the buttons a host dialog renders from gate()/pmHTML(); host passes refresh() and setAmount(v) */
function bind(root,refresh,setAmount){
 root.addEventListener('click',function(e){var b=e.target.closest('[data-sc]');if(!b||!root.contains(b))return;var a=b.getAttribute('data-sc');
  if(a==='card'||a==='card-add')cardModal(refresh,a==='card-add'||!S.card);
  else if(a==='verify')bizModal(refresh);
  else if(a==='lower'&&setAmount)setAmount(+b.getAttribute('data-v'));
 });
}

/* ---- box on the Funds page ---- */
function box(el){
 if(!el)return;
 var over=S.paid>LIMIT,st=S.biz,show=over||st==='review'||st==='rejected';
 if(!show){el.innerHTML='';el.hidden=true;return;}
 el.hidden=false;var pct=Math.min(100,Math.round(S.paid/LIMIT*100)),h;
 if(st==='verified')h='<div class="sc-box ok"><span class="sc-box-ic">'+IC.check+'</span><div class="sc-box-b"><div class="sc-box-h"><h3>Business verified</h3><span class="sc-pill ok"><i></i>Verified by Stripe</span></div><p>NimbusLab GmbH is verified, so there\u2019s no limit on card payments.</p></div></div>';
 else if(st==='review')h='<div class="sc-box rev"><span class="sc-box-ic">'+IC.clock+'</span><div class="sc-box-b"><div class="sc-box-h"><h3>Business verification</h3><span class="sc-pill rev"><i></i>In review</span></div><p>Stripe is checking the details you sent, usually within 1\u20132 business days. We\u2019ll email you when it\u2019s done.</p><p>Until then, card payments stop at '+money(LIMIT)+' in total ('+money(S.paid)+' so far). Wallet funds and escrow work as normal.</p></div></div>';
 else if(st==='rejected')h='<div class="sc-box no"><span class="sc-box-ic">'+IC.alert+'</span><div class="sc-box-b"><div class="sc-box-h"><h3>Business verification</h3><span class="sc-pill no"><i></i>Not approved</span></div><p class="sc-why">'+esc(REASON)+'</p><p>Update your details and we\u2019ll send them to Stripe again. Card payments above '+money(LIMIT)+' stay paused until then.</p></div><div class="sc-box-a"><button class="sc-btn" type="button" data-sc="verify">Update details</button></div></div>';
 else h='<div class="sc-box need"><span class="sc-box-ic">'+IC.shield+'</span><div class="sc-box-b"><div class="sc-box-h"><h3>Verify your business</h3><span class="sc-pill need"><i></i>Needed for card payments</span></div><p>Your card payments have passed '+money(LIMIT)+', so Stripe, our payments partner, needs to verify NimbusLab before you can pay by card again. Wallet funds and escrow keep working.</p><div class="sc-meter"><i><u style="width:'+pct+'%"></u></i>'+money(S.paid)+' paid by card</div></div><div class="sc-box-a"><button class="sc-btn" type="button" data-sc="verify">Verify business</button></div></div>';
 el.innerHTML=h;
 if(!el.__b){el.__b=1;bind(el,function(){});}
}
function charged(v){v=Math.max(0,Math.round(v||0));if(v){S.paid+=v;emit();}}

/* ---- review tweaks ---- */
function tw(){
 if(!window.TCTweaks||tw.done)return;tw.done=1;
 TCTweaks.register({id:'costripe',title:'Stripe payments',controls:[
  {key:'ver',label:'Business verification',def:'none',options:[['none','Not started'],['review','In review'],['rejected','Not approved'],['verified','Verified']]},
  {key:'paid',label:'Card payments so far',def:'under',options:[['under','$3,000 (under $5,000)'],['over','$5,240 (over $5,000)']]},
  {key:'card',label:'Card on file',def:'visa',options:[['visa','Visa \u00b7\u00b7\u00b7\u00b7 4242'],['none','No card']]}
 ],apply:function(s){var sig=s.ver+'|'+s.paid+'|'+s.card,last;try{last=localStorage.getItem(TWK);}catch(e){}
  if(last===sig)return;try{localStorage.setItem(TWK,sig);}catch(e){}
  S.biz=s.ver;S.paid=s.paid==='over'?5240:3000;S.card=s.card==='none'?null:JSON.parse(JSON.stringify(DEF.card));emit();}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tw);else setTimeout(tw,0);

window.TCStripe={LIMIT:LIMIT,card:card,cardText:cardText,pmHTML:pmHTML,paid:function(){return S.paid;},biz:function(){return S.biz;},gate:gate,blocked:blocked,bind:bind,cardModal:cardModal,bizModal:bizModal,box:box,charged:charged,on:function(f){subs.push(f);},money:money};
})();

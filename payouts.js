/* Candidate Settings → Payouts on Stripe: payout details, Connect with Stripe (one-time link), status states, earnings. */
(function(){
var sec=document.getElementById('paySec');if(!sec)return;
var KEY='tc-cand-payout-v1',TWK='tc-cand-payout-tw',LINK_MS=5*60*1000;
var SUP={'United States':'USD','United Kingdom':'GBP','Canada':'CAD','Switzerland':'CHF','Germany':'EUR','France':'EUR'};
var BLOCK=['Belarus','Cuba','Iran','North Korea','Russia','Syria'];
var COUNTRIES=['Argentina','Australia','Austria','Belarus','Belgium','Brazil','Canada','China','Cuba','Denmark','Egypt','Finland','France','Germany','Ghana','Greece','India','Indonesia','Iran','Ireland','Israel','Italy','Japan','Kenya','Mexico','Netherlands','New Zealand','Nigeria','North Korea','Norway','Pakistan','Philippines','Poland','Portugal','Russia','Saudi Arabia','Singapore','South Africa','South Korea','Spain','Sweden','Switzerland','Syria','Turkey','Ukraine','United Arab Emirates','United Kingdom','United States','Vietnam'];
var REASON='The name on your ID doesn\u2019t match the name in your payout details.';
var EARN=[
 {a:1800,c:'Exactly-once delivery for the billing queue',p:'1st',rel:'',paid:'',s:'Under review',dis:'D-322'},
 {a:1500,c:'Cut p99 latency on the scheduler',p:'1st',rel:'22 Dec 2026',paid:'',s:'Pending'},
 {a:300,c:'Design a multi-tenant rate limiter',p:'Finalist',rel:'28 Apr 2026',paid:'',s:'Failed',n:'Your bank rejected the transfer. Check your bank details on Stripe and we\u2019ll retry.'},
 {a:900,c:'Trace a race condition in the scheduler',p:'1st',rel:'20 Feb 2026',paid:'23 Feb 2026',s:'Paid'},
 {a:250,c:'Leader election under network partition',p:'Joint 1st',rel:'30 Sep 2025',paid:'02 Oct 2025',s:'Returned',n:'Your bank sent this payment back. We\u2019ll pay it again once Stripe has your updated bank details.'},
 {a:450,c:'Event dedup bounty',p:'2nd',rel:'30 Apr 2025',paid:'02 May 2025',s:'Paid'},
 {a:600,c:'Schema migration without downtime',p:'2nd',rel:'',paid:'',s:'Under review',dis:'D-305'}
];
var P;try{P=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!P||typeof P!=='object')P={det:null,st:'none',ref:0,exp:0,out:'ready'};
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
var ui={edit:!P.det,err:{},msg:'',disc:false};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function money(n){return '$'+n.toLocaleString('en-US');}
var I={
 ext:'<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
 check:'<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 alert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>',
 link:'<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
 help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9"/><path d="M12 17.2h.01"/></svg>',
 bank:'<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 21h18"/></svg>'
};
var CSS=`
.po-intro{margin:0 0 18px}
.po-steps{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.po-step{display:grid;grid-template-columns:30px minmax(0,1fr);gap:14px;border:1px solid var(--line);border-radius:16px;padding:18px 20px}
.po-n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;background:var(--field);color:var(--ink2)}
.po-step.done .po-n{background:#2f6d4a;color:#fff}.po-step.done .po-n svg{width:15px;height:15px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.po-step.cur .po-n{background:var(--ink2);color:#fff}
.po-step.lock{background:#fbfaf8}.po-step.lock .po-n{color:var(--t-faint)}
.po-h{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:30px}
.po-h b{font-size:15px;font-weight:700;color:var(--ink2)}
.po-h .st-link{flex:none}
.po-sum{font-size:13px;line-height:1.55;color:var(--t-body);margin:4px 0 0}
.po-b .st-p{margin:4px 0 14px}
.po-form{display:grid;gap:14px;margin:12px 0 0}
.po-r3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
select.st-in{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a8a86' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;background-size:14px;padding-right:40px;cursor:pointer}
.po-fe{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:0}
.po-ce{display:flex;gap:10px;padding:12px 14px;border-radius:13px;font-size:12.5px;line-height:1.55;color:var(--t-body)}
.po-ce svg{width:17px;height:17px;flex:none;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}
.po-ce b{display:block;color:var(--ink2);font-size:13px;margin:0 0 2px}
.po-ce.warn{background:oklch(0.75 0.11 75 / .12);border:1px solid oklch(0.7 0.11 75 / .28)}.po-ce.warn svg{stroke:#8a5f18}
.po-ce.red{background:oklch(0.62 0.14 25 / .07);border:1px solid oklch(0.62 0.14 25 / .22)}.po-ce.red svg{stroke:oklch(0.55 0.14 25)}
.po-st{border-radius:14px;padding:16px 16px 16px 16px;display:flex;gap:12px;margin:10px 0 0;background:var(--field)}
.po-st>svg{width:20px;height:20px;flex:none;fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}
.po-st b{display:block;font-size:14px;font-weight:700;color:var(--ink2);margin:0 0 3px}
.po-st p{margin:0;font-size:13px;line-height:1.55;color:var(--t-body);text-wrap:pretty}
.po-st p+p{margin-top:6px}
.po-st .st-acts{margin-top:12px}
.po-st.blue{background:oklch(0.62 0.08 255 / .08)}.po-st.blue>svg{stroke:oklch(0.5 0.1 255)}
.po-st.red{background:oklch(0.62 0.14 25 / .07)}.po-st.red>svg{stroke:oklch(0.55 0.14 25)}
.po-st.amber{background:oklch(0.75 0.11 75 / .12)}.po-st.amber>svg{stroke:#8a5f18}
.po-st.green{background:rgba(47,109,74,.07)}.po-st.green>svg{stroke:#2f6d4a}
.po-why{font-weight:600;color:var(--ink2)!important}
.po-tries{display:inline-block;margin-top:6px;font-size:11.5px;font-weight:700;color:oklch(0.52 0.15 25)}
.po-timer{font-variant-numeric:tabular-nums;font-weight:700;color:var(--ink2)}
.po-demo{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:12px 0 0;padding:10px 12px;border:1px dashed #d6d3cc;border-radius:12px;font-size:12px;color:var(--t-mute)}
.po-demo b{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--t-faint)}
.po-demo button{font:inherit;font-size:12px;font-weight:700;color:var(--ink2);background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 12px;cursor:pointer}
.po-demo button:hover{border-color:var(--ink2)}
.po-spin{width:18px;height:18px;flex:none;border-radius:50%;border:2.2px solid oklch(0.62 0.08 255 / .25);border-top-color:oklch(0.5 0.1 255);animation:stSpin .7s linear infinite;margin-top:1px}
.po-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0 0}
.po-bank{display:flex;align-items:center;gap:10px;margin:12px 0 0;font-size:12.5px;line-height:1.5;color:var(--t-mute)}
.po-bank svg{width:17px;height:17px;flex:none;fill:none;stroke:var(--t-mute);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.po-conf{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 16px;margin:14px 0 0;padding:12px 14px;border-radius:12px;background:oklch(0.6 0.13 25 / .06);font-size:13px;line-height:1.5;color:var(--t-body)}
.po-conf>div{display:flex;gap:8px}
.st-badge.chk{color:oklch(0.45 0.1 255);background:oklch(0.62 0.1 255 / .1)}
.st-badge.red{color:oklch(0.52 0.15 25);background:oklch(0.62 0.14 25 / .09)}
.st-badge.amb{color:#8a5f18;background:rgba(201,138,58,.13)}
.po-earn{margin:24px 0 0}
.po-eh{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 10px}
.po-eh h3{font-size:15px;font-weight:700;color:var(--ink2);margin:0}
.po-eh span{font-size:12.5px;font-weight:600;color:var(--t-faint)}
.po-tbl{border:1px solid var(--line);border-radius:14px;overflow:hidden}
.po-tr{display:grid;grid-template-columns:minmax(0,1fr) 84px 132px;align-items:start;gap:14px;padding:13px 16px;font-size:13px;color:var(--t-body)}
.po-tr+.po-tr{border-top:1px solid var(--line)}
.po-tr.hd{background:#fbfaf8;font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;font-weight:700;color:var(--t-faint);padding:10px 16px;align-items:center}
.po-r{text-align:right}
.po-amt{font-weight:700;color:var(--ink2);font-variant-numeric:tabular-nums;text-align:right;font-size:14px}
.po-ch{min-width:0}
.po-ch b{display:block;font-weight:600;color:var(--ink2);line-height:1.35}
.po-meta{display:block;font-size:12px;color:var(--t-mute);margin-top:3px;font-variant-numeric:tabular-nums}
.po-ch em{display:block;font-style:normal;font-size:12px;color:var(--t-body);margin-top:6px;line-height:1.45;padding-left:9px;border-left:2px solid var(--line)}
.po-tag{display:inline-flex;align-items:center;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;white-space:nowrap;justify-self:start}
.po-tag.Pending{color:#8a5f18;background:rgba(201,138,58,.14)}
.po-tag.Paid{color:#2f6d4a;background:rgba(47,109,74,.09)}
.po-tag.Failed{color:oklch(0.52 0.15 25);background:oklch(0.62 0.14 25 / .1)}
.po-tag.Returned{color:oklch(0.45 0.1 255);background:oklch(0.62 0.1 255 / .12)}
.po-tag.Underreview{color:#8a5f18;background:rgba(201,138,58,.16)}.po-tag.Returnedtocompany{color:var(--t-body);background:var(--field)}.po-tag.Split{color:oklch(0.45 0.1 300);background:oklch(0.6 0.1 300 / .12)}
.po-dis{display:block;margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(201,138,58,.1);font-size:12.5px;line-height:1.5;color:var(--t-body)}
.po-dis.done{background:var(--field)}
.po-dis b{display:block;font-size:12.5px;color:var(--ink2)}.po-dis span{display:block;margin-top:3px}.po-dis em{display:block;font-style:normal;font-size:11.5px;font-weight:700;color:#8a5f18;margin-top:4px}
.po-dis a{display:inline-block;margin-top:6px;font-weight:700;color:var(--ink2);text-decoration:underline;text-underline-offset:2px}
.po-dis a.po-dbtn{text-decoration:none;background:var(--ink2);color:#fff;border-radius:999px;padding:7px 14px}.po-dis a.po-dbtn:hover{background:var(--blue);color:#fff}
@media (max-width:640px){
.po-step{grid-template-columns:minmax(0,1fr);padding:16px;gap:10px}
.po-step .po-n{display:none}
.po-h b::before{content:attr(data-n);display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--field);font-size:12px;margin-right:10px;vertical-align:1px}
.po-step.done .po-h b::before{background:#2f6d4a;color:#fff}.po-step.cur .po-h b::before{background:var(--ink2);color:#fff}
.po-r3{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.po-r3>:first-child{grid-column:1/-1}
.po-grid{grid-template-columns:minmax(0,1fr)}
.po-st{padding:14px}
.po-st .st-acts .st-btn{flex:1;justify-content:center;min-height:46px}
.po-tr.hd{display:none}
.po-tr{grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;padding:14px 16px}
.po-tr .po-ch{grid-column:1;grid-row:1/3}
.po-tr .po-tag{grid-column:2;grid-row:1;justify-self:end}
.po-tr .po-amt{grid-column:2;grid-row:2;font-size:15px}
}
`;
var st=document.createElement('style');st.id='po-css';st.textContent=CSS;document.head.appendChild(st);

function badge(){var s=P.st,map={none:['Not started',''],link:['In progress','amb'],expired:['In progress','amb'],returning:['Checking\u2026','chk'],checking:['Stripe is checking','chk'],ready:['Ready to be paid','on'],rejected:['Not approved','red'],support:['Contact support','red']};
 var m=!P.det&&s==='none'?['Not started','']:map[s]||map.none;return '<span class="st-badge '+m[1]+'" id="payBadge"><i></i><span>'+m[0]+'</span></span>';}
function opt(list,cur,ph){return '<option value="">'+ph+'</option>'+list.map(function(c){return '<option'+(c===cur?' selected':'')+'>'+esc(c)+'</option>';}).join('');}
function countryErr(c){if(!c)return '';
 if(BLOCK.indexOf(c)>=0)return '<div class="po-ce red">'+I.alert+'<div><b>We can\u2019t pay out to '+esc(c)+'</b>Sanctions rules stop theColosseum and Stripe from sending payouts to people living in '+esc(c)+'.</div></div>';
 if(!SUP[c])return '<div class="po-ce warn">'+I.alert+'<div><b>Payouts aren\u2019t available in '+esc(c)+' yet</b>Right now we can pay winners living in the US, UK, Canada, Switzerland, Germany and France. You can still compete; we\u2019ll email you when '+esc(c)+' is added.</div></div>';
 return '';}
function detForm(){var d=P.tmp||P.det||{fn:'Marcus',ln:'Vela'},e=ui.err;
 function fld(id,lbl,inner,cls){return '<div class="st-fld'+(cls?' '+cls:'')+'"><label class="st-lbl" for="po'+id+'">'+lbl+'</label>'+inner+(e[id]?'<p class="po-fe">'+esc(e[id])+'</p>':'')+'</div>';}
 function inp(id,v,ph,ac){return '<input class="st-in'+(e[id]?' bad':'')+'" id="po'+id+'" value="'+esc(v||'')+'" placeholder="'+(ph||'')+'"'+(ac?' autocomplete="'+ac+'"':'')+' />';}
 return '<form class="po-form" id="poForm" novalidate>'
  +'<div class="st-row2">'+fld('fn','First name',inp('fn',d.fn,'','given-name'))+fld('ln','Last name',inp('ln',d.ln,'','family-name'))+'</div>'
  +'<p class="st-hint" style="margin-top:-6px">Use your name exactly as it appears on your ID. Stripe checks it.</p>'
  +'<div class="st-row2">'+fld('dob','Date of birth','<input class="st-in'+(e.dob?' bad':'')+'" id="podob" type="date" value="'+esc(d.dob||'')+'" max="2008-12-31" autocomplete="bday" />')
  +fld('nat','Nationality','<select class="st-in'+(e.nat?' bad':'')+'" id="ponat">'+opt(COUNTRIES,d.nat,'Choose nationality')+'</select>')+'</div>'
  +fld('res','Country of residence','<select class="st-in'+(e.res?' bad':'')+'" id="pores">'+opt(COUNTRIES,d.res,'Choose country')+'</select>')
  +'<div id="poCe">'+countryErr(d.res)+'</div>'
  +fld('a1','Address',inp('a1',d.a1,'Street and number','address-line1'))
  +inp('a2',d.a2,'Apartment, floor (optional)','address-line2').replace('class="st-in"','class="st-in" style="margin-top:-4px"')
  +'<div class="st-row2">'+fld('city','City',inp('city',d.city,'','address-level2'))+fld('pc','Postcode',inp('pc',d.pc,'','postal-code'))+'</div>'
  +'<p class="st-msg'+(ui.msg?' err':'')+'" id="poMsg">'+esc(ui.msg)+'</p>'
  +'<div class="st-acts" style="margin-top:0"><button class="st-btn" type="submit">Save payout details</button>'+(P.det?'<button class="st-link" type="button" data-po="cancelEdit">Cancel</button>':'')+'</div></form>';}
function fmtDob(v){if(!v)return '';var p=v.split('-');var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return (+p[2])+' '+M[+p[1]-1]+' '+p[0];}
function left(){return Math.max(0,P.exp-Date.now());}
function mmss(ms){var s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
function demo(inner){return '<div class="po-demo"><b>Prototype</b>'+inner+'</div>';}
function stripeBody(){
 var s=P.st;
 if(!P.det)return '<div class="po-st">'+I.alert+'<div><b>Add your payout details first</b><p>Stripe needs your name, date of birth and address from step 1 before it can set up your account.</p><div class="st-acts"><button class="st-btn" type="button" disabled>Continue with Stripe</button></div></div></div>';
 if(s==='none')return '<p class="st-p">Stripe asks for your ID and your bank account on its own secure page. It takes about 5 minutes, and you only do it once.</p><div class="st-acts"><button class="st-btn" type="button" data-po="go">'+I.ext+'Continue with Stripe</button></div>';
 if(s==='link')return '<div class="po-st blue">'+I.link+'<div><b>Finish setting up on Stripe</b><p>We opened Stripe\u2019s onboarding in a new step. Come back here when you\u2019re done.</p><p>This link works once and expires in <span class="po-timer" id="poTimer">'+mmss(left())+'</span>. Pressing the button again makes a new one.</p><div class="st-acts"><button class="st-btn" type="button" data-po="go">'+I.ext+'Open Stripe again</button></div></div></div>'
  +demo('Stripe\u2019s own page isn\u2019t part of this design.<button type="button" data-po="back">Come back from Stripe</button><button type="button" data-po="expire">Let the link expire</button>');
 if(s==='expired')return '<div class="po-st amber">'+I.clock+'<div><b>Your Stripe link expired</b><p>For your security, each link works once and only for a few minutes. Get a new one to carry on where you left off.</p><div class="st-acts"><button class="st-btn" type="button" data-po="go">'+I.ext+'Continue with Stripe again</button></div></div></div>';
 if(s==='returning')return '<div class="po-st blue"><span class="po-spin" aria-hidden="true"></span><div><b>Checking your account\u2026</b><p>Getting your status from Stripe. This only takes a moment.</p></div></div>';
 if(s==='checking')return '<div class="po-st blue">'+I.clock+'<div><b>Stripe is checking your details</b><p>Usually a few minutes, sometimes up to 2 business days. We\u2019ll email you as soon as you\u2019re ready to be paid. Rewards you win in the meantime wait safely in escrow.</p><div class="st-acts"><button class="st-btn ghost" type="button" data-po="recheck">Check again</button></div></div></div>';
 if(s==='ready'){var cur=SUP[P.det.res]||'EUR';
  return '<div class="po-st green">'+I.check+'<div><b>Ready to be paid</b><p>Rewards you win are sent to your Stripe account automatically, then on to your bank.</p></div></div>'
  +'<div class="po-grid"><div class="st-kv"><span class="k">Stripe account</span><span class="v">acct_\u2022\u2022\u2022\u20224821</span></div><div class="st-kv"><span class="k">Payout currency</span><span class="v">'+cur+'</span></div><div class="st-kv"><span class="k">Payout schedule</span><span class="v">Daily, 2 business days</span></div><div class="st-kv"><span class="k">Paid to</span><span class="v">'+esc(P.det.fn+' '+P.det.ln)+'</span></div></div>'
  +'<p class="po-bank">'+I.bank+'Stripe holds your bank account. To add or change it, open your Stripe dashboard.</p>'
  +(ui.disc?'<div class="po-conf"><span>Disconnect Stripe? You won\u2019t be paid until you connect again. Rewards you win stay in escrow.</span><div><button class="st-btn ghost" type="button" data-po="discNo">Cancel</button><button class="st-btn danger" type="button" data-po="discYes">Disconnect</button></div></div>'
   :'<div class="st-acts" style="margin-top:14px"><button class="st-btn ghost" type="button">'+I.ext+'Open Stripe dashboard</button><button class="st-btn danger" type="button" data-po="disc">Disconnect</button></div>');}
 if(s==='rejected')return '<div class="po-st red">'+I.alert+'<div><b>Not approved</b><p class="po-why">'+esc(REASON)+'</p><p>Check your payout details match your ID, then try Stripe again.</p><span class="po-tries">Attempt '+P.ref+' of 3</span><div class="st-acts"><button class="st-btn" type="button" data-po="go">'+I.ext+'Try again with Stripe</button><button class="st-link" type="button" data-po="edit">Edit payout details</button></div></div></div>';
 if(s==='support')return '<div class="po-st red">'+I.help+'<div><b>Contact support</b><p>Stripe couldn\u2019t approve your account after 3 tries, so we\u2019ve paused new attempts. Our team will look at it with you and get you paid.</p><div class="st-acts"><a class="st-btn" href="Candidate - Help.html#contact" style="text-decoration:none">Contact support</a></div></div></div>';
 return '';}
function disInfo(r){if(!r.dis||!window.TCDisputes)return null;var d=TCDisputes.get(r.dis);if(!d||!TCDisputes.visible(d,'candidate'))return null;var Q=TCDisputes.qsFor(d,'candidate');return {d:d,q:Q.filter(function(q){return !q.replies.length;})[0]};}
function dm(t){return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function earnings(){var ready=P.st==='ready';
 return '<div class="po-earn" id="earnings"><div class="po-eh"><h3>Earnings</h3><span>'+money(EARN.reduce(function(t,r){return t+(r.s==='Paid'?r.a:0);},0))+' paid out</span></div><div class="po-tbl"><div class="po-tr hd"><span>Challenge</span><span class="po-r">Amount</span><span>Status</span></div>'
  +EARN.map(function(r){var di=disInfo(r),s=r.s,note=r.n||(r.s==='Pending'?(ready?'Paying to your Stripe account within 2 business days.':'Waiting for your Stripe account to be ready.'):''),extra='',meta;
   if(r.dis){meta=esc(r.p)+' \u00b7 '+esc(r.dis);
    if(di&&di.d.status==='resolved'){var k=di.d.res.k;s=k==='released'?'Pending':k==='returned'?'Returned to company':'Split';
     extra='<span class="po-dis done"><b>'+esc(TCDisputes.outcomeLabel(di.d,'candidate'))+'</b> \u00b7 decided '+dm(di.d.res.t)+'<span>'+esc(di.d.res.reason)+'</span><a href="Candidate - Disputes.html#'+r.dis+'">See the decision</a></span>';note='';}
    else if(di&&di.q){extra='<span class="po-dis"><b>Question about your reward</b><span>'+esc(di.q.text)+'</span><em>Reply by '+dm(TCDisputes.replyBy(di.q))+'</em><a class="po-dbtn" href="Candidate - Disputes.html#'+r.dis+'">Reply</a></span>';note='';s='Under review';}
    else{note='The company disputed this result. theColosseum is reviewing it, and the reward stays safe in escrow.';s='Under review';}}
   else meta=esc(r.p)+' \u00b7 released '+esc(r.rel)+' \u00b7 '+(r.paid?'paid '+esc(r.paid):'not paid yet');
   return '<div class="po-tr"><span class="po-ch"><b>'+esc(r.c)+'</b><span class="po-meta">'+meta+'</span>'+(note?'<em>'+esc(note)+'</em>':'')+extra+'</span><span class="po-amt">'+money(r.a)+'</span><span class="po-tag '+s.replace(/ /g,'')+'">'+s+'</span></div>';}).join('')+'</div></div>';}
function render(){
 var d=P.det,done1=!!d&&!ui.edit,s2done=P.st==='ready';
 sec.innerHTML='<div class="st-hrow"><h2 class="st-h">Payouts</h2>'+badge()+'</div>'
  +'<p class="st-p po-intro">Rewards you win are paid through Stripe, our payments partner. Stripe also holds your bank account, so you add it there, not here.</p>'
  +'<ol class="po-steps">'
  +'<li class="po-step '+(done1?'done':'cur')+'"><span class="po-n">'+(done1?I.check:'1')+'</span><div class="po-b"><div class="po-h"><b data-n="1">Payout details</b>'+(done1?'<button class="st-link" type="button" data-po="edit">Edit</button>':'')+'</div>'
   +(done1?'<p class="po-sum">'+esc(d.fn+' '+d.ln)+' \u00b7 born '+esc(fmtDob(d.dob))+' \u00b7 '+esc(d.nat)+' national<br>'+esc([d.a1,d.a2,d.city,d.pc,d.res].filter(Boolean).join(', '))+'</p>':'<p class="st-p">Who we\u2019re paying and where you live. We pass these to Stripe so you don\u2019t type them twice.</p>'+detForm())
  +'</div></li>'
  +'<li class="po-step '+(s2done?'done':done1?'cur':'lock')+'"><span class="po-n">'+(s2done?I.check:'2')+'</span><div class="po-b"><div class="po-h"><b data-n="2">Connect with Stripe</b></div>'+stripeBody()+'</div></li>'
  +'</ol>'+earnings();
 tick();
}
var tmr=null;
function tick(){clearInterval(tmr);if(P.st!=='link')return;tmr=setInterval(function(){var l=left(),el=document.getElementById('poTimer');if(l<=0){clearInterval(tmr);P.st='expired';save();render();return;}if(el)el.textContent=mmss(l);},1000);}
function newLink(){P.st='link';P.exp=Date.now()+LINK_MS;save();render();}
function back(){P.st='returning';save();render();setTimeout(function(){var o=P.out||'ready';
 if(o==='rejected'){P.ref=(P.ref||0)+1;P.st=P.ref>=3?'support':'rejected';}else P.st=o;save();render();},1600);}
sec.addEventListener('click',function(e){var b=e.target.closest('[data-po]');if(!b)return;var a=b.getAttribute('data-po');
 if(a==='go'){if(!P.det){return;}newLink();}
 else if(a==='back')back();
 else if(a==='recheck')back();
 else if(a==='expire'){P.exp=Date.now();P.st='expired';save();render();}
 else if(a==='edit'){ui.edit=true;ui.err={};ui.msg='';render();var f=document.getElementById('pofn');if(f)f.focus();}
 else if(a==='cancelEdit'){ui.edit=false;ui.err={};ui.msg='';delete P.tmp;render();}
 else if(a==='disc'){ui.disc=true;render();}
 else if(a==='discNo'){ui.disc=false;render();}
 else if(a==='discYes'){ui.disc=false;P.st='none';save();render();}
});
sec.addEventListener('change',function(e){if(e.target.id==='pores'){document.getElementById('poCe').innerHTML=countryErr(e.target.value);e.target.classList.toggle('bad',!!countryErr(e.target.value));}});
sec.addEventListener('input',function(e){if(e.target.classList.contains('st-in')){e.target.classList.remove('bad');var fe=e.target.parentNode.querySelector('.po-fe');if(fe)fe.remove();}});
sec.addEventListener('submit',function(e){e.preventDefault();
 var v=function(id){var el=document.getElementById('po'+id);return el?el.value.trim():'';};
 var d={fn:v('fn'),ln:v('ln'),dob:v('dob'),nat:v('nat'),res:v('res'),a1:v('a1'),a2:v('a2'),city:v('city'),pc:v('pc')},err={};
 if(!d.fn)err.fn='Enter your first name.';if(!d.ln)err.ln='Enter your last name.';
 if(!d.dob)err.dob='Enter your date of birth.';else{var b=new Date(d.dob),t=new Date(),age=t.getFullYear()-b.getFullYear()-((t.getMonth()<b.getMonth()||(t.getMonth()===b.getMonth()&&t.getDate()<b.getDate()))?1:0);if(isNaN(age)||age<18)err.dob='You need to be 18 or older to receive payouts.';}
 if(!d.nat)err.nat='Choose your nationality.';
 if(!d.res)err.res='Choose where you live.';
 if(!d.a1)err.a1='Enter your street address.';if(!d.city)err.city='Enter your city.';if(!d.pc)err.pc='Enter your postcode.';
 var cErr=d.res&&(BLOCK.indexOf(d.res)>=0||!SUP[d.res]);
 ui.err=err;
 if(Object.keys(err).length||cErr){P.tmp=d;ui.msg=cErr&&!Object.keys(err).length?(BLOCK.indexOf(d.res)>=0?'We can\u2019t send payouts to '+d.res+'.':'Payouts aren\u2019t available in '+d.res+' yet.'):'Check the highlighted fields.';
  ui.edit=true;render();
  if(cErr&&!err.res){var r=document.getElementById('pores');if(r)r.classList.add('bad');}
  var first=sec.querySelector('.st-in.bad');if(first)first.focus();return;}
 P.det=d;delete P.tmp;ui.edit=false;ui.err={};ui.msg='';save();render();
});

/* review tweaks */
function tw(){if(!window.TCTweaks||tw.done)return;tw.done=1;
 TCTweaks.register({id:'payouts',title:'Payouts (Stripe)',controls:[
  {key:'jump',label:'Show state',def:'live',options:[['live','As saved'],['nodet','No payout details'],['none','Not started'],['link','Link open'],['expired','Link expired'],['checking','Stripe is checking'],['ready','Ready to be paid'],['rejected','Not approved'],['support','Contact support']]},
  {key:'out',label:'Result when back from Stripe',def:'ready',options:[['ready','Ready to be paid'],['checking','Stripe is checking'],['rejected','Not approved']]}
 ],apply:function(s){P.out=s.out;var last;try{last=localStorage.getItem(TWK);}catch(e){}
  if(s.jump!=='live'&&last!==s.jump){var D={fn:'Marcus',ln:'Vela',dob:'1996-04-12',nat:'Portugal',res:'Germany',a1:'Kastanienallee 41',a2:'',city:'Berlin',pc:'10435'};
   P.det=s.jump==='nodet'?null:(P.det||D);P.st=s.jump==='nodet'?'none':s.jump;P.ref=s.jump==='rejected'?1:s.jump==='support'?3:0;if(s.jump==='link')P.exp=Date.now()+LINK_MS;ui.edit=!P.det;ui.disc=false;}
  try{localStorage.setItem(TWK,s.jump);}catch(e){}save();render();}});}
if(P.st==='link'&&left()<=0)P.st='expired';
render();if(location.hash==='#earnings')setTimeout(function(){var e=document.getElementById('earnings');if(e)e.scrollIntoView({block:'start'});},60);
if(window.TCDisputes)TCDisputes.on(render);if(P.st==='returning')back();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tw);else setTimeout(tw,0);
})();

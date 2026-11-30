/* Help centre: searchable topics + "Ask Vesta" assistant. Mounts into #help[data-side="candidate|company"]. */
(function(){
var root=document.getElementById('help');if(!root)return;
var SIDE=root.getAttribute('data-side')==='company'?'company':'candidate';
var css=''
+'.page.hp{max-width:760px}'
+'.hp-title{font-family:"P22Mackinac",serif;font-weight:500;font-size:32px;letter-spacing:-.02em;line-height:1.1;margin:0 0 6px;text-align:center}'
+'.hp-sub{font-size:14.5px;color:var(--t-body);margin:0 0 24px;text-align:center}'
+'.hp-seg{display:flex;justify-content:center;gap:8px;margin:0 0 26px}'
+'.hp-seg button{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 20px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13.5px;font-weight:600;color:var(--ink2);cursor:pointer;transition:border-color .15s,background .15s,color .15s}'
+'.hp-seg button:hover{border-color:var(--ink2)}'
+'.hp-seg button.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.hp-seg svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
+'.hp-view[hidden]{display:none}'
+'.hp-search{position:relative;display:block;margin:0 0 16px}'
+'.hp-search svg{position:absolute;left:18px;top:50%;width:17px;height:17px;transform:translateY(-50%);fill:none;stroke:var(--t-faint);stroke-width:2;stroke-linecap:round;pointer-events:none}'
+'.hp-search input{width:100%;box-sizing:border-box;font:inherit;font-size:15px;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:999px;padding:14px 20px 14px 46px;outline:none;transition:border-color .15s,box-shadow .15s,background .15s}'
+'.hp-search input::placeholder{color:var(--t-faint)}'
+'.hp-search input:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}'
+'.hp-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 28px}'
+'.hp-chip{height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:12.5px;font-weight:600;color:var(--ink2);cursor:pointer}'
+'.hp-chip:hover{border-color:var(--ink2)}.hp-chip.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.hp-count{font-size:12.5px;font-weight:600;color:var(--t-faint);margin:6px 4px 14px}'
+'.hp-cat{border:1px solid var(--line);border-radius:18px;background:#fff;padding:10px 10px 8px}'
+'.hp-cat+.hp-cat{margin-top:18px}'
+'.hp-cat h2{font-family:"P22Mackinac",serif;font-weight:500;font-size:19px;letter-spacing:-.01em;margin:14px 14px 10px}'
+'.hp-q{border-top:1px solid var(--line);padding:4px 0}.hp-cat h2+.hp-q{padding-top:0}.hp-cat h2+.hp-q{border-top:0}'
+'.hp-qb{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px;border-radius:12px;cursor:pointer;font-size:14.5px;font-weight:600;color:var(--ink2)}'
+'@media (hover:hover){.hp-qb:hover{background:var(--field)}}'
+'.hp-qb svg{width:16px;height:16px;flex:none;fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}'
+'.hp-q.open .hp-qb svg{transform:rotate(180deg)}'
+'.hp-a{display:none;padding:10px 14px 18px;font-size:14px;line-height:1.65;color:var(--t-body);text-wrap:pretty}'
+'.hp-q.open .hp-a{display:block}'
+'.hp-tag{display:inline-block;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--t-faint);margin-left:8px}'
+'.hp-more{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:28px;padding:22px 24px;border-radius:18px;background:var(--field)}'
+'.hp-more b{display:block;font-size:14.5px;color:var(--ink2)}.hp-more span{display:block;font-size:13px;color:var(--t-body);margin-top:2px}'
+'.hp-btn{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 20px;border-radius:999px;border:1px solid var(--ink2);background:var(--ink2);color:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:opacity .15s}'
+'.hp-btn:hover{opacity:.85}.hp-btn.ghost{background:#fff;color:var(--ink2);border-color:var(--line)}.hp-btn.ghost:hover{opacity:1;border-color:var(--ink2)}'
+'.hp-empty{border:1px dashed var(--line);border-radius:18px;padding:32px 24px;text-align:center;font-size:14px;color:var(--t-body)}.hp-empty .hp-btn{margin-top:16px}'
+'.hp-chat{border:1px solid var(--line);border-radius:18px;background:#fff;display:flex;flex-direction:column;height:min(640px,calc(100vh - 300px));min-height:460px;overflow:hidden}'
+'.hp-ch{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line)}'
+'.hp-av{width:40px;height:40px;border-radius:50%;flex:none;display:grid;place-items:center;background:rgba(103,141,198,.14);color:var(--blue);font-family:"P22Mackinac",serif;font-size:20px;font-weight:500;line-height:1}'
+'.hp-av.sm{width:30px;height:30px;font-size:15px}'
+'.hp-ch b{display:block;font-size:15px;font-weight:700;color:var(--ink2)}'
+'.hp-ch em{display:flex;align-items:center;gap:6px;font-style:normal;font-size:12px;color:var(--t-mute);margin-top:2px}.hp-ch em i{width:7px;height:7px;border-radius:50%;background:#3d9b6a}'
+'.hp-ch .hp-btn{margin-left:auto;height:34px;padding:0 14px;font-size:12.5px}'
+'.hp-log{flex:1;min-height:0;overflow-y:auto;padding:22px 20px;display:flex;flex-direction:column;gap:14px;scrollbar-width:none}.hp-log::-webkit-scrollbar{display:none}'
+'.hp-m{display:flex;gap:10px;align-items:flex-end;max-width:84%}'
+'.hp-m p{margin:0;padding:11px 15px;border-radius:18px;font-size:14px;line-height:1.55;white-space:pre-wrap;text-wrap:pretty}'
+'.hp-m.v p{background:var(--field);color:var(--ink2);border-bottom-left-radius:6px}'
+'.hp-m.u{align-self:flex-end}.hp-m.u p{background:var(--ink2);color:#fff;border-bottom-right-radius:6px}'
+'.hp-dots{display:inline-flex;gap:4px;padding:15px 16px!important}.hp-dots i{width:6px;height:6px;border-radius:50%;background:var(--t-faint);animation:hpB 1s infinite}.hp-dots i:nth-child(2){animation-delay:.15s}.hp-dots i:nth-child(3){animation-delay:.3s}'
+'@keyframes hpB{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}'
+'.hp-sug{display:flex;flex-wrap:wrap;gap:8px;padding-left:40px}'
+'.hp-sug button{height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:12.5px;font-weight:600;color:var(--ink2);cursor:pointer}.hp-sug button:hover{border-color:var(--ink2)}'
+'.hp-cmp{display:flex;gap:8px;align-items:center;padding:14px 16px;border-top:1px solid var(--line)}'
+'.hp-cmp input{flex:1;min-width:0;box-sizing:border-box;font:inherit;font-size:14.5px;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:999px;padding:12px 18px;outline:none;transition:border-color .15s,box-shadow .15s,background .15s}'
+'.hp-cmp input:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}'
+'.hp-send{width:44px;height:44px;flex:none;border-radius:50%;border:0;background:var(--ink2);color:#fff;display:grid;place-items:center;cursor:pointer;transition:opacity .15s}.hp-send[disabled]{opacity:.35;cursor:default}'
+'.hp-send svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
+'.hp-note{font-size:11.5px;color:var(--t-faint);text-align:center;margin:10px 0 0}'
+'@media (max-width:640px){.hp-search{border-top:1px solid var(--line);padding-top:20px}.hp-search svg{top:calc(50% + 10px)}.hp-search input{background:#fff;border-color:var(--line)}.hp-search input:focus{border-color:var(--blue)}.hp-title{font-size:28px}.hp-sub{margin-bottom:18px}.hp-seg{margin-bottom:20px}.hp-seg button{flex:1;justify-content:center;padding:0 12px}.hp-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -16px 18px;padding:0 16px}.hp-chips::-webkit-scrollbar{display:none}.hp-chip{flex:none}.hp-cat{padding:6px}.hp-cat h2{margin:12px 10px 4px}.hp-qb{padding:13px 10px}.hp-a{padding:0 10px 14px}.hp-more{flex-direction:column;align-items:stretch;padding:20px}.hp-more .hp-btn{justify-content:center;height:48px}.hp-chat{height:calc(100dvh - 300px);min-height:420px}.hp-m{max-width:92%}.hp-sug{padding-left:0}}';
css+='.hp-contact{display:flex;flex-direction:column;gap:4px;margin-top:28px;padding-top:20px;border-top:1px solid var(--line);font-size:13.5px;color:var(--ink2)}.hp-contact b{color:var(--ink);font-size:14px}.hp-contact a{color:var(--ink);font-weight:600;text-decoration:underline;text-underline-offset:2px}.hp-contact a:hover{color:var(--ink2)}';
css+='.hp-chat{position:relative}.hp-ch{position:relative}.hp-acts{margin-left:auto;display:flex;gap:8px}.hp-acts .hp-btn{margin-left:0}.hp-acts svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.hp-btn[disabled]{opacity:.4;cursor:default}.hp-btn.ghost[disabled]:hover{border-color:var(--line)}#hpHist[aria-expanded="true"]{border-color:var(--ink2)}'
+'.hp-hist{position:absolute;top:calc(100% - 6px);right:16px;z-index:20;width:320px;max-width:calc(100% - 32px);max-height:360px;overflow-y:auto;background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:0 16px 40px rgba(31,33,32,.14);padding:6px;scrollbar-width:none}.hp-hist::-webkit-scrollbar{display:none}.hp-hist[hidden]{display:none}'
+'.hp-hist h3{font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--t-faint);margin:10px 12px 6px}'
+'.hp-hi{all:unset;box-sizing:border-box;width:100%;display:grid;gap:3px;padding:10px 12px;border-radius:10px;cursor:pointer}.hp-hi:hover{background:var(--field)}'
+'.hp-hi b{font-size:13.5px;font-weight:600;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hp-hi span{font-size:12px;color:var(--t-mute)}'
+'@media (max-width:640px){#hpHist,#hpNew{width:38px;height:38px;padding:0;justify-content:center;border-radius:50%}#hpHist span,#hpNew span{display:none}.hp-acts svg{width:17px;height:17px}.hp-hist{left:16px;right:16px;width:auto;max-width:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var ACCOUNT={t:'Account & privacy',q:[
 ['How do I reset my password?','Go to Settings from your profile menu and use the Password section. If you have forgotten it, choose "Forgot your password?" and we will email a reset link that is valid for 30 minutes.'],
 ['How do I change my email address?','Email changes are handled by support for security. Ask Vesta or email support@thecolosseum.ai from your current address and we will confirm the change with both inboxes.'],
 ['How do I delete my account?','Contact support and we will delete your account and personal data within 30 days. Anything with open payments, such as pending rewards or escrowed funds, is settled first.']]};
var TOPICS={
candidate:[
 {t:'Getting started',q:[
  ['How do challenges work?','Companies post paid challenges with a brief, an effort estimate, a time window and a reward. You enter, build your solution within the window and submit it. Top submissions win the reward and can be invited to interview.'],
  ['What is the difference between a challenge and a job?','A challenge is a paid, time-boxed task that anyone eligible can enter. A job is an open role; your challenge results and profile are used to match you, and companies can invite you straight into their hiring pipeline.'],
  ['Why should I complete my profile?','A complete profile, with GitHub, LinkedIn and your CV connected, improves your match scores and helps companies understand your experience. The progress ring in the top bar shows what is still missing.']]},
 {t:'Submissions & interviews',q:[
  ['What happens after I submit?','Your submission is scored against the challenge criteria, then reviewed by the company. You can follow each stage in My applications, and you will get a notification when it moves forward.'],
  ['How is my submission scored?','Each challenge lists weighted criteria such as correctness, code quality and delivery. Your score combines these, and hard requirements like the required skills must be met to rank.'],
  ['How do I prepare for the AI interview?','Find a quiet place with a working microphone and camera, and allow about 20 minutes. The interviewer asks about your submission and your experience. You can take a short break between questions.']]},
 {t:'Rewards & payouts',q:[
  ['When do I get paid?','Rewards are released once the company confirms the winners, usually within 5 business days of the challenge closing. The money goes to your connected Stripe account and then to your bank.'],
  ['How do I connect Stripe?','Open Settings and choose "Connect Stripe account" under Payouts. You will be taken to Stripe to verify your identity and add a bank account.'],
  ['Why is my payout pending?','Payouts stay pending until your Stripe account is fully verified. Check the Stripe dashboard for any missing details. Bank transfers usually take 2 business days after release.']]},
 ACCOUNT],
company:[
 {t:'Challenges & jobs',q:[
  ['How do I publish a challenge?','From Challenges & Jobs, create a challenge, add the brief, effort, window and reward, then fund it and publish. Candidates who match your requirements are invited automatically.'],
  ['Should I post a challenge or an open role?','Use a challenge when you want to see real work on a defined task. Use an open role when you already know the profile you are hiring for. Challenge results also feed into matching for your open roles.'],
  ['How do I choose a reward and window?','Match the reward to the effort: most 4 to 6 hour challenges offer between $1,000 and $2,000. A 5 to 7 day window gives working candidates enough time to take part.']]},
 {t:'Candidates & screening',q:[
  ['How is the match score calculated?','The match score compares each candidate with your requirements: discipline, required skills, seniority, timing, delivery and verified evidence. Open the comparison to see how each requirement scored.'],
  ['What are the pipeline stages?','Candidates move through sourcing, submission review, AI interview, human interview and offer. You can advance, hold or decline candidates at each stage.'],
  ['Can I message candidates?','Yes. Once a candidate reaches the human interview stage, you can message them from the chat icon in the top bar.']]},
 {t:'Funds & billing',q:[
  ['How does escrow work?','Rewards are held in escrow when you publish a challenge. Funds are released to winners only after you confirm them, so candidates know the reward is secured.'],
  ['How do I top up my wallet?','Open Funds and choose Top up. You can pay by card or bank transfer. Card top-ups are available immediately; transfers usually take 1 to 2 business days.'],
  ['What happens to unused rewards?','If a challenge closes without a winner, the escrowed reward returns to your wallet balance. You can reuse it for another challenge or request a refund.']]},
 {t:'Team & account',q:[
  ['How do I invite teammates?','Go to Settings and use the Team section to invite people by email and choose their role. The owner can change permissions at any time.'],
  ['Where can I see who changed what?','The Activity log in your profile menu records challenge, candidate, funds and team changes, along with who made each one and when.']].concat(ACCOUNT.q)}]
};
var CATS=TOPICS[SIDE];
var SUG=SIDE==='company'?['How does escrow work?','How is the match score calculated?','Invite a teammate']:['When do I get paid?','How is my submission scored?','Prepare for the AI interview'];
var NAME=SIDE==='company'?'':'Marcus';

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var I={search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>',chev:'<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',chat:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z"/></svg>',plus:'<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',send:'<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>'};

root.innerHTML='<h1 class="hp-title">How can we help?</h1><p class="hp-sub">Search common topics, or ask Vesta, our assistant.</p>'
+'<div class="hp-seg" role="tablist"><button type="button" data-v="topics" role="tab">'+I.book+'Help topics</button><button type="button" data-v="vesta" role="tab">'+I.chat+'Ask Vesta</button></div>'
+'<section class="hp-view" data-view="topics"><label class="hp-search">'+I.search+'<input type="search" id="hpQ" placeholder="Search help topics" autocomplete="off"></label><div class="hp-chips" id="hpChips"></div><div id="hpList"></div>'
+'<div class="hp-more"><div><b>Can\u2019t find what you need?</b><span>Vesta can answer questions about your account in seconds.</span></div><button type="button" class="hp-btn" data-ask="">'+I.chat.replace('<svg','<svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"')+'Ask Vesta</button></div></section>'
+'<section class="hp-view" data-view="vesta" hidden><div class="hp-chat"><div class="hp-ch"><span class="hp-av">V</span><div><b>Vesta</b><em><i></i>theColosseum assistant</em></div><div class="hp-acts"><button type="button" class="hp-btn ghost" id="hpHist" aria-label="Earlier conversations" aria-expanded="false" disabled>'+I.clock+'<span>History</span></button><button type="button" class="hp-btn ghost" id="hpNew" aria-label="New chat">'+I.plus+'<span>New chat</span></button></div><div class="hp-hist" id="hpHistP" hidden></div></div><div class="hp-log" id="hpLog"></div>'
+'<form class="hp-cmp" id="hpForm"><input id="hpIn" placeholder="Ask Vesta a question" autocomplete="off"><button class="hp-send" type="submit" aria-label="Send" disabled>'+I.send+'</button></form></div><p class="hp-note">Vesta can make mistakes. For payments or account changes, she will connect you with our team.</p></section>'
+'<div class="hp-contact"><b>Still need help?</b><span>For anything our help topics or Vesta can\u2019t answer, email <a href="mailto:support@thecolosseum.ai">support@thecolosseum.ai</a>.</span></div>';

var cat='all',q='',qIn=root.querySelector('#hpQ'),chips=root.querySelector('#hpChips'),list=root.querySelector('#hpList');
function renderChips(){chips.innerHTML=['all'].concat(CATS.map(function(c){return c.t;})).map(function(t){return '<button type="button" class="hp-chip'+(t===cat?' on':'')+'" data-c="'+esc(t)+'">'+(t==='all'?'All topics':esc(t))+'</button>';}).join('');}
function renderList(){var s=q.toLowerCase().trim(),n=0,html='';
 CATS.forEach(function(c){if(!s&&cat!=='all'&&c.t!==cat)return;var items=c.q.filter(function(x){return !s||(x[0]+' '+x[1]).toLowerCase().indexOf(s)>=0;});if(!items.length)return;n+=items.length;
  html+='<div class="hp-cat"><h2>'+esc(c.t)+'</h2>'+items.map(function(x){return '<div class="hp-q"><button type="button" class="hp-qb" aria-expanded="false"><span>'+esc(x[0])+'</span>'+I.chev+'</button><div class="hp-a">'+esc(x[1])+'</div></div>';}).join('')+'</div>';});
 chips.style.display=s?'none':'';
 list.innerHTML=(s?'<p class="hp-count">'+n+' result'+(n===1?'':'s')+'</p>':'')+(html||'<div class="hp-empty">No topics match \u201c'+esc(q)+'\u201d.<br><button type="button" class="hp-btn" data-ask="'+esc(q)+'">Ask Vesta about this</button></div>');}
chips.addEventListener('click',function(e){var b=e.target.closest('.hp-chip');if(!b)return;cat=b.getAttribute('data-c');renderChips();renderList();});
qIn.addEventListener('input',function(){q=qIn.value;renderList();});
list.addEventListener('click',function(e){var b=e.target.closest('.hp-qb');if(!b)return;var it=b.parentNode,o=!it.classList.contains('open');it.classList.toggle('open',o);b.setAttribute('aria-expanded',o);});
renderChips();renderList();

var seg=root.querySelector('.hp-seg');
function show(v){seg.querySelectorAll('button').forEach(function(b){var on=b.getAttribute('data-v')===v;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});root.querySelectorAll('.hp-view').forEach(function(s){s.hidden=s.getAttribute('data-view')!==v;});
 history.replaceState(null,'',v==='vesta'?'#vesta':location.pathname+location.search);if(v==='vesta'){scrollLog();if(matchMedia('(min-width:761px)').matches)inp.focus();}}
seg.addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(b.getAttribute('data-v'));});
root.addEventListener('click',function(e){var a=e.target.closest('[data-ask]');if(!a)return;show('vesta');var t=a.getAttribute('data-ask');if(t)send(t);});

var KEY='tc-vesta-'+SIDE,log=root.querySelector('#hpLog'),form=root.querySelector('#hpForm'),inp=root.querySelector('#hpIn'),btn=form.querySelector('.hp-send'),busy=false,hist=[];
try{hist=JSON.parse(localStorage.getItem(KEY))||[];}catch(e){hist=[];}
var GREET='Hi'+(NAME?' '+NAME:'')+', I\u2019m Vesta. I can help with '+(SIDE==='company'?'challenges, candidates, funds and your team':'challenges, submissions, interviews and payouts')+'. What do you need?';
function bubble(role,text){var d=document.createElement('div');d.className='hp-m '+(role==='user'?'u':'v');d.innerHTML=(role==='user'?'':'<span class="hp-av sm">V</span>')+'<p>'+esc(text)+'</p>';log.appendChild(d);return d;}
function scrollLog(){log.scrollTop=log.scrollHeight;}
function renderLog(){log.innerHTML='';bubble('assistant',GREET);if(!hist.length){var s=document.createElement('div');s.className='hp-sug';s.innerHTML=SUG.map(function(t){return '<button type="button">'+esc(t)+'</button>';}).join('');s.addEventListener('click',function(e){var b=e.target.closest('button');if(b)send(b.textContent);});log.appendChild(s);}hist.forEach(function(m){bubble(m.role,m.content);});scrollLog();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(hist.slice(-30)));localStorage.setItem(KEY+'-cur',curId);}catch(e){}}
var PKEY=KEY+'-past',past=[],curId;try{past=JSON.parse(localStorage.getItem(PKEY))||[];}catch(e){past=[];}try{curId=localStorage.getItem(KEY+'-cur');}catch(e){}if(!curId)curId=String(Date.now());
var hBtn=root.querySelector('#hpHist'),hP=root.querySelector('#hpHistP');
function savePast(){try{localStorage.setItem(PKEY,JSON.stringify(past.slice(0,20)));}catch(e){}hBtn.disabled=!past.length;if(!past.length)closeHist();}
function archive(){var u=hist.filter(function(m){return m.role==='user';})[0];if(!u)return;past=past.filter(function(c){return c.id!==curId;});past.unshift({id:curId,title:u.content,at:Date.now(),msgs:hist.slice(-30)});savePast();}
function when(t){var d=new Date(t),n=new Date(),y=new Date(n);y.setDate(n.getDate()-1);var tm=d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});if(d.toDateString()===n.toDateString())return 'Today, '+tm;if(d.toDateString()===y.toDateString())return 'Yesterday, '+tm;return d.toLocaleDateString([],{month:'short',day:'numeric'})+', '+tm;}
function openHist(){hP.innerHTML='<h3>Earlier conversations</h3>'+past.map(function(c){var n=c.msgs.filter(function(m){return m.role==='user';}).length;return '<button type="button" class="hp-hi" data-id="'+esc(c.id)+'"><b>'+esc(c.title)+'</b><span>'+when(c.at)+' \u00b7 '+n+' question'+(n===1?'':'s')+'</span></button>';}).join('');hP.hidden=false;hBtn.setAttribute('aria-expanded','true');}
function closeHist(){hP.hidden=true;hBtn.setAttribute('aria-expanded','false');}
hBtn.addEventListener('click',function(e){e.stopPropagation();if(hP.hidden)openHist();else closeHist();});
document.addEventListener('click',function(e){if(!hP.hidden&&!hP.contains(e.target))closeHist();});
hP.addEventListener('click',function(e){var b=e.target.closest('.hp-hi');if(!b||busy)return;var id=b.getAttribute('data-id'),c=past.filter(function(x){return x.id===id;})[0];if(!c)return;archive();past=past.filter(function(x){return x.id!==id;});savePast();hist=c.msgs.slice();curId=c.id;save();closeHist();renderLog();});
var KB=CATS.map(function(c){return c.t+':\n'+c.q.map(function(x){return '- Q: '+x[0]+' A: '+x[1];}).join('\n');}).join('\n\n');
var SYS='You are Vesta, the support assistant for theColosseum, a hiring platform where companies post paid, time-boxed coding challenges and open roles, and candidates compete, get scored and get hired. You are helping a '+(SIDE==='company'?'company (hiring team) user':'candidate')+'. Answer in 1 to 4 short sentences of plain text, with no markdown, lists or headings. Be warm, direct and specific. Base answers on this help content:\n\n'+KB+'\n\nIf the question needs account access, payments investigation or anything not covered, say you will pass it to the support team and that they can also email support@thecolosseum.ai. Never invent prices, policies or features beyond the content above.';
function fallback(t){var s=t.toLowerCase().split(/\W+/).filter(function(w){return w.length>3;}),best=null,bs=0;CATS.forEach(function(c){c.q.forEach(function(x){var h=(x[0]+' '+x[1]).toLowerCase(),sc=0;s.forEach(function(w){if(h.indexOf(w)>=0)sc++;});if(sc>bs){bs=sc;best=x;}});});
 return best?best[1]:'I\u2019m not sure about that one. I\u2019ll pass it to our support team, or you can email support@thecolosseum.ai.';}
function send(text){text=String(text||'').trim();if(!text||busy)return;var sg=log.querySelector('.hp-sug');if(sg)sg.remove();
 hist.push({role:'user',content:text});save();bubble('user',text);inp.value='';btn.disabled=true;busy=true;
 var t=document.createElement('div');t.className='hp-m v';t.innerHTML='<span class="hp-av sm">V</span><p class="hp-dots"><i></i><i></i><i></i></p>';log.appendChild(t);scrollLog();
 var p=window.claude&&window.claude.complete?window.claude.complete({system:SYS,max_tokens:400,messages:hist.slice(-12).map(function(m){return {role:m.role,content:m.content};})}):Promise.reject();
 p.then(function(r){return String(r||'').trim()||fallback(text);},function(){return fallback(text);}).then(function(r){t.remove();hist.push({role:'assistant',content:r});save();bubble('assistant',r);busy=false;btn.disabled=!inp.value.trim();scrollLog();});}
inp.addEventListener('input',function(){btn.disabled=busy||!inp.value.trim();});
form.addEventListener('submit',function(e){e.preventDefault();send(inp.value);});
root.querySelector('#hpNew').addEventListener('click',function(){if(busy)return;archive();hist=[];curId=String(Date.now());save();closeHist();renderLog();inp.focus();});
hBtn.disabled=!past.length;
renderLog();
show(location.hash==='#vesta'?'vesta':'topics');
})();

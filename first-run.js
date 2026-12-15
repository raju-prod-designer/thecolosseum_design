/* First-run dashboard: guided path for new users (Candidate & Company).
   Tweak "Dashboard state": Account = Active (default) | New user; New-user progress = Step 1–4 | All done.
   Preview on any device with #new-user (or #new-user-2 … #new-user-done) in the URL. */
(function(){
var main=document.querySelector('main.db');if(!main)return;
var root=document.documentElement;
var SIDE=/^Company - /.test(decodeURIComponent(location.pathname.split('/').pop()))?'company':'candidate';
var NAME=SIDE==='company'?'NimbusLab':'Marcus';

var IC={
 check:'<svg viewBox="0 0 24 24"><polyline points="5 12.5 10 17 19 7"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>',
 arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 spark:'<svg viewBox="0 0 24 24"><path d="M12 2.5l2.3 6.4a1.3 1.3 0 0 0 .8.8l6.4 2.3-6.4 2.3a1.3 1.3 0 0 0-.8.8L12 21.5l-2.3-6.4a1.3 1.3 0 0 0-.8-.8L2.5 12l6.4-2.3a1.3 1.3 0 0 0 .8-.8z"/></svg>',
 dot:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/></svg>',
 send:'<svg viewBox="0 0 24 24" style="margin-left:-2px"><path d="M21.5 2.5 10.5 13.5"/><path d="M21.5 2.5 14.5 21.5l-4-8-8-4 19-7Z"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg>'
};

/* ---------- Journey content ---------- */
var STEPS=SIDE==='candidate'?[
 {k:'Finish your profile',s:'About 5 min',art:'assets/gladiator-helmet.webp',
  title:'Show the arena what you’ve already built',
  lede:'Companies match you on real work, not job titles. Link your work once and every challenge you see is ranked for you.',
  list:[['Connect GitHub','We read public repos to infer your stack'],['Add your CV or LinkedIn','Experience and the roles you want'],['Set preferences','Remote, salary floor, role types']],
  cta:'Complete your profile',href:'Candidate - Profile.html#onboarding',unlock:'Personal match scores on every challenge'},
 {k:'Soft-skills assessment',s:'12 min',art:'assets/scales.webp',
  title:'Unlock every challenge in 12 minutes',
  lede:'A short, scenario-based assessment on communication and judgement. You take it once, and it opens hiring challenges that pay a signing bonus.',
  list:[['Eight realistic scenarios','No trick questions, no timer per item'],['Instant result','You see your strengths straight away'],['Retake after 3 days','If you want a better score']],
  cta:'Start the assessment',href:'Sign up.html#assessment',unlock:'Hiring challenges and the leaderboard'},
 {k:'Enter your first challenge',s:'Pick one today',art:'assets/olive-leaves.webp',
  title:'Your first win starts with one brief',
  lede:'Pick a short, paid challenge that fits your stack. Bounties pay for solving the problem; hiring challenges can end in an offer.',
  list:[['Read the brief','Scope, rules and the reward'],['Build and submit','Code plus a short tradeoff note'],['Track it here','Deadlines show up in Next 8 days']],
  cta:'Browse challenges',href:'Candidate - Webapp copy.html',unlock:'Your pipeline and Next 8 days'},
 {k:'Get scored & climb',s:'After you submit',art:'assets/purse.webp',
  title:'Get scored and climb the leaderboard',
  lede:'Every submission is scored with reasons. Strong work moves you up the leaderboard, into AI interviews and toward a payout.',
  list:[['AI score with feedback','What worked, what to tighten'],['Leaderboard rank','Bronze → Gold → Platinum'],['Payouts to Stripe','Connect once in Settings']],
  cta:'See how scoring works',href:'Candidate - Help.html',unlock:'AI briefing, score trend and earnings'}
]:[
 {k:'Set up your company',s:'Done at sign-up',art:'assets/gladiator-helmet.webp',
  title:'Your company is in the arena',
  lede:'We drafted your company profile from your website. Give it a quick look; candidates read it before they commit to a challenge.',
  list:[['About and the problem you hire for','Pre-filled from nimbuslab.io'],['Tech stack','Used to match candidates'],['Hiring team','Who reviews submissions']],
  cta:'Review company profile',href:'Company - Profile.html',unlock:'Your public company page'},
 {k:'Publish your first challenge',s:'About 10 min',art:'assets/purse.webp',
  title:'Describe the problem. Vesta drafts the challenge.',
  lede:'Tell Vesta what your team is stuck on. It turns that into a scoped, fair challenge; you set the timeline and the reward, and it goes live.',
  list:[['Describe a real problem','Or start from a proven brief'],['Set timeline & reward','The reward waits in escrow'],['Publish','Matched candidates are invited']],
  cta:'Create a challenge',href:'Company - Challenges.html',unlock:'Hiring pipeline, applications and escrow'},
 {k:'Review your first matches',s:'Within days',art:'assets/scales.webp',
  title:'See the work before the interview',
  lede:'Submissions arrive scored with reasons. Shortlist, run AI interviews and compare finalists side by side, all in one pipeline.',
  list:[['Scored submissions','Reasons, not just a number'],['AI interviews','Auto-scheduled for the top scorers'],['Compare finalists','Side by side, with the tradeoffs']],
  cta:'Open Challenges & Jobs',href:'Company - Challenges.html',unlock:'AI briefing and top matches'},
 {k:'Hire & release the reward',s:'When you decide',art:'assets/olive-leaves.webp',
  title:'Pick a winner and pay in one click',
  lede:'Release the reward from escrow to the winner. For hiring challenges, first place is paid as a signing bonus to your new hire.',
  list:[['Release from escrow','Instant, with a receipt'],['Rate the experience','Builds your employer score'],['Run the next one','Reuse the brief in a click']],
  cta:'Go to Funds',href:'Company - Funds Escrow.html',unlock:'Employer score and payout history'}
];

/* Faded previews of the real dashboard widgets and the step that unlocks each */
var GHOST=SIDE==='candidate'?[
 {t:'AI briefing',u:4,v:'brief'},{t:'Next 8 days',u:3,v:'cal'},{t:'Your pipeline',u:3,v:'bars'},
 {t:'AI score trend',u:4,v:'line'},{t:'Leaderboard rank',u:2,v:'num',n:'#—'},{t:'Earned in 2026',u:4,v:'num',n:'$—'}
]:[
 {t:'AI briefing',u:3,v:'brief'},{t:'Next 8 days',u:2,v:'cal'},{t:'Hiring pipeline',u:2,v:'bars'},
 {t:'Applications per week',u:2,v:'line'},{t:'Top matches',u:3,v:'faces'},{t:'In escrow',u:2,v:'num',n:'$—'}
];

var PICKS=SIDE==='candidate'?[
 {ty:'Bounty',t:'Optimize a hot query path under a 10k req/s load',m:'About 3 hrs · PostgreSQL, Go',r:'$1,000'},
 {ty:'Hiring',t:'Build a write-ahead log with crash-safe recovery',m:'About 6 hrs · Rust',r:'$4,500'},
 {ty:'Job',t:'Site Reliability Engineer',m:'Kestrel · Remote',r:'Remote'}
]:[
 {ty:'Hiring',t:'Design a fault-tolerant job queue with at-least-once delivery',m:'Backend · suggested 7 days',r:'$2,500'},
 {ty:'Bounty',t:'Build a rate-limited metrics ingestion endpoint',m:'Platform · suggested 5 days',r:'$1,500'},
 {ty:'Bounty',t:'Optimize a hot query path under 10k req/s',m:'Data · suggested 3 days',r:'$1,000'}
];
var AV=['eduardo-rocha','emma-collins','finn-murphy','lena-becker','lucas-martin'];

/* ---------- Styles ---------- */
var css=''
+'html[data-fr="new"] .db>:not(.db-hello):not(.fr){display:none!important}'
+'html[data-fr="new"] .db-links{display:none}'
+'.fr{display:none}html[data-fr="new"] .fr{display:flex;flex-direction:column;gap:18px}'
+'.fr *{box-sizing:border-box}'
/* hero */
+'.fr-hero{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:22px;background:#fff;box-shadow:var(--shadow-card);display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);min-height:400px}'
+'.fr-hero:before{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 92% 40%,rgba(103,141,198,.14),transparent 55%),radial-gradient(70% 60% at 100% 100%,rgba(255,224,200,.32),transparent 60%);pointer-events:none}'
+'.fr-copy{position:relative;padding:34px 40px 30px;display:flex;flex-direction:column;gap:14px;min-width:0}'
+'.fr-kicker{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4d6da3;background:#eaf0f8;border-radius:999px;padding:5px 11px}'
+'.fr-kicker svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}'
+'.fr-kicker.done{color:var(--ok);background:rgba(47,122,88,.1)}'
+'.fr-title{font-family:"P22Mackinac",serif;font-weight:500;font-size:34px;line-height:1.14;letter-spacing:-.015em;margin:0;max-width:19ch;text-wrap:balance}'
+'.fr-lede{font-size:15px;line-height:1.6;color:var(--t-body);margin:0;max-width:52ch;text-wrap:pretty}'
+'.fr-list{list-style:none;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}'
+'.fr-list li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px;align-items:start}'
+'.fr-list i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--field);color:var(--ink2);font-style:normal;font-size:12px;font-weight:800}'
+'.fr-list b{display:block;font-size:14px;font-weight:650}.fr-list span{font-size:12.5px;color:var(--t-mute)}'
+'.fr-hero.is-done .fr-list i{background:rgba(47,122,88,.12);color:var(--ok)}.fr-list i svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}'
+'.fr-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:auto;padding-top:10px}'
+'.fr-go{display:inline-flex;align-items:center;gap:9px;height:46px;padding:0 22px;border-radius:999px;background:var(--ink2);color:#fff!important;font-size:14.5px;font-weight:650;transition:background .15s,transform .15s}'
+'.fr-go:hover{background:var(--blue);transform:translateY(-1px)}.fr-go svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
+'.fr-go.ghost{background:#fff;color:var(--ink2)!important;border:1px solid var(--line)}.fr-go.ghost:hover{border-color:var(--ink2);background:#fff}'
+'.fr-mark{border:0;background:none;padding:6px 2px;font:inherit;font-size:13px;font-weight:600;color:var(--t-mute);cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#d4d3ce}'
+'.fr-mark:hover{color:var(--ink2)}'
+'.fr-unlock{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--t-mute)}.fr-unlock b{color:var(--ink2);font-weight:650}'
+'.fr-unlock svg{width:15px;height:15px;fill:var(--blue);flex:none}'
+'.fr-art{position:relative;display:grid;place-items:center;padding:24px}'
+'.fr-art img{position:relative;width:min(86%,360px);height:auto;filter:drop-shadow(0 26px 30px rgba(50,70,110,.18));animation:frFloat 7s ease-in-out infinite}'

+'.fr-ring{position:absolute;width:min(92%,400px);height:auto;aspect-ratio:1/1;overflow:visible}'+'.fr-ring .tr{fill:none;stroke:#d9e2f0;stroke-width:2;stroke-dasharray:2 7;stroke-linecap:round}'+'.fr-ring .pr{fill:none;stroke:var(--blue);stroke-width:4;stroke-linecap:round;transition:stroke-dashoffset 1s cubic-bezier(.2,.7,.3,1)}'+'.fr-ring.done .pr{stroke:var(--ok)}'+'.fr-ring .kn{fill:#fff;stroke:var(--blue);stroke-width:3}.fr-ring.done .kn{stroke:var(--ok)}'+'.fr-badge{position:absolute;bottom:8%;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:12px;font-weight:700;color:#4d6da3;background:#fff;border:1px solid #dfe6f2;border-radius:999px;padding:6px 12px;box-shadow:0 8px 20px -12px rgba(50,70,110,.4)}'+'.fr-badge.done{color:var(--ok);border-color:#cfe0d6}'
+'@keyframes frFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes frSpin{to{transform:rotate(360deg)}}'
+'.fr-swap{animation:frIn .45s cubic-bezier(.2,.7,.3,1) both}@keyframes frIn{from{opacity:0;transform:translateY(8px)}}'
/* path */
+'.fr-path{position:relative;list-style:none;margin:0;padding:22px 26px 20px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid var(--line);border-radius:18px;background:#fff;box-shadow:var(--shadow-card)}'
+'.fr-path li{position:relative;display:flex;justify-content:center}'
+'.fr-path li:before{content:"";position:absolute;top:19px;left:calc(-50% + 26px);right:calc(50% + 26px);height:2px;background:repeating-linear-gradient(90deg,#d6d5d0 0 6px,transparent 6px 12px)}'
+'.fr-path li:first-child:before{display:none}'
+'.fr-path li.lit:before{background:var(--ok);height:3px;top:18.5px;border-radius:2px}'
+'.fr-node{display:flex;flex-direction:column;align-items:center;gap:8px;border:0;background:none;padding:0 6px;cursor:pointer;font:inherit;color:inherit;text-align:center;border-radius:14px;max-width:180px}'
+'.fr-node .n{position:relative;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:800;color:var(--t-mute);background:#fff;border:2px solid #d6d5d0;transition:transform .2s,box-shadow .2s}'
+'.fr-node .n svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}'
+'.fr-node.done .n{background:var(--ok);border-color:var(--ok);color:#fff}'
+'.fr-node.cur .n{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.fr-node.cur .n:after{content:"";position:absolute;inset:-7px;border-radius:50%;border:2px solid rgba(103,141,198,.55);animation:frPulse 1.8s ease-out infinite}'
+'@keyframes frPulse{from{transform:scale(.85);opacity:.9}to{transform:scale(1.35);opacity:0}}'
+'.fr-node.lock .n{background:#fafaf8}.fr-node.lock .n svg{width:15px;height:15px;stroke-width:2}'
+'.fr-node .t{font-size:13px;font-weight:650;line-height:1.25;color:var(--ink2)}.fr-node .s{font-size:11.5px;color:var(--t-mute)}'
+'.fr-node.lock .t{color:var(--t-mute)}'
+'.fr-node:hover .n{transform:translateY(-2px);box-shadow:0 8px 18px -8px rgba(31,33,32,.35)}'
+'.fr-node[aria-pressed="true"] .t{text-decoration:none;font-weight:700;color:var(--ink2)}'
+'.fr-node:focus-visible{outline:2px solid var(--blue);outline-offset:4px}'
+'.fr-peek{display:none;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;margin:-4px 0 0;border-radius:12px;background:#f6f8fc;border:1px solid #dfe6f2;font-size:13px;color:#4d6da3}'
+'.fr-peek.on{display:flex}.fr-peek button{border:0;background:none;font:inherit;font-weight:700;color:#4d6da3;cursor:pointer;text-decoration:underline;text-underline-offset:3px}'
/* lower grid */
+'.fr-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:18px;align-items:start}'
+'.fr-card{border:1px solid var(--line);border-radius:16px;background:#fff;box-shadow:var(--shadow-card);padding:22px 24px;min-width:0}'
+'.fr-h{display:flex;align-items:baseline;gap:10px;margin:0 0 4px}.fr-h h3{font-family:"P22Mackinac",serif;font-weight:500;font-size:21px;letter-spacing:-.01em;margin:0}'
+'.fr-h a{margin-left:auto;font-size:12.5px;white-space:nowrap}'
+'.fr-sub{font-size:13px;color:var(--t-mute);margin:0 0 16px}'
+'.fr-ghosts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}'
+'.fr-g{position:relative;border:1px dashed #d6d5d0;border-radius:14px;padding:14px 14px 12px;min-height:128px;display:flex;flex-direction:column;gap:10px;background:#fcfcfb;overflow:hidden;transition:border-color .3s,background .3s}'
+'.fr-g .k{font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--t-faint)}'
+'.fr-g .viz{flex:1;display:flex;align-items:flex-end;filter:blur(1.4px) grayscale(1);opacity:.45;transition:filter .5s,opacity .5s}'
+'.fr-g .tag{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;font-size:11.5px;font-weight:650;color:var(--t-body);background:#fff;border:1px solid var(--line);border-radius:999px;padding:3px 9px 3px 7px}'
+'.fr-g .tag svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
+'.fr-g.open{border-style:solid;border-color:#cfe0d6;background:#fff}.fr-g.open .viz{filter:none;opacity:.75}.fr-g.open .tag{color:var(--ok);border-color:#cfe0d6;background:rgba(47,122,88,.06)}'
+'.fr-g.next{border-color:#b9c9e6;background:#fbfcfe}.fr-g.next .tag{color:#4d6da3;border-color:#c9d6ec}'
+'.viz-brief{flex-direction:column;align-items:stretch!important;gap:7px}.viz-brief i{display:block;height:8px;border-radius:4px;background:#cfd6e2}.viz-brief i:nth-child(2){width:86%}.viz-brief i:nth-child(3){width:64%}'
+'.viz-cal{gap:8px}.viz-cal i{flex:1;height:34px;border-radius:8px;background:#e3e7ee}.viz-cal i:first-child{background:#2a2c2a}'
+'.viz-bars{flex-direction:column;align-items:stretch!important;gap:6px}.viz-bars i{display:block;height:6px;border-radius:3px;background:#e7e6e2;position:relative}.viz-bars i:after{content:"";position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--c);width:var(--w)}'
+'.viz-num{font-family:"P22Mackinac",serif;font-size:30px;line-height:1;color:var(--ink2)}'
+'.viz-faces{gap:0}.viz-faces i{width:30px;height:30px;border-radius:50%;background:#d7dbe2;border:2px solid #fff;margin-left:-8px}.viz-faces i:first-child{margin-left:0}'
+'.viz-line svg{width:100%;height:46px}'
+'.fr-meter{display:flex;align-items:center;gap:10px;margin:16px 0 0;font-size:12.5px;color:var(--t-mute)}.fr-meter b{color:var(--ink2)}'
+'.fr-meter .bar{flex:1;height:6px;border-radius:3px;background:var(--field);overflow:hidden}.fr-meter .bar i{display:block;height:100%;background:linear-gradient(90deg,var(--blue),#8fb0de);border-radius:3px;transition:width .6s cubic-bezier(.2,.7,.3,1)}'
/* picks */
+'.fr-picks{display:flex;flex-direction:column;gap:10px}'
+'.fr-pick{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;padding:14px;border:1px solid var(--line);border-radius:14px;background:#fff;color:var(--ink2);font-weight:400;transition:border-color .15s,transform .15s,box-shadow .15s}'
+'.fr-pick:hover{border-color:var(--ink2);transform:translateY(-1px);box-shadow:0 10px 22px -14px rgba(31,33,32,.4);color:var(--ink2)}'
+'.fr-pick .ty{grid-column:1/-1;justify-self:start;font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:3px 8px;background:var(--field);color:var(--t-body)}'
+'.fr-pick .ty.b{background:rgba(201,138,58,.13);color:var(--amber)}.fr-pick .ty.h{background:#eaeef6;color:#4d6da3}'
+'.fr-pick b{font-size:14px;font-weight:650;line-height:1.35}.fr-pick em{grid-column:1/2;font-style:normal;font-size:12px;color:var(--t-mute)}'
+'.fr-pick .r{grid-row:2/4;grid-column:2/3;align-self:center;font-family:"P22Mackinac",serif;font-size:19px}'
+'.fr-note{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.5;color:var(--t-body);background:var(--field);border-radius:12px;padding:10px 12px;margin:2px 0 0}'
+'.fr-note svg{width:14px;height:14px;fill:var(--blue);flex:none;margin-top:2px}'
+'.fr-ask{position:relative;display:flex;margin-top:4px}'
+'.fr-ask input{flex:1;min-width:0;height:46px;border:1px solid var(--line);border-radius:999px;padding:0 50px 0 18px;font:inherit;font-size:14px;color:var(--ink2);background:#fff;outline:none;transition:border-color .15s,box-shadow .15s}'
+'.fr-ask input:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16)}'
+'.fr-ask button{position:absolute;right:7px;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;border:0;background:var(--ink2);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}'
+'.fr-ask button:hover{background:var(--blue)}.fr-ask button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
+'.fr-or{display:flex;align-items:center;gap:10px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--t-faint);margin:6px 0 2px}.fr-or:before,.fr-or:after{content:"";flex:1;border-top:1px solid var(--line)}'
/* pulse strip */
+'.fr-live{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;padding:16px 22px;border-radius:16px;background:var(--wash-soft,#f6f8fc);border:1px solid var(--line)}'
+'.fr-avs{display:flex}.fr-avs img{width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid #fff;margin-left:-9px;background:#e3e7ee}.fr-avs img:first-child{margin-left:0}'
+'.fr-live p{margin:0;font-size:13.5px;color:var(--t-body)}.fr-live p b{color:var(--ink2)}'
+'.fr-live .dotlive{display:inline-block;width:8px;height:8px;border-radius:50%;background:#3f8f5f;margin-right:8px;box-shadow:0 0 0 4px rgba(63,143,95,.15);animation:frBlink 2s ease-in-out infinite}@keyframes frBlink{50%{opacity:.45}}'
+'.fr-live a{margin-left:auto;display:inline-flex;align-items:center;gap:7px;font-size:13px}.fr-live a svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}'
/* responsive */
+'@media (max-width:1080px){.fr-grid{grid-template-columns:1fr}.fr-ghosts{grid-template-columns:repeat(3,minmax(0,1fr))}}'
+'@media (max-width:860px){.fr-hero{grid-template-columns:1fr}.fr-art{order:-1;height:190px;padding:22px 0 0}.fr-art img{width:150px;animation:none}.fr-ring{width:178px}.fr-badge{bottom:-4px}.fr-copy{padding:18px 26px 26px;align-items:flex-start}.fr-title{font-size:28px;max-width:22ch}}'
+'@media (max-width:760px){.fr-hero{border-radius:18px;min-height:0}.fr-art{height:150px;padding-top:18px}.fr-art img{width:112px}.fr-ring{width:138px}.fr-copy{padding:14px 20px 22px}.fr-title{font-size:25px;max-width:none}.fr-kicker{font-size:10.5px}'
+' .fr-badge{display:none}.fr-path{padding:16px 6px 14px;border-radius:16px}.fr-node{padding:0 2px}.fr-node .n{width:34px;height:34px;font-size:13px}.fr-path li:before{top:16px;left:calc(-50% + 22px);right:calc(50% + 22px)}.fr-path li.lit:before{top:15.5px}.fr-node .t{font-size:11.5px}.fr-node .s{display:none}.fr-node.cur .n:after{inset:-5px}'
+' .fr-ghosts{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.fr-g{min-height:112px}.fr-card{padding:18px 16px}.fr-go{width:100%;justify-content:center}.fr-ctas{flex-direction:column;align-items:stretch}.fr-mark{align-self:center}'
+' .fr-live{padding:14px 16px}.fr-live a{margin-left:0}.fr-ask input{font-size:16px}}'
+'@media (max-width:640px){'
/* order: progress first, then the current step */
+'.fr{display:flex;flex-direction:column}.fr>.fr-path{order:-1;margin:0 0 12px!important}.fr>.fr-hero{margin:0 0 12px!important}'
/* compact stepper with big tap targets */
+'.fr-path{padding:12px 2px 10px!important;border-radius:16px!important}.fr-path li{min-width:0}'
+'.fr-node{min-height:58px;padding:0 1px!important;-webkit-tap-highlight-color:transparent}.fr-node .n{width:30px!important;height:30px!important;font-size:12.5px!important}.fr-node .n svg{width:13px;height:13px}'
+'.fr-path li:before{top:14px!important;left:calc(-50% + 19px)!important;right:calc(50% + 19px)!important}.fr-path li.lit:before{top:13.5px!important}'
+'.fr-node .t{font-size:11px!important;line-height:1.25!important;max-width:11ch;margin:0 auto}.fr-node.cur .t,.fr-node[aria-pressed="true"] .t{font-weight:700}.fr-node.cur .n:after{inset:-4px!important}'
/* hero: smaller art so the action sits above the fold */
+'.fr-hero{border-radius:18px!important;position:relative}.fr-art{position:absolute!important;top:12px;right:12px;width:64px!important;height:64px!important;padding:0!important;margin:0!important;display:grid;place-items:center;z-index:1;pointer-events:none}.fr-art img{width:46px!important}.fr-ring{width:62px!important}'
+'.fr-copy{position:relative}.fr-kicker{max-width:calc(100% - 70px)}.fr-title{padding-right:62px}'
+'.fr-copy{padding:18px 18px 18px!important;align-items:stretch!important}.fr-kicker{align-self:flex-start;font-size:10.5px!important}'
+'.fr-title{font-size:23px!important;line-height:1.18!important;margin-top:10px!important}.fr-lede{font-size:14.5px!important;line-height:1.55!important}'
+'.fr-list{gap:7px!important;margin-top:12px!important}.fr-lede{margin-top:6px!important}.fr-list li b{font-size:14px}.fr-list li span{font-size:12.5px}'
+'.fr-unlock{font-size:12.5px!important}'
+'.fr-ctas{width:100%;align-self:stretch!important;flex-direction:column!important;align-items:stretch!important;gap:2px!important;margin-top:14px!important}'
+'.fr-go{width:100%!important;min-height:50px;box-sizing:border-box;justify-content:center!important;font-size:15px!important;border-radius:999px}'
+'.fr-mark{align-self:center!important;min-height:44px;padding:0 14px!important;font-size:13.5px!important}'
/* dashboard preview: swipeable row instead of a tall grid */
+'.fr-grid{gap:12px!important}.fr-card{padding:18px 16px!important;border-radius:18px!important}'
+'.fr-ghosts{display:flex!important;grid-template-columns:none!important;gap:10px!important;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin:0 -16px!important;padding:2px 16px 4px!important;scroll-padding:0 16px}'
+'.fr-ghosts::-webkit-scrollbar{display:none}'
+'.fr-g{flex:0 0 calc((100% - 10px) / 2.25);min-height:118px!important;scroll-snap-align:start;box-sizing:border-box}'
+'.fr-g .tag{white-space:nowrap;font-size:11px!important;padding-left:9px!important;padding-right:9px!important}.fr-g .tag svg{flex:none}'
+'.fr-meter{margin-top:14px!important}'
/* picks + ask */
+'.fr-pick{min-height:64px;-webkit-tap-highlight-color:transparent}.fr-pick:active{background:var(--field)}'
+'.fr-ask input{font-size:16px!important}.fr-ask button{width:40px!important;height:40px!important}'
+'.fr-live{border-radius:18px!important;flex-direction:column;align-items:center!important;text-align:center;gap:10px!important;padding:18px 18px 10px!important}.fr-live .fr-avs{justify-content:center}.fr-live p{text-wrap:balance}.fr-live a{min-height:40px;display:inline-flex;align-items:center;justify-content:center;margin:0 auto!important}'
+'}'
+'.fr-new{display:flex;flex-direction:column}.fr-flow{list-style:none;margin:16px 0 18px;padding:0;display:flex;flex-direction:column;gap:8px}'+'.fr-flow li{display:grid;grid-template-columns:36px minmax(0,1fr);column-gap:12px;align-items:center;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:#fff}'+'.fr-flow .i{grid-row:1/3;width:36px;height:36px;border-radius:10px;background:var(--field);display:grid;place-items:center;color:var(--ink2)}.fr-flow .i svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'+'.fr-flow b{font-size:13.5px;font-weight:650;color:var(--ink2)}.fr-flow em{font-style:normal;font-size:12px;color:var(--t-mute)}'+'.fr-new-go{align-self:flex-start;margin-top:auto;text-decoration:none}'+'@media (max-width:640px){.fr-new-go{align-self:stretch;width:100%;min-height:50px;justify-content:center}}'
+'.fr-ring,.fr-badge,.fr-kicker{display:none!important}'
+'html[data-fr="new"] .db-hello{justify-content:center!important;text-align:center!important}html[data-fr="new"] .db-hello>div:first-child{width:100%}html[data-fr="new"] .db-hello .db-h1,html[data-fr="new"] .db-hello .db-date{margin-left:auto;margin-right:auto;text-align:center}'
+'@media (prefers-reduced-motion:reduce){.fr-art img,.fr-node.cur .n:after,.fr-live .dotlive,.fr-swap{animation:none!important}}';
var st=document.createElement('style');st.id='fr-css';st.textContent=css;document.head.appendChild(st);

/* ---------- Build ---------- */
var wrap=document.createElement('section');wrap.className='fr';wrap.setAttribute('aria-label','Getting started');
var hello=main.querySelector('.db-hello');if(hello&&hello.nextSibling)main.insertBefore(wrap,hello.nextSibling);else main.appendChild(wrap);
var h1=main.querySelector('.db-h1'),dateP=main.querySelector('.db-date'),h1Orig=h1?h1.innerHTML:'',dateOrig=dateP?dateP.textContent:'';
var preview=null;

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function cur(){var v=root.getAttribute('data-tw-firstrun-step')||'1';return v==='done'?5:Math.max(1,Math.min(4,+v||1));}
function ghostViz(g){switch(g.v){
 case 'brief':return '<div class="viz viz-brief"><i></i><i></i><i></i></div>';
 case 'cal':return '<div class="viz viz-cal"><i></i><i></i><i></i><i></i></div>';
 case 'bars':return '<div class="viz viz-bars"><i style="--w:72%;--c:#c9a24a"></i><i style="--w:54%;--c:#678DC6"></i><i style="--w:38%;--c:#2f7a58"></i><i style="--w:22%;--c:#1c1d1c"></i></div>';
 case 'line':return '<div class="viz viz-line"><svg viewBox="0 0 120 46" preserveAspectRatio="none"><path d="M2 40 L22 34 L42 36 L62 24 L82 22 L102 12 L118 6" fill="none" stroke="#678DC6" stroke-width="2.5" stroke-linecap="round"/><path d="M2 40 L22 34 L42 36 L62 24 L82 22 L102 12 L118 6 L118 46 L2 46Z" fill="rgba(103,141,198,.15)"/></svg></div>';
 case 'faces':return '<div class="viz viz-faces"><i></i><i></i><i></i><i></i></div>';
 default:return '<div class="viz viz-num">'+esc(g.n)+'</div>';}}

function art(src,c){var pct=c>4?1:(c-1)/4,R=180,L=2*Math.PI*R,a=-Math.PI/2+pct*2*Math.PI,kx=200+R*Math.cos(a),ky=200+R*Math.sin(a),dn=c>4;
 return '<div class="fr-art" aria-hidden="true"><svg class="fr-ring'+(dn?' done':'')+'" viewBox="0 0 400 400"><circle class="tr" cx="200" cy="200" r="'+R+'"/><circle class="pr" cx="200" cy="200" r="'+R+'" transform="rotate(-90 200 200)" stroke-dasharray="'+L.toFixed(1)+'" stroke-dashoffset="'+(L*(1-pct)).toFixed(1)+'"/>'+(pct>0&&pct<1?'<circle class="kn" cx="'+kx.toFixed(1)+'" cy="'+ky.toFixed(1)+'" r="7"/>':'')+'</svg><img src="'+src+'" alt=""><span class="fr-badge'+(dn?' done':'')+'">'+(dn?'Path complete':Math.round(pct*100)+'% of the way to your first '+(SIDE==='candidate'?'win':'hire'))+'</span></div>';}
function render(){lastKey=(root.getAttribute('data-tw-firstrun-state')==='new')+'|'+cur()+'|'+preview;
 var c=cur(),done=c>4,show=preview||Math.min(c,4),S=STEPS[show-1],isDone=done||show<c,locked=!done&&show>c;
 var kick=done?'<span class="fr-kicker done">'+IC.check+'All four steps done</span>':isDone?'<span class="fr-kicker done">'+IC.check+'Step '+show+' · Done</span>':locked?'<span class="fr-kicker">'+IC.lock+'Step '+show+' · Unlocks after step '+(show-1)+'</span>':'<span class="fr-kicker">'+IC.clock+'Step '+show+' of 4 · '+esc(S.s)+'</span>';
 var hero;
 if(done&&!preview){
  hero='<div class="fr-hero is-done fr-swap"><div class="fr-copy">'+kick+'<h2 class="fr-title">You’re battle‑ready, '+esc(NAME)+'</h2><p class="fr-lede">'+(SIDE==='candidate'?'Your profile, assessment and first submission are in. From here your dashboard fills with live deadlines, scores and payouts.':'Your first challenge has run end to end. From here your dashboard fills with live submissions, finalists and escrow.')+'</p>'
   +'<ul class="fr-list">'+STEPS.map(function(x){return '<li><i>'+IC.check+'</i><div><b>'+esc(x.k)+'</b><span>'+esc(x.unlock)+'</span></div></li>';}).join('')+'</ul>'
   +'<div class="fr-ctas"><button type="button" class="fr-go" data-act="full">Show my full dashboard'+IC.arrow+'</button></div></div>'+art('assets/olive-leaves.webp',c)+'</div>';
 }else{
  hero='<div class="fr-hero'+(isDone?' is-done':'')+' fr-swap"><div class="fr-copy">'+kick+'<h2 class="fr-title">'+esc(S.title)+'</h2><p class="fr-lede">'+esc(S.lede)+'</p>'
   +'<ul class="fr-list">'+S.list.map(function(x,i){return '<li><i>'+(isDone?IC.check:(i+1))+'</i><div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div></li>';}).join('')+'</ul>'
   +'<div class="fr-unlock">'+IC.spark+'<span>Unlocks: <b>'+esc(S.unlock)+'</b></span></div>'
   +'<div class="fr-ctas"><a class="fr-go'+(isDone||locked?' ghost':'')+'" href="'+encodeURI(S.href)+'">'+(isDone?'Review':locked?'Preview':'')+(isDone||locked?' — ':'')+esc(S.cta)+IC.arrow+'</a>'
   +(!isDone&&!locked?'<button type="button" class="fr-mark" data-act="mark">I’ve done this</button>':'')
   +(preview&&preview!==Math.min(c,4)?'<button type="button" class="fr-mark" data-act="back">Back to your current step</button>':'')+'</div></div>'
   +art(S.art,c)+'</div>';
 }
 var path='<ol class="fr-path" aria-label="Your first steps">'+STEPS.map(function(x,i){var n=i+1,state=n<c?'done':n===c?'cur':'lock';
   return '<li class="'+(n<=c&&n>1?'lit':'')+'"><button type="button" class="fr-node '+state+'" data-i="'+n+'" aria-pressed="'+(n===show&&!(done&&!preview))+'"'+(n===c?' aria-current="step"':'')+' aria-label="Step '+n+': '+esc(x.k)+(state==='done'?' (done)':state==='lock'?' (locked)':' (current)')+'"><span class="n">'+(state==='done'?IC.check:state==='lock'?IC.lock:n)+'</span><span class="t">'+esc(x.k)+'</span><span class="s">'+(state==='done'?'Done':state==='cur'?esc(x.s):'Locked')+'</span></button></li>';}).join('')+'</ol>';
 var open=GHOST.filter(function(g){return g.u<c;}).length;
 var ghosts='<section class="fr-card"><div class="fr-h"><h3>Your dashboard, coming alive</h3></div><p class="fr-sub">'+(done?'Everything’s unlocked. Real data replaces these as it arrives.':'Each step lights up part of this page. Here’s what’s waiting.')+'</p><div class="fr-ghosts">'
  +GHOST.map(function(g){var st=g.u<c?'open':g.u===c?'next':'';return '<div class="fr-g '+st+'"><span class="k">'+esc(g.t)+'</span>'+ghostViz(g)+'<span class="tag">'+(st==='open'?IC.check+'Unlocked':IC.lock+'After step '+g.u)+'</span></div>';}).join('')
  +'</div><div class="fr-meter"><span><b>'+open+' of '+GHOST.length+'</b> unlocked</span><span class="bar"><i style="width:'+Math.round(open/GHOST.length*100)+'%"></i></span></div></section>';
 var side=SIDE==='candidate'
  ?'<aside class="fr-card"><div class="fr-h"><h3>Good first challenges</h3><a href="Candidate - Webapp copy.html">Browse all</a></div><p class="fr-sub">Short, well-scoped and paid. A strong first score matters more than a big one.</p><div class="fr-picks">'
    +PICKS.map(function(p){return '<a class="fr-pick" href="Candidate - Webapp copy.html"><span class="ty '+(p.ty==='Bounty'?'b':p.ty==='Hiring'?'h':'')+'">'+p.ty+'</span><b>'+esc(p.t)+'</b><em>'+esc(p.m)+'</em><span class="r">'+esc(p.r)+'</span></a>';}).join('')
    +(c<2?'<p class="fr-note">'+IC.spark+'<span>Finish your profile and these turn into personal match scores.</span></p>':'')+'</div></aside>'
  :'<aside class="fr-card fr-new"><div class="fr-h"><h3>Create your first challenge</h3></div><p class="fr-sub">Share a real problem your team is working on, and Vesta turns it into a scoped, paid challenge.</p><ol class="fr-flow" aria-label="How a new challenge works"><li><span class="i">'+IC.chat+'</span><b>Describe the problem</b><em>In your own words</em></li><li><span class="i">'+IC.spark+'</span><b>Vesta drafts it</b><em>Brief, rules and scoring</em></li><li><span class="i">'+IC.send+'</span><b>Publish as a job, bounty or hiring challenge</b><em>Challenges add a timeline and reward</em></li></ol><a class="fr-go fr-new-go" href="Company - Challenges.html#new">New challenge'+IC.arrow+'</a></aside>';
 var live='<div class="fr-live"><div class="fr-avs">'+AV.map(function(a){return '<img src="assets/av/'+a+'.jpg" alt="">';}).join('')+'</div><p><span class="dotlive"></span>'+(SIDE==='candidate'?'<b>417 gladiators</b> are competing this week · <b>$48,200</b> paid out this month':'<b>62 engineers</b> on theColosseum match NimbusLab’s stack · <b>417</b> are competing this week')+'</p><a href="'+(SIDE==='candidate'?'Candidate':'Company')+' - Help.html#vesta">'+IC.chat+'Questions? Ask Vesta</a></div>';
 wrap.innerHTML=hero+path+(preview&&preview!==Math.min(c,4)?'':'')+'<div class="fr-grid">'+ghosts+side+'</div>'+live;
}
function setGreeting(on){if(!h1)return;if(on){h1.innerHTML='Welcome to the arena, '+esc(NAME);if(dateP)dateP.textContent=SIDE==='candidate'?'Four steps to your first win. Most people finish in a day.':'Four steps to your first hire through a challenge.';}else{h1.innerHTML=h1Orig;if(dateP)dateP.textContent=dateOrig;}}
var lastKey='';
function sync(force){var on=root.getAttribute('data-tw-firstrun-state')==='new';root.setAttribute('data-fr',on?'new':'active');setGreeting(on);var k=on+'|'+cur()+'|'+preview;if(on&&(force||k!==lastKey))render();lastKey=on?k:'';}

wrap.addEventListener('click',function(e){
 var n=e.target.closest('.fr-node');if(n){var i=+n.getAttribute('data-i'),c=cur();preview=(i===Math.min(c,4)&&c<=4)?null:i;render();var f=wrap.querySelector('.fr-node[data-i="'+i+'"]');if(f)f.focus({preventScroll:true});if(matchMedia('(max-width:640px)').matches){var hh=wrap.querySelector('.fr-hero');if(hh){var r=hh.getBoundingClientRect();if(r.top<64||r.top>innerHeight*.6)window.scrollTo({top:scrollY+r.top-140,behavior:'smooth'});}}return;}
 var a=e.target.closest('[data-act]');if(!a)return;var act=a.getAttribute('data-act');
 if(act==='mark'){var nx=cur()+1;preview=null;if(hm){hm=nx>4?['','done']:['',String(nx)];}window.TCTweaks?TCTweaks.set('firstrun','step',nx>4?'done':String(nx)):(root.setAttribute('data-tw-firstrun-step',nx>4?'done':String(nx)),render());window.scrollTo({top:0,behavior:'smooth'});}
 else if(act==='back'){preview=null;render();}
 else if(act==='full'){preview=null;if(hm){hm=null;try{history.replaceState(null,'',location.pathname+location.search);}catch(x){}}window.TCTweaks?TCTweaks.set('firstrun','state','active'):(root.setAttribute('data-tw-firstrun-state','active'),sync());}});
wrap.addEventListener('submit',function(e){var f=e.target.closest('[data-act="ask"]');if(!f)return;e.preventDefault();var v=f.querySelector('input').value.trim();try{if(v)sessionStorage.setItem('tc-first-brief',v);}catch(x){}location.href='Company - Challenges.html';});

/* URL override for previews on phones: #new-user, #new-user-2 … #new-user-done */
var hm=location.hash.match(/^#new-user(?:-(\d|done))?$/);
var defStep='1';
if(window.TCTweaks)TCTweaks.register({id:'firstrun',title:'Dashboard state',controls:[
 {key:'state',label:'Account',def:'new',options:[['active','Active account'],['new','New user (first run)']]},
 {key:'step',label:'New-user progress',def:defStep,options:[['1','Step 1'],['2','Step 2'],['3','Step 3'],['4','Step 4'],['done','All steps done']]}
],apply:function(){if(hm)force();preview=null;sync();}});
function force(){root.setAttribute('data-tw-firstrun-state','new');root.setAttribute('data-tw-firstrun-step',hm[1]||defStep);}
if(hm){force();document.addEventListener('click',function(e){if(hm&&e.target.closest&&e.target.closest('.tw-panel')){hm=null;try{history.replaceState(null,'',location.pathname+location.search);}catch(x){}}},true);}
if(!root.getAttribute('data-tw-firstrun-state'))root.setAttribute('data-tw-firstrun-state','new');
(function(){var F='tc-firstrun-def-new1';try{if(!localStorage.getItem(F)){localStorage.setItem(F,'1');if(window.TCTweaks&&TCTweaks.set){TCTweaks.set('firstrun','state','new');TCTweaks.set('firstrun','step','1');}else{root.setAttribute('data-tw-firstrun-state','new');root.setAttribute('data-tw-firstrun-step','1');}}}catch(e){}})();
if(!root.getAttribute('data-tw-firstrun-step'))root.setAttribute('data-tw-firstrun-step',defStep);
sync();
})();

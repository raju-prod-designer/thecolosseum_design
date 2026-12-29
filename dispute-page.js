/* Dispute page for the company and the winner. Mounts into #dispute[data-side="company|candidate"].
   List of disputes theColosseum has asked this party about, plus one page per dispute (#D-322):
   questions to this party only, the party's own replies, the reply dialog and the decision. */
(function(){
var root=document.getElementById('dispute');if(!root||!window.TCDisputes)return;
var DS=window.TCDisputes,SIDE=root.getAttribute('data-side')==='company'?'company':'candidate',CO=SIDE==='company';
var ui={role:'full',dlg:null};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function money(n){return '$'+Math.round(n).toLocaleString('en-US');}
function day(t){return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function dm(t){return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
var IC={back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',q:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9"/><path d="M12 17.2h.01"/></svg>',
 check:'<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',scale:'<svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 21h14"/><path d="M3 9l4-6 4 6a4 4 0 0 1-8 0z"/><path d="M13 9l4-6 4 6a4 4 0 0 1-8 0z"/><path d="M7 3h10"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',x:'<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
 send:'<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',lock:'<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'};
var CSS=`
.page.dp{max-width:820px}
.dp-hd{margin:0 0 24px}.dp-hd h1{font-family:"P22Mackinac",serif;font-weight:500;font-size:32px;letter-spacing:-.02em;line-height:1.12;margin:0 0 6px}
.dp-hd p{font-size:14.5px;color:var(--t-body);margin:0;max-width:62ch;text-wrap:pretty}
.dp-back{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--ink2);text-decoration:none;margin:0 0 16px}
.dp-back svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dp-list{display:grid;gap:10px}
.dp-item{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:center;padding:16px 18px;border:1px solid var(--line);border-radius:16px;background:#fff;text-decoration:none;color:inherit;transition:border-color .15s}
.dp-item:hover{border-color:#cfccc5;color:inherit}
.dp-item b{font-size:15px;font-weight:700;color:var(--ink2)}
.dp-item .m{grid-column:1;font-size:12.5px;color:var(--t-mute)}
.dp-item .r{grid-column:2;grid-row:1/3;display:grid;justify-items:end;gap:6px;font-size:12px;color:var(--t-mute);text-align:right}
.dp-id{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;color:var(--t-mute)}
.dp-st{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;border-radius:999px;padding:4px 10px;white-space:nowrap}
.dp-st i{width:6px;height:6px;border-radius:50%;background:currentColor}
.dp-st.need{color:#8a5f18;background:rgba(201,138,58,.16)}.dp-st.rev{color:oklch(0.45 0.1 255);background:oklch(0.62 0.1 255 / .1)}.dp-st.done{color:#2f6d4a;background:rgba(47,109,74,.09)}
.dp-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;font-size:13px;color:var(--t-mute);font-weight:600;margin:10px 0 0}
.dp-meta a{color:var(--ink2);text-decoration:underline;text-underline-offset:2px;text-decoration-color:var(--line)}
.dp-sec{border:1px solid var(--line);border-radius:18px;background:#fff;padding:22px 24px;margin:16px 0 0}
.dp-sec h2{font-family:"P22Mackinac",serif;font-weight:500;font-size:20px;letter-spacing:-.01em;margin:0 0 4px;color:var(--ink2)}
.dp-sec>p{margin:0 0 14px;font-size:13.5px;line-height:1.6;color:var(--t-body)}
.dp-kv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--line);border-radius:14px;overflow:hidden}
.dp-kv div{padding:12px 14px;min-width:0}.dp-kv div+div{border-left:1px solid var(--line)}
.dp-kv span{display:block;font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;font-weight:700;color:var(--t-faint)}
.dp-kv b{display:block;font-size:14px;font-weight:600;color:var(--ink2);margin-top:4px;font-variant-numeric:tabular-nums}
.dp-own{font-size:13.5px;line-height:1.6;color:var(--ink2);background:#fbfaf8;border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:12px 0 0}
.dp-own em{display:block;font-style:normal;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--t-faint);margin:0 0 4px}
.dp-out{border-radius:18px;padding:20px 22px;margin:18px 0 0;display:flex;gap:14px;background:rgba(47,109,74,.07);border:1px solid rgba(47,109,74,.18)}
.dp-out.amber{background:rgba(201,138,58,.09);border-color:rgba(201,138,58,.25)}
.dp-out .ic{width:40px;height:40px;border-radius:12px;background:#fff;display:grid;place-items:center;flex:none}
.dp-out .ic svg{width:20px;height:20px;fill:none;stroke:#2f6d4a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dp-out.amber .ic svg{stroke:#8a5f18}
.dp-out h3{font-family:"P22Mackinac",serif;font-weight:500;font-size:21px;margin:0 0 2px;color:var(--ink2)}
.dp-out .d{font-size:12.5px;color:var(--t-mute);font-weight:600;margin:0 0 10px}
.dp-out .why{font-size:13.5px;line-height:1.6;color:var(--ink2);margin:0}
.dp-out .why b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--t-mute);margin:0 0 3px}
.dp-out .amts{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
.dp-out .amts span{font-size:12.5px;font-weight:700;background:#fff;border-radius:999px;padding:5px 11px;color:var(--ink2)}
.dp-q{border:1px solid var(--line);border-radius:16px;padding:16px 18px}
.dp-q+.dp-q{margin-top:10px}
.dp-qh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;font-weight:600;color:var(--t-mute)}
.dp-qh .who{display:inline-flex;align-items:center;gap:7px;color:var(--ink2)}
.dp-qh .who svg{width:16px;height:16px;fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round}
.dp-qt{font-size:14px;line-height:1.6;color:var(--ink2);margin:10px 0 0;white-space:pre-wrap}
.dp-rb{font-size:12px;color:var(--t-mute);margin:8px 0 0}
.dp-reps{display:grid;gap:8px;margin:14px 0 0;padding:0 0 0 14px;border-left:2px solid var(--line)}
.dp-rep{font-size:13.5px;line-height:1.55;color:var(--t-body);white-space:pre-wrap}
.dp-rep em{display:block;font-style:normal;font-size:11.5px;font-weight:700;color:var(--t-faint);margin:0 0 2px}
.dp-qa{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0 0}
.dp-note{font-size:12.5px;color:var(--t-mute)}
.dp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:42px;padding:0 20px;border-radius:999px;border:1px solid var(--ink2);background:var(--ink2);color:#fff;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:none;white-space:nowrap}
.dp-btn:hover{background:var(--blue);border-color:var(--blue);color:#fff}.dp-btn[disabled]{opacity:.45;cursor:default;background:var(--ink2);border-color:var(--ink2)}
.dp-btn.ghost{background:#fff;color:var(--ink2);border-color:var(--line);font-weight:600}.dp-btn.ghost:hover{border-color:var(--ink2);color:var(--ink2);background:#fff}
.dp-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dp-rv{border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:#fbfaf8}
.dp-rv .h{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:var(--ink2)}
.dp-stars{display:inline-flex;gap:1px}.dp-stars svg{width:14px;height:14px;fill:#c9a24a;stroke:none}.dp-stars svg.off{fill:#e2dfd8}
.dp-rv p{margin:8px 0 0;font-size:13.5px;line-height:1.55;color:var(--t-body)}
.dp-tl{display:grid;gap:8px;font-size:13px;color:var(--t-body)}.dp-tl div{display:grid;grid-template-columns:90px minmax(0,1fr);gap:10px}.dp-tl em{font-style:normal;color:var(--t-faint);font-weight:600;font-size:12px}
.dp-empty{border:1px dashed #d6d3cc;border-radius:16px;padding:34px 20px;text-align:center;font-size:13.5px;color:var(--t-body)}
.dp-empty b{display:block;font-size:15px;color:var(--ink2);margin:0 0 4px}
.dp-err{display:flex;gap:10px;padding:12px 14px;border-radius:12px;background:oklch(0.62 0.14 25 / .07);border:1px solid oklch(0.62 0.14 25 / .2);font-size:13px;line-height:1.5;color:var(--t-body)}
/* reply dialog */
.dp-mb{position:fixed;inset:0;z-index:650;display:none;align-items:center;justify-content:center;padding:28px;background:rgba(28,28,26,.3);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}
.dp-mb.on{display:flex}
.dp-md{position:relative;width:min(560px,100%);box-sizing:border-box;background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 24px 60px rgba(28,28,26,.22);padding:26px 28px 24px;max-height:90vh;overflow:auto;scrollbar-width:none}
.dp-md::-webkit-scrollbar{display:none}
.dp-md h3{font-family:"P22Mackinac",serif;font-weight:500;font-size:21px;margin:0 0 4px;padding-right:40px;color:var(--ink2)}
.dp-md .sub{font-size:13px;color:var(--t-mute);margin:0 0 16px;line-height:1.5}
.dp-x{position:absolute;top:18px;right:20px;width:32px;height:32px;border:0;background:var(--field);border-radius:50%;cursor:pointer;display:grid;place-items:center}
.dp-x svg{width:14px;height:14px;stroke:var(--ink2);stroke-width:2;fill:none;stroke-linecap:round}
.dp-ctx{display:grid;gap:10px;max-height:240px;overflow:auto;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:#fbfaf8;margin:0 0 16px}
.dp-ctx .cq{font-size:13px;line-height:1.5;color:var(--ink2)}
.dp-ctx .cq em{display:block;font-style:normal;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--t-faint);margin:0 0 2px}
.dp-ctx .cq.on{padding:10px 12px;margin:0 -6px;border-radius:10px;background:#fff;box-shadow:inset 3px 0 0 var(--blue)}
.dp-ctx .cr{font-size:12.5px;line-height:1.5;color:var(--t-body);padding-left:12px;border-left:2px solid var(--line)}
.dp-ctx .cr em{display:block;font-style:normal;font-size:11px;font-weight:700;color:var(--t-faint)}
.dp-lbl{display:block;font-size:13px;font-weight:700;color:var(--ink2);margin:0 0 7px}
.dp-ta{width:100%;box-sizing:border-box;min-height:130px;resize:vertical;font:inherit;font-size:14px;line-height:1.55;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:14px;padding:12px 14px;outline:none}
.dp-ta:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}.dp-ta.bad{border-color:oklch(0.6 0.13 25)}
.dp-cnt{font-size:11.5px;color:var(--t-faint);text-align:right;margin:4px 0 12px}
.dp-fe{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:10px 0 0}.dp-fe:empty{display:none}
.dp-lockn{display:flex;gap:8px;font-size:12px;color:var(--t-mute);line-height:1.5;margin:12px 0 0}.dp-lockn svg{width:14px;height:14px;flex:none;fill:none;stroke:var(--t-mute);stroke-width:2;stroke-linecap:round;margin-top:2px}
.dp-acts{display:flex;justify-content:flex-end;gap:10px;margin:18px 0 0}
@media (max-width:640px){.dp-hd h1{font-size:27px}.dp-sec{padding:18px 16px}.dp-kv{grid-template-columns:minmax(0,1fr)}.dp-kv div+div{border-left:0;border-top:1px solid var(--line)}
 .dp-item{grid-template-columns:minmax(0,1fr);}.dp-item .r{grid-column:1;grid-row:auto;justify-items:start;text-align:left;display:flex;gap:10px;align-items:center}
 .dp-qa .dp-btn{width:100%;height:48px}.dp-out{flex-direction:column}
 .dp-mb{padding:0;align-items:flex-end}.dp-md{width:100%;border:0;border-radius:22px 22px 0 0;padding:12px 18px calc(20px + env(safe-area-inset-bottom));max-height:92dvh}
 .dp-md::before{content:"";display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto 14px}.dp-x{top:12px;right:12px;width:36px;height:36px}
 .dp-acts{flex-direction:column-reverse}.dp-acts .dp-btn{width:100%;height:48px}.dp-ta{font-size:16px}.dp-tl div{grid-template-columns:minmax(0,1fr)}}
`;
var st=document.createElement('style');st.id='dp-css';st.textContent=CSS;document.head.appendChild(st);
function stars(n){var h='';for(var i=1;i<=5;i++)h+=IC.star.replace('<svg','<svg'+(i>n?' class="off"':''));return '<span class="dp-stars" aria-label="'+n+' of 5 stars">'+h+'</span>';}
function stOf(d){if(d.status==='resolved')return '<span class="dp-st done"><i></i>Decided</span>';var w=DS.qsFor(d,SIDE).some(function(q){return !q.replies.length;});return w?'<span class="dp-st need"><i></i>Reply needed</span>':'<span class="dp-st rev"><i></i>Under review</span>';}
function title(d){return d.kind==='review'?'Reported review by '+d.review.by:d.chal;}
function placeLink(d){return CO?'Company - Funds Escrow.html':'Candidate - Settings.html#earnings';}
function listView(){var L=DS.mine(SIDE);
 root.innerHTML='<div class="dp-hd"><h1>Disputes</h1><p>'+(CO?'Disputes theColosseum has asked you about. You\u2019ll find our questions, your replies and the decision here.':'Questions theColosseum has asked you about a paused reward, your replies and the decision.')+'</p></div>'
  +(L.length?'<div class="dp-list">'+L.map(function(d){var q=DS.qsFor(d,SIDE).filter(function(x){return !x.replies.length;})[0];
   return '<a class="dp-item" href="#'+d.id+'"><b>'+esc(title(d))+'</b><span class="m"><span class="dp-id">'+d.id+'</span> \u00b7 '+esc(d.type)+(d.kind==='payout'?' \u00b7 '+esc(d.place)+' place \u00b7 '+money(d.amt):'')+'</span><span class="r">'+stOf(d)+'<span>'+(d.status==='resolved'?esc(DS.outcomeLabel(d,SIDE))+', '+dm(d.res.t):q?'Reply by '+dm(DS.replyBy(q)):'Opened '+dm(d.opened))+'</span></span></a>';}).join('')+'</div>'
  :'<div class="dp-empty"><b>No disputes</b>When theColosseum has a question for you about a dispute, it shows up here and in your notifications.</div>');}
function outcomeCard(d){var r=d.res,lab=DS.outcomeLabel(d,SIDE),amts='';
 if(d.kind==='payout'){var a=d.amt;
  if(r.k==='released')amts='<span>'+money(a)+(CO?' paid to '+esc(d.cand):' paid to you')+'</span>';
  else if(r.k==='returned')amts='<span>'+money(a)+(CO?' back in your wallet':' returned to '+esc(d.co))+'</span>';
  else amts='<span>'+money(a*r.split/100)+(CO?' to '+esc(d.cand):' to you')+'</span><span>'+money(a*(100-r.split)/100)+(CO?' back to your wallet':' to '+esc(d.co))+'</span>';}
 var amber=(r.k==='returned'&&!CO)||(r.k==='released'&&CO)||(d.kind==='review'&&r.k==='kept');
 return '<div class="dp-out'+(amber?' amber':'')+'"><span class="ic">'+IC.scale+'</span><div><h3>'+esc(lab)+'</h3><p class="d">Decided '+day(r.t)+'</p><p class="why"><b>theColosseum\u2019s reasoning</b>'+esc(r.reason)+'</p>'+(amts?'<div class="amts">'+amts+'</div>':'')+'</div></div>';}
function detail(id){var d=DS.get(id);
 if(!d||!DS.visible(d,SIDE)){root.innerHTML='<a class="dp-back" href="#">'+IC.back+'All disputes</a><div class="dp-empty"><b>We couldn\u2019t find dispute '+esc(id)+'</b>It may not involve your account, or theColosseum hasn\u2019t asked you about it yet.</div>';return;}
 DS.readNotif(SIDE,id);
 var Q=DS.qsFor(d,SIDE);
 var h='<a class="dp-back" href="#">'+IC.back+'All disputes</a><div class="dp-hd" style="margin:0"><h1>'+esc(title(d))+'</h1><div class="dp-meta"><span class="dp-id">'+d.id+'</span>'+stOf(d)+'<span>'+esc(d.type)+'</span>'+(d.kind==='payout'?'<a href="'+placeLink(d)+'">'+(CO?'See it in Funds':'See it in Earnings')+'</a>':'')+'</div></div>';
 if(d.status==='resolved')h+=outcomeCard(d);
 if(d.kind==='payout')h+='<div class="dp-sec"><div class="dp-kv"><div><span>Place</span><b>'+esc(d.place)+'</b></div><div><span>'+(CO?'Reward':'Your reward')+'</span><b>'+money(d.amt)+'</b></div><div><span>'+(d.status==='resolved'?'Status':'While under review')+'</span><b>'+(d.status==='resolved'?'Settled':'Paused in escrow')+'</b></div></div>'
  +(CO?'<div class="dp-own"><em>Your reason for the dispute</em>'+esc(d.reason)+(d.files&&d.files.length?TCFiles.chips(d.files):'')+'</div>':'')+'</div>';
 else h+='<div class="dp-sec"><h2>The reported review</h2><p>'+(d.status==='resolved'?'This is what you reported.':'It stays on your profile while theColosseum reviews it.')+'</p><div class="dp-rv"><div class="h">'+esc(d.review.by)+stars(d.review.stars)+'<span style="font-weight:600;color:var(--t-faint)">'+esc(d.review.when)+'</span></div><p>'+esc(d.review.text)+'</p></div><div class="dp-own"><em>Your reason for reporting it</em>'+esc(d.reason)+'</div></div>';
 h+='<div class="dp-sec"><h2>Questions from theColosseum</h2><p>'+(CO?'Only you see these questions and your replies.':'Only you see these questions and your replies. The company doesn\u2019t see them.')+'</p>'
  +Q.map(function(q){var can=DS.canReply(d,q),ans=q.replies.length>0;
   return '<div class="dp-q"><div class="dp-qh"><span class="who">'+IC.q+'theColosseum \u00b7 '+dm(q.t)+'</span>'+(ans?'<span class="dp-st done"><i></i>Answered</span>':d.status==='resolved'?'<span class="dp-st rev"><i></i>Closed</span>':'<span class="dp-st need"><i></i>Waiting for your reply</span>')+'</div>'
    +'<p class="dp-qt">'+esc(q.text)+'</p>'+(!ans&&d.status!=='resolved'?'<p class="dp-rb">Please reply by '+day(DS.replyBy(q))+'.</p>':'')
    +(q.replies.length?'<div class="dp-reps">'+q.replies.map(function(r){return '<div class="dp-rep"><em>You \u00b7 '+dm(r.t)+'</em>'+esc(r.text)+(r.files&&r.files.length?TCFiles.chips(r.files):'')+'</div>';}).join('')+'</div>':'')
    +'<div class="dp-qa">'+(can?'<button class="dp-btn'+(ans?' ghost':'')+'" type="button" data-reply="'+q.id+'">'+(ans?'Add another reply':'Reply')+'</button>':'')+(d.status==='resolved'?'<span class="dp-note">Replies closed when the dispute was decided.</span>':!can?'<span class="dp-note">You\u2019ve sent 5 replies to this question, the most allowed.</span>':ans?'<span class="dp-note">'+q.replies.length+' of 5 replies sent.</span>':'')+'</div></div>';}).join('')+'</div>';
 if(d.status!=='resolved')h+='<p class="dp-note" style="margin:14px 2px 0">theColosseum decides within 5 days of the dispute being opened. You\u2019ll get an email and a notification with the decision and the reasoning.</p>';
 root.innerHTML=h;}
function route(){var h=decodeURIComponent(location.hash.slice(1));if(/^D-\d+$/i.test(h))detail(h.toUpperCase());else listView();window.scrollTo(0,0);}
/* reply dialog */
var mb=document.createElement('div');mb.className='dp-mb';mb.innerHTML='<div class="dp-md" role="dialog" aria-modal="true" aria-labelledby="dpT"></div>';document.body.appendChild(mb);var md=mb.firstChild,files=null;
function closeDlg(){mb.classList.remove('on');ui.dlg=null;}
mb.addEventListener('click',function(e){if(e.target===mb)closeDlg();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mb.classList.contains('on'))closeDlg();});
function openDlg(id,qid){var d=DS.get(id),Q=d?DS.qsFor(d,SIDE):[];ui.dlg={id:id,qid:qid};
 md.innerHTML='<button class="dp-x" type="button" aria-label="Close">'+IC.x+'</button><h3 id="dpT">Reply to theColosseum</h3><p class="sub">'+esc(id)+' \u00b7 '+esc(d?title(d):'')+'</p>'
  +'<div class="dp-ctx">'+Q.map(function(q){return '<div class="cq'+(q.id===qid?' on':'')+'"><em>Question \u00b7 '+dm(q.t)+(q.id===qid?' \u00b7 replying to this':'')+'</em>'+esc(q.text)+'</div>'+q.replies.map(function(r){return '<div class="cr"><em>You \u00b7 '+dm(r.t)+'</em>'+esc(r.text)+(r.files&&r.files.length?'<br>'+r.files.map(function(f){return '\ud83d\udcce '+esc(f);}).join(', '):'')+'</div>';}).join('');}).join('')+'</div>'
  +'<label class="dp-lbl" for="dpTa">Your reply</label><textarea class="dp-ta" id="dpTa" maxlength="5000" placeholder="Answer the question as fully as you can"></textarea><p class="dp-cnt" id="dpCnt">0 / 5,000</p>'
  +'<span class="dp-lbl">Files<span style="font-weight:500;color:var(--t-faint);margin-left:6px">Optional</span></span><div id="dpFiles"></div>'
  +'<p class="dp-fe" id="dpErr" role="alert"></p><p class="dp-lockn">'+IC.lock+'Replies can\u2019t be edited or deleted once sent. Only theColosseum sees them.</p>'
  +'<div class="dp-acts"><button class="dp-btn ghost" type="button" data-dlg="x">Cancel</button><button class="dp-btn" type="button" data-dlg="send">Send reply'+IC.send+'</button></div>';
 files=TCFiles.mount(md.querySelector('#dpFiles'));mb.classList.add('on');md.querySelector('.dp-x').onclick=closeDlg;setTimeout(function(){var t=md.querySelector('#dpTa');if(t)t.focus();},40);}
md.addEventListener('input',function(e){if(e.target.id==='dpTa'){e.target.classList.remove('bad');md.querySelector('#dpCnt').textContent=e.target.value.length.toLocaleString()+' / 5,000';md.querySelector('#dpErr').textContent='';}});
md.addEventListener('click',function(e){var b=e.target.closest('[data-dlg]');if(!b)return;if(b.getAttribute('data-dlg')==='x'){closeDlg();return;}
 var ta=md.querySelector('#dpTa'),er=md.querySelector('#dpErr'),v=ta.value.trim(),d=DS.get(ui.dlg.id);
 function bad(m){er.textContent=m;}
 if(!d)return bad('We couldn\u2019t find this dispute. It may have been closed. Go back to your disputes and try again.');
 if(CO&&ui.role==='none')return bad('You don\u2019t have permission to reply. Ask your workspace owner for Funds or Hiring decisions access.');
 if(d.status==='resolved')return bad('This dispute has already been decided, so replies are closed.');
 var q=(d.qs||[]).filter(function(x){return x.id===ui.dlg.qid;})[0];if(q&&q.replies.length>=DS.MAXR)return bad('You\u2019ve already sent 5 replies to this question.');
 if(!v){ta.classList.add('bad');ta.focus();return bad('Write a reply (up to 5,000 characters).');}
 if(files.busy())return bad('Wait for your files to finish checking.');
 if(files.problems())return bad('Remove the files that failed or were blocked before sending.');
 b.disabled=true;b.textContent='Sending\u2026';
 setTimeout(function(){var r=DS.reply(d.id,ui.dlg.qid,v,files.names());if(r!=='ok'){b.disabled=false;b.innerHTML='Send reply'+IC.send;return bad(r==='decided'?'This dispute has already been decided, so replies are closed.':r==='max'?'You\u2019ve already sent 5 replies to this question.':'We couldn\u2019t find this dispute.');}
  closeDlg();route();toast('Reply sent');},600);});
root.addEventListener('click',function(e){var b=e.target.closest('[data-reply]');if(b){var h=decodeURIComponent(location.hash.slice(1)).toUpperCase();openDlg(h,b.getAttribute('data-reply'));}});
function toast(m){var el=document.getElementById('dpToast');if(!el){el=document.createElement('div');el.id='dpToast';el.style.cssText='position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:900;background:var(--ink2);color:#fff;font-size:13px;font-weight:600;padding:11px 18px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.2);opacity:0;transition:opacity .2s;pointer-events:none';document.body.appendChild(el);}el.textContent=m;el.style.opacity='1';clearTimeout(toast.h);toast.h=setTimeout(function(){el.style.opacity='0';},2200);}
window.addEventListener('hashchange',route);
DS.on(function(){if(!mb.classList.contains('on'))route();});
function tw(){if(!window.TCTweaks||tw.done)return;tw.done=1;var c=[{key:'reset',label:'Sample data',def:'keep',options:[['keep','Keep my changes'],['reset','Reset sample disputes']]}];
 if(CO)c.unshift({key:'role',label:'Your access',def:'full',options:[['full','Funds access'],['none','No Funds or decision access']]});
 TCTweaks.register({id:'disputes-'+SIDE,title:'Disputes (prototype)',controls:c,apply:function(s){ui.role=s.role||'full';if(s.reset==='reset'){DS.reset();setTimeout(function(){TCTweaks.set('disputes-'+SIDE,'reset','keep');},0);route();}}});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tw);else setTimeout(tw,0);
route();
})();

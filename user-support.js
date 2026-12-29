/* Support for candidates and companies: raise a ticket, My tickets, ticket thread.
   Mounts into #support[data-side="candidate|company"]. Data: support-store.js (shared with Ops). */
(function(){
var root=document.getElementById('support');if(!root||!window.TCSupport)return;
var SUP=window.TCSupport,SIDE=root.getAttribute('data-side')==='company'?'company':'candidate';
var WHO=SIDE==='company'?'NimbusLab':'Marcus Vela',PER=8,H=3600000;
var ABOUT={candidate:[['Cut p99 latency on the scheduler','Challenge','Candidate - Webapp copy.html'],['Idempotent job queue under retries','Your entry','Candidate - My applications.html'],['Platform Reliability Lead · Aurora Systems','Job application','Candidate - My applications.html'],['Leader election under network partition','Reward','Candidate - Settings.html']],
 company:[['Idempotent job queue under retries','Challenge','Company - Challenges.html'],['Backfill 10× ingestion without downtime','Challenge','Company - Challenges.html'],['Platform Reliability Lead','Job','Company - Challenges.html'],['Funds history','Funds','Company - Funds Escrow.html']]}[SIDE];
var LBL={open:'Waiting on support',pending:'Waiting on you',resolved:'Resolved'};
var ui={f:'all',page:0,sel:null,mobileThread:false,loading:true,err:false,net:'ok',data:'sample',draft:{},confirmClose:false,sent:null};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function ago(t){var m=Math.round((Date.now()-t)/60000);if(m<1)return 'just now';if(m<60)return m+'m ago';var h=Math.round(m/60);if(h<24)return h+'h ago';var d=Math.round(h/24);return d+'d ago';}
function stamp(t){var d=new Date(t);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+', '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});}
var IC={plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',send:'<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',check:'<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',alert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.5h.01"/></svg>',link:'<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',inbox:'<svg viewBox="0 0 24 24"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>',wifi:'<svg viewBox="0 0 24 24"><path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.6a10 10 0 0 1 5.2-2.6"/><path d="M19 12.6a10 10 0 0 0-2.6-1.8"/><path d="M12 20h.01"/></svg>'};
var CSS=`
.page.sp{max-width:1080px}
.sp-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding:0 0 22px;border-bottom:1px solid var(--line);margin:0 0 20px}
.sp-hd h1{font-family:"P22Mackinac",serif;font-weight:500;font-size:32px;letter-spacing:-.02em;line-height:1.1;margin:0 0 6px}
.sp-hd p{font-size:14.5px;color:var(--t-body);margin:0;max-width:58ch;text-wrap:pretty}
.sp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 22px;border-radius:999px;border:1px solid var(--ink2);background:var(--ink2);color:#fff;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s;text-decoration:none;flex:none;white-space:nowrap}
.sp-btn:hover{background:var(--blue);border-color:var(--blue);color:#fff}.sp-btn[disabled]{opacity:.45;cursor:default;background:var(--ink2);border-color:var(--ink2)}
.sp-btn.ghost{background:#fff;color:var(--ink2);border-color:var(--line);font-weight:600}.sp-btn.ghost:hover{border-color:var(--ink2);color:var(--ink2);background:#fff}
.sp-btn.sm{height:38px;padding:0 16px;font-size:13px}
.sp-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sp-segs{display:flex;gap:4px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;background:var(--field);border-radius:999px;padding:3px;width:max-content;max-width:100%}
.sp-segs::-webkit-scrollbar{display:none}
.sp-segs button{display:inline-flex;align-items:center;gap:7px;flex:none;height:32px;padding:0 14px;border-radius:999px;border:0;background:none;font:inherit;font-size:12.5px;font-weight:600;color:var(--t-body);cursor:pointer;white-space:nowrap}
.sp-segs button.on{background:#fff;color:var(--ink2);box-shadow:0 1px 3px rgba(0,0,0,.08)}
.sp-segs i{width:7px;height:7px;border-radius:50%;background:#c98a3a}
.sp-wrap{display:grid;grid-template-columns:minmax(0,370px) minmax(0,1fr);border:1px solid var(--line);border-radius:16px;overflow:hidden;margin-top:16px;min-height:560px;background:#fff}
.sp-q{border-right:1px solid var(--line);display:flex;flex-direction:column;min-width:0}
.sp-ql{flex:1;overflow:auto;max-height:680px}
.sp-row{display:flex;flex-direction:column;gap:6px;width:100%;text-align:left;font:inherit;background:#fff;border:0;border-top:1px solid var(--line);padding:14px 18px;cursor:pointer}
.sp-row:first-child{border-top:0}.sp-row:hover{background:#fcfcfb}.sp-row.on{background:var(--field)}
.sp-r1{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--t-faint);font-weight:600}
.sp-id{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;letter-spacing:.02em;color:var(--t-mute)}
.sp-row b{font-size:13.5px;font-weight:700;color:var(--ink2);line-height:1.35}
.sp-r3{font-size:12.5px;color:var(--t-mute)}
.sp-st{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;border-radius:999px;padding:3px 9px;white-space:nowrap}
.sp-st i{width:6px;height:6px;border-radius:50%;background:currentColor}
.sp-st.open{color:oklch(0.45 0.1 255);background:oklch(0.62 0.1 255 / .1)}
.sp-st.pending{color:#8a5f18;background:rgba(201,138,58,.16)}
.sp-st.resolved{color:#2f6d4a;background:rgba(47,109,74,.09)}
.sp-pg{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-top:1px solid var(--line);background:#fbfaf8;font-size:12px;font-weight:600;color:var(--t-faint)}
.sp-pg div{display:flex;gap:4px}.sp-pg button{min-width:30px;height:30px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:0 10px}.sp-pg button[disabled]{opacity:.4;cursor:default}
.sp-th{display:flex;flex-direction:column;min-width:0}
.sp-thh{padding:20px 24px 16px;border-bottom:1px solid var(--line);display:grid;gap:10px}
.sp-thh h2{font-family:"P22Mackinac",serif;font-weight:500;font-size:22px;letter-spacing:-.02em;line-height:1.2;margin:0}
.sp-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;font-size:12.5px;color:var(--t-mute);font-weight:600}
.sp-meta a{display:inline-flex;align-items:center;gap:5px;color:var(--ink2);text-decoration:underline;text-underline-offset:2px;text-decoration-color:var(--line)}
.sp-meta a svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.sp-msgs{flex:1;overflow:auto;padding:20px 24px;display:flex;flex-direction:column;gap:14px;background:#fbfaf8;max-height:520px}
.sp-msg{max-width:78%;display:flex;flex-direction:column;gap:5px}
.sp-msg p{margin:0;padding:12px 14px;border-radius:14px;font-size:13.5px;line-height:1.55;white-space:pre-wrap;background:#fff;border:1px solid var(--line);color:var(--ink2)}
.sp-msg em{font-style:normal;font-size:11.5px;font-weight:600;color:var(--t-faint)}
.sp-msg.me{align-self:flex-end;align-items:flex-end}.sp-msg.me p{background:var(--ink2);border-color:var(--ink2);color:#fff;border-bottom-right-radius:5px}
.sp-msg.sup p{border-bottom-left-radius:5px}
.sp-msg.me .tf-chip{background:rgba(255,255,255,.16)}
.sp-ask{display:flex;gap:10px;align-items:flex-start;margin:0;padding:12px 24px;font-size:13px;line-height:1.5;color:var(--t-body);background:rgba(201,138,58,.1);border-top:1px solid rgba(201,138,58,.25)}
.sp-ask svg{width:17px;height:17px;flex:none;fill:none;stroke:#8a5f18;stroke-width:2;stroke-linecap:round;margin-top:1px}
.sp-cmp{padding:16px 24px 20px;border-top:1px solid var(--line);display:grid;gap:10px}
.sp-ta{width:100%;box-sizing:border-box;min-height:96px;resize:vertical;font:inherit;font-size:14px;line-height:1.55;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:14px;padding:12px 14px;outline:none}
.sp-ta:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}.sp-ta.bad{border-color:oklch(0.6 0.13 25)}
.sp-cnt{font-size:11.5px;color:var(--t-faint);text-align:right;margin:-6px 0 0}
.sp-acts{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.sp-acts .sp-r{display:flex;gap:8px;margin-left:auto}
.sp-err{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:0}.sp-err:empty{display:none}
.sp-conf{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 14px;padding:12px 14px;border-radius:12px;background:var(--field);font-size:13px;color:var(--t-body)}.sp-conf div{display:flex;gap:8px}
.sp-res{display:flex;align-items:center;gap:10px;padding:16px 24px 20px;border-top:1px solid var(--line);font-size:13.5px;color:var(--t-body)}
.sp-res svg{width:18px;height:18px;flex:none;fill:none;stroke:#2f6d4a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sp-res a{color:var(--ink2);text-decoration:underline;text-underline-offset:2px}
.sp-empty{margin:auto;padding:48px 24px;text-align:center;display:grid;justify-items:center;gap:8px;color:var(--t-body);font-size:13.5px}
.sp-empty .ic{width:48px;height:48px;border-radius:50%;background:var(--field);display:grid;place-items:center;margin-bottom:6px}
.sp-empty .ic svg{width:22px;height:22px;fill:none;stroke:var(--t-mute);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sp-empty b{font-size:15px;color:var(--ink2)}
.sp-empty .sp-btn{margin-top:10px}
.sp-skel{padding:14px 18px;border-top:1px solid var(--line);display:grid;gap:8px}.sp-skel:first-child{border-top:0}
.sp-skel i{display:block;height:10px;border-radius:6px;background:linear-gradient(90deg,#f0efec,#e7e5e0,#f0efec);background-size:200% 100%;animation:spSk 1.1s linear infinite}
@keyframes spSk{to{background-position:-200% 0}}
.sp-back{display:none}
/* raise a ticket */
.sp-new{max-width:680px;margin:0 auto}
.sp-new .sp-hd{display:block;text-align:center;border:0;padding:0;margin:0 0 26px}.sp-new .sp-hd p{margin:0 auto}
.sp-card{border:1px solid var(--line);border-radius:18px;background:#fff;padding:26px 28px;display:grid;gap:22px}
.sp-f{display:grid;gap:9px;min-width:0}
.sp-lbl{font-size:13px;font-weight:700;color:var(--ink2)}.sp-lbl em{font-style:normal;font-weight:500;color:var(--t-faint);margin-left:6px}
.sp-in{width:100%;box-sizing:border-box;font:inherit;font-size:14.5px;color:var(--ink2);background:var(--field);border:1px solid var(--field);border-radius:999px;padding:12px 18px;outline:none}
.sp-in:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(103,141,198,.16);background:#fff}.sp-in.bad{border-color:oklch(0.6 0.13 25)}
select.sp-in{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a8a86' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;background-size:14px;padding-right:42px;cursor:pointer}
.sp-chips{display:flex;flex-wrap:wrap;gap:8px}
.sp-chip{height:36px;padding:0 15px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer}
.sp-chip:hover{border-color:var(--ink2)}.sp-chip.on{background:var(--ink2);border-color:var(--ink2);color:#fff}
.sp-chips.bad .sp-chip{border-color:oklch(0.6 0.13 25 / .6)}
.sp-fe{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:0}
.sp-tall{min-height:150px;border-radius:16px}
.sp-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:20px}
.sp-foot .sp-r{display:flex;gap:10px;margin-left:auto}
.sp-limit{display:flex;gap:10px;padding:12px 14px;border-radius:12px;background:oklch(0.62 0.14 25 / .07);border:1px solid oklch(0.62 0.14 25 / .2);font-size:13px;line-height:1.5;color:var(--t-body)}
.sp-limit svg{width:17px;height:17px;flex:none;fill:none;stroke:oklch(0.55 0.14 25);stroke-width:2;stroke-linecap:round;margin-top:1px}
.sp-done{border:1px solid var(--line);border-radius:18px;background:#fff;padding:44px 28px;text-align:center;display:grid;justify-items:center;gap:8px}
.sp-done .tk{width:52px;height:52px;border-radius:50%;background:rgba(47,109,74,.1);display:grid;place-items:center;margin-bottom:8px}
.sp-done .tk svg{width:24px;height:24px;fill:none;stroke:#2f6d4a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sp-done h2{font-family:"P22Mackinac",serif;font-weight:500;font-size:22px;margin:0}
.sp-done p{margin:0 0 14px;font-size:14px;color:var(--t-body)}
.sp-done div{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
@media (max-width:860px){.sp-wrap{grid-template-columns:minmax(0,1fr)}.sp-q{border-right:0}.sp-wrap:not(.m-th) .sp-th{display:none}.sp-wrap.m-th .sp-q{display:none}
 .sp-wrap.m-th .sp-back{display:flex;align-items:center;gap:8px;width:100%;min-height:48px;padding:0 18px;font:inherit;font-size:14px;font-weight:600;color:var(--ink2);background:#fbfaf8;border:0;border-bottom:1px solid var(--line);cursor:pointer}
 .sp-back svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
 .sp-ql{max-height:none}.sp-msgs{max-height:none}}
@media (max-width:640px){.sp-hd{flex-direction:column;align-items:stretch;gap:14px}.sp-hd h1{font-size:28px}.sp-hd .sp-btn{height:48px}
 .sp-wrap{min-height:0;border-radius:14px}.sp-row{padding:14px 16px;min-height:64px}.sp-thh{padding:18px 16px 14px}.sp-msgs{padding:16px}.sp-msg{max-width:90%}.sp-cmp{padding:14px 16px 18px}.sp-ask{padding:12px 16px}.sp-res{padding:14px 16px 18px}
 .sp-acts{flex-direction:column-reverse;align-items:stretch}.sp-acts .sp-r{margin:0;flex-direction:column}.sp-acts .sp-btn{height:48px;width:100%}
 .sp-card{padding:22px 18px;gap:20px}.sp-foot{flex-direction:column-reverse;align-items:stretch}.sp-foot .sp-r{flex-direction:column-reverse;margin:0}.sp-foot .sp-btn{height:48px;width:100%}.sp-in{font-size:16px}.sp-ta{font-size:16px}
 .sp-pg{flex-wrap:wrap}}
`;
var st=document.createElement('style');st.id='sp-css';st.textContent=CSS;document.head.appendChild(st);

function list(){var L=ui.data==='empty'?[]:SUP.mine(SIDE);return L;}
function rows(){return list().filter(function(t){return ui.f==='all'||t.status===ui.f;}).sort(function(a,b){return (b.status==='pending')-(a.status==='pending')||SUP.last(b)-SUP.last(a);});}
function stChip(s){return '<span class="sp-st '+s+'"><i></i>'+LBL[s]+'</span>';}
function header(){return '<div class="sp-hd"><div><h1>Support</h1><p>Raise a ticket and follow our replies here. We reply within one business day and email you each time.</p></div><a class="sp-btn" href="#new">'+IC.plus+'Raise a ticket</a></div>';}
function segs(){var you=list().filter(function(t){return t.status==='pending';}).length;
 return '<div class="sp-segs" role="tablist">'+[['open','Waiting on support'],['pending','Waiting on you'],['resolved','Resolved'],['all','All']].map(function(o){return '<button type="button" role="tab" data-f="'+o[0]+'" aria-selected="'+(ui.f===o[0])+'"'+(ui.f===o[0]?' class="on"':'')+'>'+o[1]+(o[0]==='pending'&&you?'<i aria-label="'+you+' waiting on you"></i>':'')+'</button>';}).join('')+'</div>';}
function queue(){
 if(ui.loading)return '<div class="sp-ql">'+[1,2,3,4].map(function(){return '<div class="sp-skel"><i style="width:40%"></i><i style="width:85%"></i><i style="width:60%"></i></div>';}).join('')+'</div>';
 if(ui.err)return '<div class="sp-empty"><span class="ic">'+IC.wifi+'</span><b>We couldn\u2019t load your tickets</b><span>Check your connection and try again.</span><button class="sp-btn ghost sm" type="button" data-a="retry">Try again</button></div>';
 if(!list().length)return '<div class="sp-empty"><span class="ic">'+IC.inbox+'</span><b>No tickets yet</b><span>When you raise a ticket, you\u2019ll follow it here.</span><a class="sp-btn sm" href="#new">'+IC.plus+'Raise a ticket</a></div>';
 var R=rows();if(!R.length)return '<div class="sp-empty"><span>No tickets here.</span></div>';
 var pages=Math.ceil(R.length/PER);ui.page=Math.min(ui.page,pages-1);var sl=R.slice(ui.page*PER,ui.page*PER+PER);
 return '<div class="sp-ql">'+sl.map(function(t){return '<button type="button" class="sp-row'+(t.id===ui.sel?' on':'')+'" data-id="'+t.id+'"><span class="sp-r1"><span class="sp-id">'+t.id+'</span>'+stChip(t.status)+'</span><b>'+esc(t.subj)+'</b><span class="sp-r3">'+esc(t.cat)+' \u00b7 Updated '+ago(SUP.last(t))+'</span></button>';}).join('')+'</div>'
  +(pages>1?'<div class="sp-pg"><span>Showing '+(ui.page*PER+1)+'\u2013'+(ui.page*PER+sl.length)+' of '+R.length+'</span><div><button type="button" data-pg="'+(ui.page-1)+'"'+(ui.page?'':' disabled')+' aria-label="Previous page">\u2039</button><button type="button" data-pg="'+(ui.page+1)+'"'+(ui.page<pages-1?'':' disabled')+' aria-label="Next page">\u203a</button></div></div>':'');}
function thread(){
 if(ui.loading||ui.err||!list().length)return '';
 if(ui.sel&&!SUP.get(ui.sel)||(ui.sel&&SUP.get(ui.sel).side!==SIDE))return '<div class="sp-empty"><span class="ic">'+IC.alert+'</span><b>We couldn\u2019t find ticket '+esc(ui.sel)+'</b><span>It may have been raised from a different account.</span><button class="sp-btn ghost sm" type="button" data-a="all">Back to my tickets</button></div>';
 var t=ui.sel&&SUP.get(ui.sel);if(!t)return '<div class="sp-empty"><span>Select a ticket.</span></div>';
 var d=ui.draft[t.id]||'';
 var h='<div class="sp-thh"><h2>'+esc(t.subj)+'</h2><div class="sp-meta"><span class="sp-id">'+t.id+'</span>'+stChip(t.status)+'<span>'+esc(t.cat)+'</span>'+(t.about?'<a href="'+esc(t.about.h)+'">'+IC.link+esc(t.about.t)+'</a>':'')+'<span>Opened '+ago(t.created)+'</span></div></div>'
  +'<div class="sp-msgs" id="spMsgs">'+t.msgs.filter(function(m){return m.k!=='n';}).map(function(m){var me=m.k==='u';return '<div class="sp-msg '+(me?'me':'sup')+'"><p>'+esc(m.text)+(m.files&&m.files.length?TCFiles.chips(m.files):'')+'</p><em>'+(me?'You':'theColosseum Support')+' \u00b7 '+ago(m.t)+'</em></div>';}).join('')+'</div>';
 if(t.status==='resolved')return h+'<div class="sp-res">'+IC.check+'<span>This ticket is resolved. Need more help? <a href="#new">Raise a new ticket</a>.</span></div>';
 return h+(t.status==='pending'?'<p class="sp-ask">'+IC.alert+'<span>Support asked you something. Reply to keep this ticket moving.</span></p>':'')
  +'<div class="sp-cmp"><label class="sp-lbl" for="spTa" style="position:absolute;left:-9999px">Reply</label><textarea class="sp-ta" id="spTa" maxlength="5000" placeholder="Reply to theColosseum Support">'+esc(d)+'</textarea><p class="sp-cnt" id="spCnt">'+d.length.toLocaleString()+' / 5,000</p><div id="spFiles"></div><p class="sp-err" id="spErr" role="alert"></p>'
  +(ui.confirmClose?'<div class="sp-conf"><span>Close this ticket? You can\u2019t reopen it, but you can raise a new one any time.</span><div><button class="sp-btn ghost sm" type="button" data-a="closeNo">Keep it open</button><button class="sp-btn sm" type="button" data-a="closeYes">Close ticket</button></div></div>'
   :'<div class="sp-acts"><button class="sp-btn ghost sm" type="button" data-a="close">Close ticket</button><div class="sp-r"><button class="sp-btn sm" type="button" data-a="send">Send reply'+IC.send+'</button></div></div>')+'</div>';}
var files=null;
function renderList(){
 root.innerHTML=header()+segs()+'<div class="sp-wrap'+(ui.mobileThread?' m-th':'')+'" id="spWrap"><div class="sp-q">'+queue()+'</div><div class="sp-th"><button type="button" class="sp-back" data-a="back">'+IC.back+'All tickets</button>'+thread()+'</div></div>';
 var ms=document.getElementById('spMsgs');if(ms)ms.scrollTop=ms.scrollHeight;
 var fe=document.getElementById('spFiles');files=fe?TCFiles.mount(fe):null;
 if(ui.sel&&SUP.get(ui.sel))SUP.readNotif(SIDE,ui.sel);
}
/* raise a ticket */
var form={subj:'',cat:'',about:'',text:'',err:{},msg:''},nfiles=null;
function renderNew(){
 if(ui.sent){var t=ui.sent;root.innerHTML='<div class="sp-new"><div class="sp-done"><span class="tk">'+IC.check+'</span><h2>Ticket '+t.id+' sent</h2><p>We\u2019ll reply here and by email, usually within one business day.</p><div><a class="sp-btn" href="#'+t.id+'">View ticket</a><a class="sp-btn ghost" href="#">Back to my tickets</a></div></div></div>';return;}
 var e=form.err,limit=SUP.recent(SIDE,86400000)>=5;
 root.innerHTML='<div class="sp-new"><div class="sp-hd"><h1>Raise a ticket</h1><p>Tell us what\u2019s wrong and we\u2019ll get back to you here and by email.</p></div>'
  +'<form class="sp-card" id="spForm" novalidate>'
  +(limit?'<div class="sp-limit">'+IC.alert+'<span>You\u2019ve raised 5 tickets in the last 24 hours. Reply on one of your open tickets, or try again tomorrow.</span></div>':'')
  +'<div class="sp-f"><label class="sp-lbl" for="spSubj">Subject</label><input class="sp-in'+(e.subj?' bad':'')+'" id="spSubj" maxlength="160" value="'+esc(form.subj)+'" placeholder="A short summary, like \u201cPayout came back to theColosseum\u201d" />'+(e.subj?'<p class="sp-fe">'+e.subj+'</p>':'')+'</div>'
  +'<div class="sp-f"><span class="sp-lbl" id="spCatL">Category</span><div class="sp-chips'+(e.cat?' bad':'')+'" role="radiogroup" aria-labelledby="spCatL">'+SUP.CATS.map(function(c){return '<button type="button" role="radio" aria-checked="'+(form.cat===c)+'" class="sp-chip'+(form.cat===c?' on':'')+'" data-cat="'+c+'">'+c+'</button>';}).join('')+'</div>'+(e.cat?'<p class="sp-fe">'+e.cat+'</p>':'')+'</div>'
  +'<div class="sp-f"><label class="sp-lbl" for="spAbout">About<em>Optional</em></label><select class="sp-in" id="spAbout"><option value="">Not about a specific item</option>'+ABOUT.map(function(a,i){return '<option value="'+i+'"'+(form.about===String(i)?' selected':'')+'>'+esc(a[1]+': '+a[0])+'</option>';}).join('')+'</select></div>'
  +'<div class="sp-f"><label class="sp-lbl" for="spText">Describe the issue</label><textarea class="sp-ta sp-tall'+(e.text?' bad':'')+'" id="spText" maxlength="5000" placeholder="What happened, when, and what you expected instead">'+esc(form.text)+'</textarea><p class="sp-cnt" id="spTc">'+form.text.length.toLocaleString()+' / 5,000</p>'+(e.text?'<p class="sp-fe" style="margin-top:-4px">'+e.text+'</p>':'')+'</div>'
  +'<div class="sp-f"><span class="sp-lbl">Screenshots or files<em>Optional</em></span><div id="spNf"></div></div>'
  +'<div class="sp-foot"><p class="sp-err" id="spFe" role="alert">'+esc(form.msg)+'</p><div class="sp-r"><a class="sp-btn ghost" href="#">Cancel</a><button class="sp-btn" type="submit"'+(limit?' disabled':'')+'>Submit ticket</button></div></div>'
  +'</form></div>';
 var keep=nfiles;nfiles=TCFiles.mount(document.getElementById('spNf'));if(keep&&keep.__list)nfiles.add(keep.__list);
}
function route(){var h=decodeURIComponent(location.hash.slice(1));
 if(h==='new'){ui.view='new';renderNew();window.scrollTo(0,0);return;}
 ui.view='list';ui.sent=null;
 if(/^T-\d+$/i.test(h)){ui.sel=h.toUpperCase();ui.mobileThread=true;var t=SUP.get(ui.sel);if(t&&ui.f!=='all'&&t.status!==ui.f)ui.f='all';}
 else{ui.mobileThread=false;if(!ui.sel||!SUP.get(ui.sel)){var R=rows();ui.sel=R[0]&&R[0].id;}}
 renderList();}
function load(){ui.loading=true;ui.err=false;if(ui.view!=='new')renderList();setTimeout(function(){ui.loading=false;ui.err=ui.net==='error';if(ui.view!=='new')route();},650);}

root.addEventListener('click',function(e){
 var f=e.target.closest('[data-f]');if(f){ui.f=f.getAttribute('data-f');ui.page=0;var R=rows();if(!R.some(function(t){return t.id===ui.sel;})&&!ui.mobileThread)ui.sel=R[0]&&R[0].id;renderList();return;}
 var r=e.target.closest('.sp-row');if(r){ui.sel=r.getAttribute('data-id');ui.confirmClose=false;history.replaceState(null,'','#'+ui.sel);ui.mobileThread=true;renderList();if(window.innerWidth<=860)window.scrollTo(0,0);return;}
 var pg=e.target.closest('[data-pg]');if(pg&&!pg.disabled){ui.page=+pg.getAttribute('data-pg');renderList();return;}
 var c=e.target.closest('[data-cat]');if(c){form.cat=c.getAttribute('data-cat');form.err.cat='';root.querySelectorAll('[data-cat]').forEach(function(b){var on=b===c;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);});var ch=c.parentNode;ch.classList.remove('bad');var fe=ch.parentNode.querySelector('.sp-fe');if(fe)fe.remove();return;}
 var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a'),t=ui.sel&&SUP.get(ui.sel);
 if(a==='retry'){load();return;}
 if(a==='back'){ui.mobileThread=false;history.replaceState(null,'','#');renderList();window.scrollTo(0,0);return;}
 if(a==='all'){location.hash='';ui.sel=null;route();return;}
 if(a==='close'){ui.confirmClose=true;renderList();return;}
 if(a==='closeNo'){ui.confirmClose=false;renderList();return;}
 if(a==='closeYes'&&t){SUP.close(t.id);ui.confirmClose=false;renderList();toast(t.id+' closed');return;}
 if(a==='send'&&t){var ta=document.getElementById('spTa'),er=document.getElementById('spErr'),v=ta.value.trim();
  function bad(m){er.textContent=m;}
  t=SUP.get(t.id);
  if(t.status==='resolved'){bad('This ticket was just resolved, so replies are closed. Raise a new ticket if you still need help.');return;}
  if(!v){ta.classList.add('bad');ta.focus();bad('Write a reply first.');return;}
  if(files&&files.busy()){bad('Wait for your files to finish checking.');return;}
  if(files&&files.problems()){bad('Remove the files that failed before sending.');return;}
  if(SUP.repliesLastHour(SIDE)>=30){bad('You\u2019ve sent 30 replies in the last hour. Wait a little before sending more.');return;}
  if(ui.net==='error'){bad('Couldn\u2019t send. Check your connection and try again.');return;}
  b.disabled=true;b.textContent='Sending\u2026';
  setTimeout(function(){SUP.reply(t.id,v,files?files.names():[]);delete ui.draft[t.id];renderList();toast('Reply sent');},500);}
});
root.addEventListener('input',function(e){
 if(e.target.id==='spTa'){ui.draft[ui.sel]=e.target.value;e.target.classList.remove('bad');document.getElementById('spCnt').textContent=e.target.value.length.toLocaleString()+' / 5,000';document.getElementById('spErr').textContent='';}
 if(e.target.id==='spSubj'){form.subj=e.target.value;e.target.classList.remove('bad');}
 if(e.target.id==='spText'){form.text=e.target.value;e.target.classList.remove('bad');document.getElementById('spTc').textContent=e.target.value.length.toLocaleString()+' / 5,000';}
});
root.addEventListener('change',function(e){if(e.target.id==='spAbout')form.about=e.target.value;});
root.addEventListener('submit',function(e){e.preventDefault();
 var err={};if(!form.subj.trim())err.subj='Add a subject.';if(!form.cat)err.cat='Choose a category.';if(!form.text.trim())err.text='Describe the issue.';
 form.err=err;form.msg='';
 if(Object.keys(err).length){form.msg='';keepFiles();renderNew();var first=root.querySelector('.bad input,.sp-in.bad,.sp-ta.bad,.sp-chips.bad .sp-chip');if(first)first.focus();return;}
 if(SUP.recent(SIDE,86400000)>=5){keepFiles();renderNew();return;}
 if(nfiles&&nfiles.busy()){document.getElementById('spFe').textContent='Wait for your files to finish checking.';return;}
 if(nfiles&&nfiles.problems()){document.getElementById('spFe').textContent='Remove the files that failed before sending.';return;}
 if(ui.net==='error'){document.getElementById('spFe').textContent='Couldn\u2019t send. Check your connection and try again. Your text is kept.';return;}
 var ab=form.about!==''?ABOUT[+form.about]:null;
 var t=SUP.create(SIDE,WHO,{subj:form.subj.trim(),cat:form.cat,text:form.text.trim(),about:ab?{t:ab[0],h:ab[2]}:null,files:nfiles?nfiles.names():[]});
 form={subj:'',cat:'',about:'',text:'',err:{},msg:''};nfiles=null;ui.sent=t;ui.sel=t.id;renderNew();window.scrollTo(0,0);
});
function keepFiles(){}
function toast(m){var el=document.getElementById('spToast');if(!el){el=document.createElement('div');el.id='spToast';el.style.cssText='position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:900;background:var(--ink2);color:#fff;font-size:13px;font-weight:600;padding:11px 18px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.2);opacity:0;transition:opacity .2s;pointer-events:none';document.body.appendChild(el);}el.textContent=m;el.style.opacity='1';clearTimeout(toast.h);toast.h=setTimeout(function(){el.style.opacity='0';},2200);}
window.addEventListener('hashchange',route);
SUP.on(function(){if(ui.view!=='new')renderList();});
function tw(){if(!window.TCTweaks||tw.done)return;tw.done=1;
 TCTweaks.register({id:'support',title:'Support (prototype)',controls:[
  {key:'data',label:'Tickets',def:'sample',options:[['sample','Sample tickets'],['empty','No tickets yet']]},
  {key:'net',label:'Connection',def:'ok',options:[['ok','Working'],['error','Network error']]}
 ],apply:function(s){var ch=ui.data!==s.data||ui.net!==s.net;ui.data=s.data;ui.net=s.net;if(ch&&tw.ready)load();}});tw.ready=1;}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tw);else setTimeout(tw,0);
ui.view=location.hash==='#new'?'new':'list';
if(ui.view==='new')route();else load();
})();

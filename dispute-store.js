/* Shared dispute store (prototype stand-in for the backend). Used by Company/Candidate dispute pages,
   Company Funds, Candidate Payouts, Company Profile reviews, the notification bell and Admin - Operations.
   Party rules: a party sees a dispute only once theColosseum has asked it a question; each party sees only
   its own questions and replies; no operator names are stored on questions or decisions. */
(function(){
if(window.TCDisputes)return;
var KEY='tc-disputes-v1',H=3600000,D=86400000,MAXR=5;
function seed(){var n=Date.now();return {notifs:[
  {side:'company',id:'D-322',kind:'info',t:n-20*H,read:false},
  {side:'candidate',id:'D-322',kind:'info',t:n-20*H,read:false},
  {side:'company',id:'D-324',kind:'info',t:n-30*H,read:false}],
 list:[
 {id:'D-322',kind:'payout',type:'Submission doesn\u2019t meet the brief',chal:'Exactly-once delivery for the billing queue',place:'1st',co:'NimbusLab',cand:'Marcus Vela',amt:1800,by:'company',status:'info',opened:n-2*D,due:n+3*D,
  reason:'The submission drops messages under the failover test (case 7 of the brief), so it doesn\u2019t meet the exactly-once requirement.',files:['failover-test-log.pdf'],
  sum:'NimbusLab says the 1st-place submission loses messages when the primary broker fails over. Marcus Vela was ranked 1st by the screening report. The $1,800 reward is paused in escrow.',
  tl:[{t:n-9*D,text:'Submission window closed. 22 submissions.'},{t:n-5*D,text:'Screening report ranked Marcus Vela 1st (score 91).'},{t:n-2*D,text:'Dispute opened by company.'},{t:n-20*H,text:'Information requested from both parties.'}],
  ev:['Screening report \u2014 final ranking.pdf','failover-test-log.pdf'],
  qs:[{id:'q1',to:'company',t:n-20*H,text:'You say the submission fails case 7. Which run did you use, and can you share the exact steps and the broker version, so we can reproduce the message loss?',replies:[]},
      {id:'q2',to:'candidate',t:n-20*H,text:'NimbusLab reports lost messages during broker failover (case 7 of the brief). Can you share the output from your own run of case 7, and the setup you used?',replies:[]}]},
 {id:'D-324',kind:'review',type:'Review removal request',chal:'',place:'',co:'NimbusLab',cand:'Omar Haddad',amt:0,by:'company',status:'info',opened:n-3*D,due:n+2*D,
  review:{by:'Omar Haddad',stars:2,when:'Nov 2026',text:'Brief changed twice mid-challenge and nobody answered questions in the Q&A. Felt like free work.'},
  reason:'The brief was edited once to fix a typo in the dataset path. We answered every Q&A question within a day.',files:[],
  sum:'NimbusLab asks to remove a 2-star review that says the brief changed twice and questions went unanswered. Brief history shows one edit.',
  tl:[{t:n-12*D,text:'Omar Haddad posted a 2-star review.'},{t:n-3*D,text:'Removal requested by company.'},{t:n-30*H,text:'Information requested from the company.'}],
  ev:['Review text','Brief version history'],
  qs:[{id:'q1',to:'company',t:n-30*H,text:'The brief history shows an edit on day 2. What changed, and did you tell people who had already started?',replies:[]}]},
 {id:'D-305',kind:'payout',type:'Placement contested',chal:'Schema migration without downtime',place:'2nd',co:'NimbusLab',cand:'Marcus Vela',amt:600,by:'company',status:'resolved',opened:n-46*D,due:n-41*D,
  reason:'The 2nd-place submission never ran against the dataset we provided.',files:['migration-run.log'],
  sum:'NimbusLab asked to withhold the 2nd-place reward, saying the submission never ran against the provided dataset.',
  tl:[{t:n-46*D,text:'Dispute opened by company.'},{t:n-45*D,text:'Information requested from both parties.'},{t:n-42*D,text:'Decision recorded: returned to company.'}],
  ev:['migration-run.log','Candidate statement'],
  qs:[{id:'q1',to:'company',t:n-45*D,text:'Which run shows the submission didn\u2019t use your dataset?',replies:[{text:'Run 3 in the attached log: the script reads the sample CSV, not the 40 GB dump.',t:n-44*D,files:['migration-run.log']}]},
      {id:'q2',to:'candidate',t:n-45*D,text:'Did your submission run against the 40 GB dataset provided with the brief?',replies:[{text:'I tested on the sample first and meant to switch the path before submitting. I missed it.',t:n-44*D,files:[]}]}],
  res:{k:'returned',t:n-42*D,reason:'The submitted script reads the sample file, not the dataset the brief required, so it can\u2019t be scored against the brief. The reward goes back to the company.'}},
 {id:'D-311',kind:'payout',type:'Scope disagreement',chal:'Search ranking for the job board',place:'1st',co:'NimbusLab',cand:'Diego Ramos',amt:1000,by:'company',status:'resolved',opened:n-30*D,due:n-25*D,
  reason:'Ranking ignores the freshness signal we asked for.',files:[],
  sum:'NimbusLab said the winning submission ignored the freshness requirement.',
  tl:[{t:n-30*D,text:'Dispute opened by company.'},{t:n-29*D,text:'Information requested from the company.'},{t:n-26*D,text:'Decision recorded: split.'}],ev:['Brief v1'],
  qs:[{id:'q1',to:'company',t:n-29*D,text:'Where in the brief is freshness required, and how should it be weighted?',replies:[{text:'Section 3, "rank recent postings higher". No weight was given.',t:n-28*D,files:[]}]}],
  res:{k:'split',t:n-26*D,split:60,reason:'Freshness was required but no weight was given, and the submission meets every other criterion. 60% goes to the winner and 40% back to the company.'}},
 {id:'D-319',kind:'review',type:'Review removal request',chal:'',place:'',co:'NimbusLab',cand:'Ines Kowalska',amt:0,by:'company',status:'resolved',opened:n-20*D,due:n-15*D,
  review:{by:'Ines Kowalska',stars:1,when:'Oct 2026',text:'Total scam, they stole my code. Do not apply.'},reason:'The review accuses us of theft with no basis.',files:[],
  sum:'NimbusLab asked to remove a 1-star review alleging code theft.',tl:[{t:n-20*D,text:'Removal requested by company.'},{t:n-16*D,text:'Decision recorded: review removed.'}],ev:['Review text'],
  qs:[{id:'q1',to:'company',t:n-19*D,text:'Was any of this candidate\u2019s code used after the challenge?',replies:[{text:'No. Her submission was not selected and nothing from it was used.',t:n-18*D,files:[]}]}],
  res:{k:'removed',t:n-16*D,reason:'The review makes an accusation that the records don\u2019t support, which breaks the review guidelines.'}}
]};}
var S;try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!S||!Array.isArray(S.list))S=seed();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
save();
var subs=[];window.addEventListener('storage',function(e){if(e.key===KEY){try{S=JSON.parse(e.newValue)||seed();}catch(x){}subs.forEach(function(f){f();});}});
var ME={company:'NimbusLab',candidate:'Marcus Vela'};
function partyOf(d,side){return side==='company'?d.co===ME.company:d.cand===ME.candidate;}
function get(id){return S.list.filter(function(d){return d.id===id;})[0]||null;}
function qsFor(d,side){return (d.qs||[]).filter(function(q){return q.to===side;}).sort(function(a,b){return a.t-b.t;});}
function visible(d,side){return partyOf(d,side)&&qsFor(d,side).length>0&&!(side==='candidate'&&d.kind==='review');}
function mine(side){return S.list.filter(function(d){return visible(d,side);}).sort(function(a,b){return (a.status==='resolved')-(b.status==='resolved')||b.opened-a.opened;});}
function waiting(side){var c=0;mine(side).forEach(function(d){if(d.status==='resolved')return;qsFor(d,side).forEach(function(q){if(!q.replies.length)c++;});});return c;}
function canReply(d,q){return d.status!=='resolved'&&q.replies.length<MAXR;}
function reply(id,qid,text,files){var d=get(id);if(!d)return 'notfound';if(d.status==='resolved')return 'decided';var q=(d.qs||[]).filter(function(x){return x.id===qid;})[0];if(!q)return 'notfound';if(q.replies.length>=MAXR)return 'max';
 q.replies.push({text:text,t:Date.now(),files:files||[]});d.tl.push({t:Date.now(),text:(q.to==='company'?d.co:d.cand)+' replied to a question.'});save();return 'ok';}
function open(f){var n=Date.now(),id='D-'+(330+S.list.filter(function(d){return +d.id.slice(2)>=330;}).length);
 var d={id:id,kind:'payout',type:'Submission doesn\u2019t meet the brief',chal:f.chal,place:f.place||'1st',co:ME.company,cand:f.cand,amt:f.amt,by:'company',status:'open',opened:n,due:n+5*D,reason:f.reason,files:f.files||[],
  sum:ME.company+' disputes the confirmed result for '+f.chal+': '+f.reason,tl:[{t:n,text:'Dispute opened by company.'}],ev:(f.files||[]).slice(),qs:[]};
 S.list.unshift(d);save();return d;}
function opened24(){var n=Date.now();return S.list.filter(function(d){return d.by==='company'&&d.co===ME.company&&n-d.opened<D;}).length;}
function ask(id,to,text){var d=get(id);if(!d)return;d.qs=d.qs||[];d.qs.push({id:'q'+(d.qs.length+1),to:to,t:Date.now(),text:text,replies:[]});if(d.status==='open')d.status='info';
 d.tl.push({t:Date.now(),text:'Information requested from the '+(to==='company'?'company':'candidate')+'.'});notify(to,id,'info');save();}
function decide(id,res){var d=get(id);if(!d)return;d.res=res;res.t=Date.now();d.status='resolved';
 if(d.kind==='review'){notify('company',id,'review-'+res.k);}else{notify('company',id,'decided');if(d.cand===ME.candidate&&qsFor(d,'candidate').length)notify('candidate',id,'decided');}save();}
function notify(side,id,kind){S.notifs.unshift({side:side,id:id,kind:kind,t:Date.now(),read:false});S.notifs=S.notifs.slice(0,30);}
function readNotif(side,id){S.notifs.forEach(function(n){if(n.side===side&&n.id===id)n.read=true;});save();}
function outcomeLabel(d,side){var r=d.res;if(!r)return '';
 if(d.kind==='review')return r.k==='kept'?'Review kept':r.k==='removed'?'Review removed':'Review hidden from your profile';
 if(r.k==='released')return side==='company'?'Released to the winner':'Released to you';
 if(r.k==='returned')return side==='company'?'Returned to you':'Returned to the company';
 return 'Split: '+r.split+'% to '+(side==='company'?'the winner':'you')+', '+(100-r.split)+'% to '+(side==='company'?'you':'the company');}
function reviewRows(){return S.list.filter(function(d){return d.kind==='review'&&d.co===ME.company&&d.review;}).map(function(d){
 var st=d.status!=='resolved'?'reported':d.res.k;return [d.review.by,d.review.stars,d.review.when,d.review.text,st,d.id];});}
window.TCDisputes={MAXR:MAXR,all:function(){return S.list;},get:get,mine:mine,qsFor:qsFor,visible:visible,waiting:waiting,canReply:canReply,reply:reply,open:open,opened24:opened24,ask:ask,decide:decide,
 notifs:function(side){return S.notifs.filter(function(n){return n.side===side;});},readNotif:readNotif,outcomeLabel:outcomeLabel,reviewRows:reviewRows,save:save,reset:function(){S=seed();save();},on:function(f){subs.push(f);},
 replyBy:function(q){return q.t+3*D;}};
})();

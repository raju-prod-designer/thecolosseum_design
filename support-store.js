/* Shared support ticket store (prototype stand-in for the backend). Used by the Candidate/Company Support
   pages, by Admin - Operations (Support view) and by the notification bell.
   Status values match Ops: open = waiting on support, pending = waiting on the user, resolved. */
(function(){
if(window.TCSupport)return;
var KEY='tc-support-v1',H=3600000,D=86400000;
var CATS=['Account','Payments','Challenge','Interview','Technical','Other'];
function seed(){var n=Date.now();return {next:2047,notifs:[
  {side:'candidate',id:'T-2033',kind:'reply',t:n-3*H,read:false},
  {side:'company',id:'T-2030',kind:'reply',t:n-5*H,read:false}],
 tickets:[
 {id:'T-2034',side:'candidate',who:'Marcus Vela',subj:'Leaderboard shows the wrong region',cat:'Other',about:{t:'Leaderboard',h:'Candidate - Leaderboard.html'},status:'open',pri:'low',asg:'',created:n-26*H,msgs:[
  {k:'u',text:'I live in Berlin but the leaderboard puts me under North America. My profile says Germany.',t:n-26*H}]},
 {id:'T-2033',side:'candidate',who:'Marcus Vela',subj:'Bounty payout came back to theColosseum',cat:'Payments',about:{t:'Leader election under network partition',h:'Candidate - My applications.html'},status:'pending',pri:'high',asg:'Ana K.',created:n-2*D,msgs:[
  {k:'u',text:'My $250 for the leader election bounty shows as Returned. My bank details on Stripe haven\u2019t changed as far as I know.',t:n-2*D,files:['payout-returned.png']},
  {k:'a',text:'Thanks, Marcus. Stripe says your bank rejected the transfer because the account holder name didn\u2019t match. Could you check the name on your bank account in Stripe and send a screenshot of the bank details page (hide the full account number)?',t:n-3*H,by:'Ana K.'}]},
 {id:'T-2029',side:'candidate',who:'Marcus Vela',subj:'Can\u2019t see my AI interview score',cat:'Interview',about:null,status:'resolved',pri:'normal',asg:'Ravi P.',created:n-9*D,msgs:[
  {k:'u',text:'I finished the AI interview for the Northwind role two days ago, but My applications still shows "Scoring".',t:n-9*D},
  {k:'a',text:'Scores for that round were held while the company reviewed the rubric. They\u2019re published now, and yours is under My applications.',t:n-8*D,by:'Ravi P.'},
  {k:'u',text:'Got it, I can see it. Thanks!',t:n-8*D+2*H}]},
 {id:'T-2032',side:'company',who:'NimbusLab',subj:'Invoice needs our VAT number',cat:'Payments',about:{t:'Funds history',h:'Company - Funds Escrow.html'},status:'open',pri:'normal',asg:'',created:n-7*H,msgs:[
  {k:'u',text:'Please reissue the March escrow invoices with our VAT ID DE 318 552 940. Finance needs them for the quarter close.',t:n-7*H}]},
 {id:'T-2030',side:'company',who:'NimbusLab',subj:'Shortlist export is missing scores',cat:'Technical',about:{t:'Idempotent job queue under retries',h:'Company - Challenges.html'},status:'pending',pri:'normal',asg:'Ravi P.',created:n-3*D,msgs:[
  {k:'u',text:'When we export the shortlist for the job queue challenge, the AI score column is empty for 6 of 9 finalists.',t:n-3*D},
  {k:'a',text:'Thanks for the detail. Can you tell us which browser you used and attach the exported file? That will help us trace which rows dropped the score.',t:n-5*H,by:'Ravi P.'}]},
 {id:'T-2026',side:'company',who:'NimbusLab',subj:'Change our company URL',cat:'Account',about:null,status:'resolved',pri:'low',asg:'Ana K.',created:n-14*D,msgs:[
  {k:'u',text:'We rebranded our domain from nimbuslab.de to nimbuslab.io. Can the public company page use the new one?',t:n-14*D},
  {k:'a',text:'Done. Your company page and challenge links now use nimbuslab.io, and old links redirect.',t:n-13*D,by:'Ana K.'}]}
]};}
var S;try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!S||!Array.isArray(S.tickets))S=seed();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
save();
var subs=[];
window.addEventListener('storage',function(e){if(e.key===KEY){try{S=JSON.parse(e.newValue)||seed();}catch(x){}subs.forEach(function(f){f();});}});
function mine(side){return S.tickets.filter(function(t){return t.side===side;});}
function get(id){return S.tickets.filter(function(t){return t.id===id;})[0]||null;}
function last(t){return t.msgs.length?t.msgs[t.msgs.length-1].t:t.created;}
function create(side,who,f){var id='T-'+(S.next++);var n=Date.now();
 var t={id:id,side:side,who:who,subj:f.subj,cat:f.cat,about:f.about||null,status:'open',pri:'normal',asg:'',created:n,msgs:[{k:'u',text:f.text,t:n,files:f.files||[]}]};
 S.tickets.unshift(t);save();return t;}
function reply(id,text,files){var t=get(id);if(!t)return null;t.msgs.push({k:'u',text:text,t:Date.now(),files:files||[]});t.status='open';save();return t;}
function close(id){var t=get(id);if(!t)return null;t.status='resolved';t.closedBy='user';save();return t;}
function notify(side,id,kind){S.notifs.unshift({side:side,id:id,kind:kind,t:Date.now(),read:false});S.notifs=S.notifs.slice(0,30);save();}
function notifs(side){return S.notifs.filter(function(n){return n.side===side;});}
function readNotif(side,id){S.notifs.forEach(function(n){if(n.side===side&&(!id||n.id===id))n.read=true;});save();}
function recent(side,ms){var n=Date.now();return mine(side).filter(function(t){return n-t.created<ms;}).length;}
function repliesLastHour(side){var n=Date.now(),c=0;mine(side).forEach(function(t){t.msgs.forEach(function(m){if(m.k==='u'&&n-m.t<H)c++;});});return c;}
window.TCSupport={CATS:CATS,all:function(){return S.tickets;},mine:mine,get:get,last:last,create:create,reply:reply,close:close,save:save,notify:notify,notifs:notifs,readNotif:readNotif,recent:recent,repliesLastHour:repliesLastHour,
 reset:function(){S=seed();save();},on:function(f){subs.push(f);}};
})();

/* Admin Settings → Team: super admins invite, remove and set roles for ops console members. */
(function(){
var host=document.getElementById('team');if(!host)return;
var KEY='tc-ops-team-v1',log=window.__opsLog||function(){},toast=window.__opsToast||function(){};
var PERMS=[
 ['view','View console','Overview, candidates, companies, support and disputes'],
 ['cand','Candidates','Flag, suspend, reinstate and delete'],
 ['co','Companies','Verify, reject and suspend'],
 ['sup','Support','Reply, add notes and resolve tickets'],
 ['dis','Disputes & escrow','Freeze escrow and record decisions'],
 ['funds','Funds','See escrow, payouts and earnings'],
 ['help','Help content','Edit and publish help'],
 ['log','Activity log','View and export the audit trail'],
 ['team','Team','Invite, remove and edit members']
];
var ALL=PERMS.map(function(p){return p[0];});
var REQ={dis:['funds']};
function applyDeps(list,k,on){if(k==='view')return list;list=list.filter(function(x){return x!==k;});if(on){list.push(k);(REQ[k]||[]).forEach(function(d){if(list.indexOf(d)<0)list.push(d);});}else{Object.keys(REQ).forEach(function(d){if(REQ[d].indexOf(k)>=0)list=list.filter(function(x){return x!==d;});});}if(list.indexOf('view')<0)list.push('view');return list.sort(function(a,b){return ALL.indexOf(a)-ALL.indexOf(b);});}
var ROLES=[
 ['Super admin',ALL,'Full access, including the team'],
 ['Manager',ALL.filter(function(k){return k!=='team';}),'Full access except inviting members'],
 ['Viewer',['view'],'View only. Funds and amounts hidden']
];
var DEF=2;
var OWNER={id:'u1',name:'Ana Kovač',email:'ana.kovac@thecolosseum.io',owner:1,img:'assets/ext/avatars/img-67.jpg'};
var team;try{team=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!Array.isArray(team))team=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(team));}catch(e){}}
var ui={open:null,confirm:null,inv:false,invPerms:ROLES[DEF][1].slice()};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function roleOf(p){for(var i=0;i<ROLES.length;i++){var r=ROLES[i][1];if(r.length===p.length&&r.every(function(k){return p.indexOf(k)>=0;}))return ROLES[i][0];}return 'Custom';}
function find(id){for(var i=0;i<team.length;i++)if(team[i].id===id)return team[i];}
function av(m){if(m.img)return '<img class="tm-av" src="'+m.img+'" alt="" />';return m.invited||!window.__colAv?'<span class="tm-av ini">'+esc(m.email.charAt(0).toUpperCase())+'</span>':'<img class="tm-av" src="'+__colAv(encodeURIComponent(m.email))+'" alt="" />';}
var CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
var X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M6 6l1 14h10l1-14"></path></svg>';
function roleDD(cur,lbl){return '<div class="tm-dd"><button type="button" class="tm-dd-btn" data-act="dd" aria-haspopup="listbox" aria-label="'+esc(lbl)+'"><span>'+esc(cur)+'</span>'+CHEV+'</button><div class="tm-dd-menu" role="listbox">'+ROLES.map(function(x){return '<button type="button" class="tm-dd-opt'+(x[0]===cur?' sel':'')+'" data-act="pick" data-v="'+x[0]+'" role="option"><i></i><span>'+x[0]+'<small>'+x[2]+'</small></span><em>'+x[1].length+'/'+ALL.length+'</em></button>';}).join('')+(cur==='Custom'?'<div class="tm-dd-note">Custom permissions. Pick a role to reset.</div>':'')+'</div></div>';}
function pmHTML(list,attr,lockAll){return PERMS.map(function(p){var on=lockAll||list.indexOf(p[0])>=0,lk=lockAll||p[0]==='view';return '<label class="tm-pm'+(lk?' lock':'')+'"><span><b>'+p[1]+'</b><em>'+p[2]+'</em></span><input type="checkbox" '+attr+'="'+p[0]+'"'+(on?' checked':'')+(lk?' disabled':'')+' /><i></i></label>';}).join('');}
function syncInv(){var f=host.querySelector('.tm-inv');if(!f)return;f.querySelector('.tm-dd').outerHTML=roleDD(roleOf(ui.invPerms),'Role');f.querySelector('.tm-inv-n').textContent=ui.invPerms.length+'/'+ALL.length;f.querySelectorAll('[data-ip]').forEach(function(c){c.checked=ui.invPerms.indexOf(c.getAttribute('data-ip'))>=0;});}
function row(m){
 var op=ui.open===m.id,cf=ui.confirm===m.id,n=m.owner?ALL.length:m.perms.length;
 var h='<div class="tm-row'+(op?' open':'')+'" data-id="'+m.id+'">'
  +'<div class="tm-m">'+av(m)+'<div><b><span class="tm-nm">'+esc(m.name)+'</span>'+(m.owner?'<span class="tm-tag">Owner</span>':'')+(m.invited?'<span class="tm-tag inv">Invited</span>':'')+'</b><em>'+esc(m.email)+(m.invited?' · <button type="button" class="tm-lnk" data-act="resend">'+(m.resent?'Sent':'Resend')+'</button>':'')+'</em></div></div>'
  +(m.owner?'<span class="tm-fixed">Super admin</span>':roleDD(roleOf(m.perms),'Role for '+m.name))
  +'<button type="button" class="tm-pb" data-act="perms" aria-expanded="'+op+'"><span>'+n+'/'+ALL.length+'</span>Permissions'+CHEV+'</button>'
  +(m.owner?'<span></span>':'<button type="button" class="tm-rm" data-act="rm" aria-label="Remove '+esc(m.name)+'">'+X+'</button>');
 if(op)h+='<div class="tm-perms">'+pmHTML(m.owner?ALL:m.perms,'data-p',!!m.owner)+(m.owner?'<p class="tm-note">The owner is always a super admin with every permission.</p>':'')+'</div>';
 if(cf)h+='<div class="tm-conf"><span>Remove <b>'+esc(m.name)+'</b>? '+(m.invited?'The invite link stops working.':'They lose access to the ops console right away. Their past actions stay in the activity log.')+'</span><div><button type="button" class="st-btn ghost" data-act="cancel">Cancel</button><button type="button" class="st-btn danger" data-act="yes">Remove</button></div></div>';
 return h+'</div>';
}
function render(){
 var act=team.filter(function(m){return !m.invited;}).length+1,inv=team.length+1-act;
 host.innerHTML='<div class="tm-hd"><div><h2 class="st-h">Team</h2><p class="st-p">People at theColosseum who can use the operations console. Only super admins and members with the Team permission can change this list.</p></div>'
  +(ui.inv?'':'<button type="button" class="st-btn" data-act="inv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>Invite member</button>')+'</div>'
  +(ui.inv?'<form class="tm-inv" novalidate><div class="st-fld"><label class="st-lbl" for="tmEm">Work email</label><input class="st-in" id="tmEm" type="email" placeholder="name@thecolosseum.io" autocomplete="off" /></div><div class="st-fld"><span class="st-lbl">Role</span>'+roleDD(roleOf(ui.invPerms),'Role')+'</div><div class="tm-inv-ph"><span class="st-lbl">Permissions</span><span class="tm-inv-n">'+ui.invPerms.length+'/'+ALL.length+'</span></div><div class="tm-perms">'+pmHTML(ui.invPerms,'data-ip')+'</div><p class="st-msg" id="tmMsg"></p><div class="st-acts"><button class="st-btn" type="submit">Send invite</button><button class="st-btn ghost" type="button" data-act="invx">Cancel</button></div></form>':'')
  +'<div class="tm-cnt"><b>'+act+'</b> active'+(inv?' · <b>'+inv+'</b> pending':'')+'</div>'
  +'<div class="tm-list">'+row(OWNER)+team.map(row).join('')+'</div>';
 if(ui.inv){var i=host.querySelector('#tmEm');i&&i.focus();}
}
host.addEventListener('click',function(e){
 var b=e.target.closest('[data-act]');if(!b)return;var a=b.getAttribute('data-act'),r=b.closest('.tm-row'),id=r&&r.getAttribute('data-id'),m=id&&(id==='u1'?OWNER:find(id));
 if(a==='dd'){var d=b.parentNode,was=d.classList.contains('open');closeDD();if(!was){d.classList.add('open');if(r)r.classList.add('dd-on');scrim.classList.add('on');}return;}
 if(a==='pick'){var v=b.getAttribute('data-v');closeDD();if(!r){ROLES.forEach(function(x){if(x[0]===v)ui.invPerms=x[1].slice();});syncInv();return;}
  if(roleOf(m.perms)!==v){ROLES.forEach(function(x){if(x[0]===v)m.perms=x[1].slice();});save();log('sec','Changed the role of',m.name,' to '+v,'',m.email);toast(m.name.split(' ')[0]+' is now '+(v==='Viewer'?'a ':'a ')+v);}render();return;}
 if(a==='inv'){ui.inv=true;ui.confirm=null;ui.invPerms=ROLES[DEF][1].slice();}
 else if(a==='invx'){ui.inv=false;}
 else if(a==='perms'){ui.open=ui.open===id?null:id;ui.confirm=null;}
 else if(a==='rm'){ui.confirm=ui.confirm===id?null:id;ui.open=null;}
 else if(a==='cancel'){ui.confirm=null;}
 else if(a==='yes'){team=team.filter(function(x){return x.id!==id;});ui.confirm=null;save();log('sec','Removed',m.name,' from the ops team','',m.email);toast(m.name+' removed');}
 else if(a==='resend'){m.resent=1;save();log('sec','Resent the team invite to',m.email,'','','');toast('Invite sent again');}
 render();
});
host.addEventListener('change',function(e){
 if(e.target.hasAttribute('data-ip')){ui.invPerms=applyDeps(ui.invPerms,e.target.getAttribute('data-ip'),e.target.checked);syncInv();return;}
 var r=e.target.closest('.tm-row');if(!r)return;var m=find(r.getAttribute('data-id'));if(!m)return;
 if(e.target.hasAttribute('data-p')){var k=e.target.getAttribute('data-p');m.perms=applyDeps(m.perms,k,e.target.checked);log('sec','Changed permissions for',m.name,'','',(e.target.checked?'Allowed ':'Removed ')+PERMS.filter(function(p){return p[0]===k;})[0][1]);}
 save();render();
});
host.addEventListener('submit',function(e){
 e.preventDefault();var em=host.querySelector('#tmEm'),v=em.value.trim().toLowerCase(),msg=host.querySelector('#tmMsg');
 function bad(t){em.classList.add('bad');msg.textContent=t;msg.className='st-msg err';}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))return bad('Enter a valid email address.');
 if(v===OWNER.email||team.some(function(x){return x.email===v;}))return bad('This person is already on the team.');
 var p=ui.invPerms.slice(),role=roleOf(p);
 var nm=v.split('@')[0].replace(/[._-]+/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();});
 team.push({id:'i'+Date.now().toString(36),name:nm,email:v,perms:p,invited:1});ui.inv=false;save();log('sec','Invited',v,' to the ops team as '+role,'','');toast('Invite sent to '+v);render();
});
host.addEventListener('input',function(e){if(e.target.id==='tmEm'){e.target.classList.remove('bad');var m=host.querySelector('#tmMsg');if(m){m.textContent='';m.className='st-msg';}}});
var scrim=document.createElement('div');scrim.className='tm-scrim';document.body.appendChild(scrim);scrim.addEventListener('click',function(){closeDD();});
function closeDD(){scrim.classList.remove('on');host.querySelectorAll('.tm-dd.open').forEach(function(d){d.classList.remove('open');});host.querySelectorAll('.tm-row.dd-on').forEach(function(r){r.classList.remove('dd-on');});}
document.addEventListener('click',function(e){if(!e.target.closest('.tm-dd'))closeDD();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDD();});
render();
})();

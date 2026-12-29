/* Adds "Get help", "My tickets" and "Feedback" below Settings in every profile menu. */
(function(){
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5"></circle><path d="M9.6 9a2.5 2.5 0 0 1 4.8.8c0 1.6-2.4 2.1-2.4 3.6"></path><line x1="12" y1="16.6" x2="12.01" y2="16.6"></line></svg>';
var TK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v2a2.5 2.5 0 0 0 0 5v2a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5v-2a2.5 2.5 0 0 0 0-5z"></path><line x1="10" y1="8" x2="14" y2="8"></line><line x1="10" y1="12" x2="14" y2="12"></line></svg>';
var FB='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"></path><line x1="8" y1="8.5" x2="16" y2="8.5"></line><line x1="8" y1="12.5" x2="13" y2="12.5"></line></svg>';
function side(m){var p=decodeURIComponent(location.pathname);if(/Company - /.test(p))return 'Company';if(/Candidate - /.test(p))return 'Candidate';return m.querySelector('a[href^="Company"],img[src*="lg-1"]')||m.closest('.app-user').querySelector('img[src*="lg-1"]')?'Company':'Candidate';}
function add(m){if(!m||m.querySelector('.app-user-help'))return;var opts=[].slice.call(m.querySelectorAll('.app-user-opt')),s=opts.filter(function(o){return /Settings/.test(o.textContent);})[0];
 var a=document.createElement('a');a.className='app-user-opt app-user-help';a.href=side(m)+' - Help.html';a.innerHTML=ICON+'<span>Get help</span>';
 if(/ - Help\.html$/.test(decodeURIComponent(location.pathname)))a.classList.add('on');
 if(s)s.parentNode.insertBefore(a,s.nextSibling);else{var sep=m.querySelector('.app-user-sep');m.insertBefore(a,sep||null);}
 var f=document.createElement('a');f.className='app-user-opt app-user-fb';f.href=side(m)+' - Feedback.html';f.innerHTML=FB+'<span>Feedback</span>';
 if(/ - Feedback\.html$/.test(decodeURIComponent(location.pathname)))f.classList.add('on');
 a.parentNode.insertBefore(f,a.nextSibling);
 var k=document.createElement('a');k.className='app-user-opt app-user-tk';k.href=side(m)+' - Support.html';var w=waiting(side(m));k.innerHTML=TK+'<span>My tickets</span>'+(w?'<i class="app-user-tkdot" aria-label="'+w+' waiting on you"></i>':'');
 if(/ - Support\.html$/.test(decodeURIComponent(location.pathname)))k.classList.add('on');
 a.parentNode.insertBefore(k,a.nextSibling);}
function waiting(sd){try{var S=JSON.parse(localStorage.getItem('tc-support-v1'));if(!S)return sd==='Candidate'||sd==='Company'?1:0;return S.tickets.filter(function(t){return t.side===sd.toLowerCase()&&t.status==='pending';}).length;}catch(e){return 0;}}
if(!document.getElementById('hm-tk-css')){var c=document.createElement('style');c.id='hm-tk-css';c.textContent='.app-user-tk{position:relative}.app-user-tkdot{width:7px;height:7px;border-radius:50%;background:#c98a3a;margin-left:auto;flex:none}';document.head.appendChild(c);}
function run(){document.querySelectorAll('.app-user-menu').forEach(add);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
new MutationObserver(function(){if(document.querySelector('.app-user-menu:not(:has(.app-user-help))'))run();}).observe(document.documentElement,{childList:true,subtree:true});
})();

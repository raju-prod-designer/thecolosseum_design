/* Mobile: the challenge Reward split opens as a slide-up sheet instead of a popover. */
(function(){if(window.__rwSheet)return;window.__rwSheet=1;
var mq=matchMedia('(max-width:760px),(hover:none) and (pointer:coarse)');
var css='@media (max-width:760px),(hover:none) and (pointer:coarse){.ch-meta-chip.ch-reward .ch-split{display:none!important}.ch-meta-chip.ch-reward{cursor:pointer!important}.ch-meta-chip.ch-reward:hover .ch-rchev{transform:none}}'
+'.rws-bd{position:fixed;inset:0;z-index:1200;background:rgba(17,18,17,.45);opacity:0;transition:opacity .25s ease}.rws-bd.on{opacity:1}'
+'.rws{position:fixed;left:0;right:0;bottom:0;z-index:1201;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -12px 40px rgba(17,18,17,.18);padding:8px 18px calc(18px + env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1);max-height:88vh;overflow-y:auto;box-sizing:border-box;touch-action:pan-y}'
+'.rws.on{transform:translateY(0)}.rws.drag{transition:none}'
+'.rws-grab{display:block;width:38px;height:5px;border-radius:99px;background:#dcdad5;margin:2px auto 14px}'
+'.rws-hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 2px 10px}'
+'.rws-hd h3{font-family:"P22Mackinac",serif;font-weight:500;font-size:21px;letter-spacing:-.01em;margin:0;color:var(--ink2,#1c1d1c)}'
+'.rws-hd span{font-size:12px;font-weight:600;color:var(--t-mute)}.rws-hd b{font-size:15px;color:var(--ink2,#1c1d1c);margin-left:6px;font-variant-numeric:tabular-nums}'
+'.rws .ch-split{position:static!important;opacity:1!important;visibility:visible!important;transform:none!important;border:0!important;box-shadow:none!important;min-width:0!important;width:auto!important;padding:0!important;display:block!important;left:auto!important}'
+'.rws .ch-split-row{padding:12px 2px;gap:12px}.rws .ch-split-row+.ch-split-row{border-top:1px solid var(--line)}.rws .ch-split-sub{margin:-8px 2px 10px 38px;font-size:12px}'
+'.rws .ch-split-pl{font-size:14.5px}.rws .ch-split-amt{font-size:16px}'
+'.rws .ch-split-in{min-width:84px;box-sizing:border-box;text-align:right;font-size:16px;padding:10px 14px;border-radius:12px;background:var(--field,#f4f4f3);border-color:var(--field,#f4f4f3);margin-left:6px;-webkit-user-select:text;user-select:text}'
+'.rws .ch-split-in:focus{background:#fff;border-color:var(--blue,#678DC6);box-shadow:0 0 0 3px rgba(103,141,198,.16)}'
+'.rws .ch-split-note{font-size:12.5px;padding:6px 2px}.rws .ch-split-wal{padding:8px 2px}.rws .ch-split-wal .k{font-size:13.5px}.rws .ch-split-wal .v{font-size:14px}.rws .ch-split-div{margin:8px 0}'
+'.wt-mb{z-index:1300!important}'
+'.rws .wt-acts{margin:14px 0 0;gap:10px}.rws .wt-add,.rws .wt-set{height:50px;font-size:14.5px;padding:0 16px}'
+'.rws-done{display:flex;align-items:center;justify-content:center;width:100%;height:50px;margin-top:16px;border:0;border-radius:999px;background:var(--ink2,#1c1d1c);color:#fff;font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var bd,sh,box,home,proxy,chip,vvH;
function total(){var b=chip&&chip.querySelector('.ch-budget');var t=sh&&sh.querySelector('.rws-tot');if(b&&t)t.textContent='$'+b.textContent;}
function fit(){if(!sh||!window.visualViewport)return;var v=visualViewport,k=Math.max(0,innerHeight-v.height-v.offsetTop);sh.style.bottom=k+'px';sh.style.maxHeight=(v.height*.88)+'px';}
function open(rw){box=rw.querySelector('.ch-split');if(!box||sh)return;chip=rw;home=rw;
 bd=document.createElement('div');bd.className='rws-bd';
 sh=document.createElement('div');sh.className='rws';sh.setAttribute('role','dialog');sh.setAttribute('aria-label','Reward split');
 sh.innerHTML='<span class="rws-grab"></span><div class="rws-hd"><h3>Reward</h3><span>Total<b class="rws-tot"></b></span></div>';
 sh.appendChild(box);
 document.body.appendChild(bd);document.body.appendChild(sh);
 box.querySelectorAll('.ch-split-in').forEach(function(el){el.setAttribute('inputmode','numeric');el.setAttribute('enterkeyhint','done');el.setAttribute('contenteditable','true');el.setAttribute('spellcheck','false');});
 var detail=rw.closest('.ch-detail')||document.body;proxy=document.createElement('span');proxy.className='ch-split-in';proxy.hidden=true;detail.appendChild(proxy);
 total();requestAnimationFrame(function(){bd.classList.add('on');sh.classList.add('on');});
 bd.addEventListener('click',close);
 sh.addEventListener('input',function(e){var el=e.target.closest('.ch-split-in');if(!el)return;proxy.setAttribute('data-idx',el.getAttribute('data-idx'));proxy.textContent=el.textContent;proxy.dispatchEvent(new Event('input',{bubbles:true}));total();});
 sh.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.closest('.ch-split-in')){e.preventDefault();e.target.blur();}});
 drag();if(window.visualViewport){vvH=fit;visualViewport.addEventListener('resize',vvH);visualViewport.addEventListener('scroll',vvH);}}
function close(){if(!sh)return;if(document.activeElement&&sh.contains(document.activeElement))document.activeElement.blur();
 var s=sh,b=bd;s.style.transform='';s.classList.remove('on');b.classList.remove('on');
 if(window.visualViewport&&vvH){visualViewport.removeEventListener('resize',vvH);visualViewport.removeEventListener('scroll',vvH);}
 if(box)box.querySelectorAll('.ch-split-in').forEach(function(el){el.removeAttribute('contenteditable');});
 setTimeout(function(){if(home&&box)home.appendChild(box);if(proxy)proxy.remove();s.remove();b.remove();},320);sh=bd=null;}
function drag(){var y0=null,dy=0,s=sh;
 s.addEventListener('touchstart',function(e){if(s.scrollTop>0||e.target.closest('.ch-split-in'))return;y0=e.touches[0].clientY;dy=0;},{passive:true});
 s.addEventListener('touchmove',function(e){if(y0===null)return;dy=Math.max(0,e.touches[0].clientY-y0);if(dy>4){s.classList.add('drag');s.style.transform='translateY('+dy+'px)';}},{passive:true});
 s.addEventListener('touchend',function(){if(y0===null)return;s.classList.remove('drag');y0=null;if(dy>90)close();else s.style.transform='';});}
document.addEventListener('click',function(e){if(!mq.matches||sh)return;var rw=e.target.closest&&e.target.closest('.ch-meta-chip.ch-reward');if(!rw||rw.hidden)return;e.preventDefault();rw.classList.remove('split-open');open(rw);},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
document.addEventListener('pointerdown',function(e){if(sh&&e.target.closest&&e.target.closest('.rws .wt-set')){e.preventDefault();close();}},true);
document.addEventListener('pointerdown',function(e){var el=sh&&e.target.closest&&e.target.closest('.rws .ch-split-in');if(!el)return;if(el.getAttribute('contenteditable')!=='true')el.setAttribute('contenteditable','true');setTimeout(function(){if(document.activeElement!==el){el.focus();var r=document.createRange();r.selectNodeContents(el);r.collapse(false);var sl=getSelection();sl.removeAllRanges();sl.addRange(r);}},0);},true);
})();

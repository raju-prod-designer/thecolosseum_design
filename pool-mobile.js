/* Company "All candidates" (pool) — mobile layout + native interactions */
(function(){
var MQ=matchMedia('(max-width:760px)');
var css='@media (max-width:760px){'
+'.pool .pool-top{justify-content:flex-start!important;position:sticky!important;top:0!important;z-index:40!important}'
+'.pool .pool-top .pool-logo{margin:0!important;font-size:18px!important}'
+'.pool .pool-body{padding:18px 16px calc(130px + env(safe-area-inset-bottom))!important}'
+'.pool .pool-h1-row{display:none!important}'
+'.pool .pool-controls>.all-ttl .all-n{display:none!important}'
+'.pool .pool-controls>.all-ttl{display:flex;align-items:baseline;justify-content:center;gap:10px;text-align:center}.pool .pool-controls>.all-ttl h3{font-size:28px!important}'
+'.pm-srow{display:flex;gap:8px;align-items:center}.pm-srow>.all-search{flex:1;min-width:0}.pm-srow>.cha-dd{position:relative;flex:none}'
+'.pm-srow .cha-btn{height:44px;box-sizing:border-box;padding:0 16px!important;gap:6px!important;font-size:14px!important;border-radius:999px;background:#fff;max-width:none!important;white-space:nowrap}'
+'.pool .pool-h1{font-size:28px!important;text-align:left!important}'
+'.pool .pool-controls{flex-direction:column;align-items:stretch!important;gap:14px!important;border-bottom:0!important;margin:0 0 10px!important;padding-bottom:0!important}'
+'.pool .all-head>#ddChal{position:relative;width:100%}'
+'.pool .all-head>#ddChal>.cha-btn{width:100%;max-width:none!important;height:44px;box-sizing:border-box;padding:0 18px!important;justify-content:space-between;font-size:15px!important;border-radius:999px;background:#fff}'
+'.pool .pool-controls>.vtog{display:none!important}'
+'.pool .pool-controls>.vtog .vtog-b{flex:1;font-size:14.5px!important;justify-content:center}'
+'.pool .all-head{position:sticky;top:var(--pm-top,56px);z-index:auto;flex-direction:column;align-items:stretch!important;gap:10px!important;margin:-10px -16px 12px;padding:10px 16px 12px;background:#f7f7f5}'
+'.pool .all-tools{gap:10px!important}'
+'.pool .all-head.pm-stuck{box-shadow:0 8px 12px -10px rgba(31,33,32,.18)}'
+'.pool .all-head>.all-ttl{display:none}'
+'.pool .all-tools{flex-direction:column;align-items:stretch!important;gap:10px!important;flex-wrap:nowrap!important}'
+'.pool .all-search{width:100%}'
+'.pool .all-search svg{left:16px!important;width:17px!important;height:17px!important}'
+'.pool .all-search input{width:100%!important;height:44px!important;padding:0 16px 0 44px!important;font-size:16px!important;border-radius:999px!important}'
+'.pool .lay-tog{display:none!important}'
+'.pm-frow{display:flex!important;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px}.pm-frow::-webkit-scrollbar{display:none}'
+'.pm-frow>.cha-dd{position:relative;flex:none}'
+'.pm-frow .cha-btn{height:44px;box-sizing:border-box;padding:0 14px!important;gap:6px!important;font-size:14px!important;border-radius:999px;background:#fff;max-width:none!important;white-space:nowrap}'
+'.pm-nsel{display:block!important;position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;border:0;margin:0;padding:0;z-index:3;-webkit-appearance:none;appearance:none;cursor:pointer}'
+'.pool .cha-dd>.cha-menu:not(.md-menu){display:none!important}'
/* multi-select filters → bottom sheet */
+'.pool .cha-dd.open:has(>.md-menu)::after{content:"";position:fixed;inset:0;z-index:2000;background:rgba(17,18,17,.34);animation:pmFade .2s}'
+'.pool .cha-dd.open>.md-menu{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;transform:none!important;width:auto!important;max-width:none!important;max-height:82dvh!important;box-sizing:border-box;border:0!important;border-radius:24px 24px 0 0!important;padding:10px 20px calc(20px + env(safe-area-inset-bottom))!important;z-index:2001;box-shadow:0 -12px 40px rgba(31,33,32,.2)!important;animation:pmUp .28s cubic-bezier(.2,.8,.2,1);overscroll-behavior:contain}'
+'.pool .md-menu::before{content:"";display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto 16px}'
+'.pool .md-menu .md-head{font-size:12px!important;margin:0 0 14px!important;color:var(--t-faint)!important}'
+'.pool .md-menu .md-chips{gap:8px!important}'
+'.pool .md-menu .pchip{min-height:42px;padding:0 16px!important;font-size:14.5px!important;border-radius:999px;-webkit-tap-highlight-color:transparent}'
+'.pool .md-menu .md-reset{display:block;margin:18px auto 0!important;font-size:14px!important;padding:8px!important}'
+'.pm-done{display:flex;align-items:center;justify-content:center;width:100%;height:50px;margin:12px 0 0;border:0;border-radius:999px;background:var(--ink2);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer}'
+'html:has(.pool .cha-dd.open>.md-menu) .pool{overflow:hidden!important}'
/* candidate list */
+'.pool .lxs-roster{padding:0!important;gap:0!important;border-radius:20px!important;overflow:hidden}'
+'.pool .lxs-row{min-height:72px;padding:12px 16px!important;gap:12px!important;border-radius:0!important;-webkit-tap-highlight-color:transparent}'
+'.pool .lxs-row+.lxs-row{border-top:1px solid var(--line)}'
+'.pool .lxs-row.on,.pool .lxs-row:hover{background:transparent!important}'
+'.pool .lxs-row:active{background:var(--field)!important}'
+'.pool .lxs-row.on .lxs-rk{color:var(--t-faint)!important}'
+'.pool .lxs-rk{width:18px!important;font-size:12.5px!important}'
+'.pool .lxs-av{width:46px!important;height:46px!important}'
+'.pool .lxs-nm{font-size:15.5px!important}'
+'.pool .lxs-role{font-size:13px!important}'
+'.pool .lxs-m{font-size:18px!important}'
+'.pool .lxs-row::after{content:"";flex:none;width:14px;height:14px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23b8b9b6%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpolyline points=%279 6 15 12 9 18%27/%3E%3C/svg%3E") center/contain no-repeat}'
/* full profile → pull-up sheet */
+'html body #load>.cprof,html body .pool>.cprof,html body .cprof{top:auto!important;bottom:0!important;left:0!important;right:0!important;height:83dvh!important;zoom:1!important;z-index:2100!important;border-radius:24px 24px 0 0!important;box-shadow:none!important;overscroll-behavior:contain;background:#fff!important;padding:0!important}'
+'html body .cprof.on{animation:pmUp .32s cubic-bezier(.2,.8,.2,1);border-top-left-radius:24px!important;border-top-right-radius:24px!important;isolation:isolate;clip-path:inset(0 round 24px 24px 0 0)}'
+'html body .cprof .cprof-topbar{position:sticky!important;top:0!important;z-index:6;display:block!important;min-height:0!important;height:40px!important;box-sizing:border-box!important;padding:10px 16px 0!important;margin:0 0 -40px!important;background:transparent!important;border-radius:0!important;pointer-events:none;touch-action:none}'
+'html body .cprof .cprof-topbar::before{content:"";display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto}'
+'html body .cprof .cprof-topbar>:not(.cprof-back){display:none!important}'
+'html body .cprof .cprof-back{position:absolute!important;left:auto!important;right:14px!important;top:10px!important;transform:none!important;width:36px!important;height:36px!important;margin:0!important;border-radius:50%!important;border:1px solid var(--line)!important;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%231f2120%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Cline x1=%276%27 y1=%276%27 x2=%2718%27 y2=%2718%27/%3E%3Cline x1=%2718%27 y1=%276%27 x2=%276%27 y2=%2718%27/%3E%3C/svg%3E") center/15px no-repeat!important;font-size:0!important;padding:0!important;display:block!important;pointer-events:auto;box-shadow:0 2px 10px rgba(31,33,32,.1)!important}'
+'html body .cprof .cprof-back svg{display:none!important}'
+'html body .cprof .cprof-inner{padding:42px 0 40px!important;max-width:none!important;margin:0!important}'
+'html body .cprof .cprof-idrow{flex-direction:column;align-items:center!important;justify-content:center!important;text-align:center;gap:12px!important;margin:0!important;padding:0 20px 20px;border-bottom:1px solid var(--line)}'
+'html body .cprof .cprof-co{flex-direction:column;align-items:center!important;gap:12px!important}'
+'html body .cprof .cprof-ic{width:80px!important;height:80px!important}'
+'html body .cprof .cprof-idtext{align-items:center!important;gap:4px!important}'
+'html body .cprof .cprof-name{font-size:26px!important;line-height:1.15!important}'
+'html body .cprof .cprof-sub{font-size:14px!important;white-space:normal!important}'
+'html body .cprof .cpc-links{justify-content:center!important;margin:4px 0 0!important;gap:6px!important}'
+'html body .cprof .cpc-icon{width:40px!important;height:40px!important}'
+'html body .cprof .cprof-card{border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;background:transparent!important;gap:0!important}'
+'html body .cprof .cc-wrap{width:auto!important;margin:0!important}'
+'html body .cprof .cc{overflow:visible!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important}'
+'html body .cprof .cc-tabs{position:sticky!important;top:var(--pm-cpt,54px)!important;z-index:5;display:flex!important;flex-wrap:nowrap!important;justify-content:flex-start!important;overflow-x:auto;scrollbar-width:none;gap:8px!important;padding:10px 20px!important;background:#fff!important;border-top:1px solid var(--line)!important;border-bottom:1px solid var(--line)!important}'
+'html body .cprof .cc-tabs::-webkit-scrollbar{display:none}'
+'html body .cprof .cc-tab{flex:none!important;height:40px;padding:0 16px!important;font-size:14px!important;white-space:nowrap;border:1px solid var(--line)!important;background:#fff!important;box-shadow:none!important;-webkit-tap-highlight-color:transparent}'
+'html body .cprof .cc-tab.on{background:var(--ink2)!important;border-color:var(--ink2)!important;color:#fff!important}'
+'html body .cprof .cc-arrow{display:none!important}'
+'html body .cprof .cc-viewport{padding:22px 20px 8px!important;min-height:0!important}'
+'html body .cprof .cc-viewport h4,html body .cprof .cc-viewport h5{font-size:11.5px!important;margin-bottom:12px!important}'
+'html body .cprof .cc-viewport p,html body .cprof .cc-viewport li{font-size:14.5px;line-height:1.6}'
+'html body .cprof .pnl-sec{margin-bottom:28px!important}'
+'html body .cprof .act{overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;grid-template-columns:auto calc((100vw - 72px) * 52 / 13)!important;column-gap:8px!important;padding-bottom:2px}html body .cprof .act::-webkit-scrollbar{display:none}'
+'html body .cprof .act-grid{gap:4px!important;margin-right:0!important}'
+'html body .cprof .act-months{font-size:13.5px!important;margin:0 0 8px!important}'
+'html body .cprof .act-days{position:sticky;left:0;z-index:2;background:#fff;padding-right:8px;font-size:12.5px!important;gap:5px!important;align-items:center;box-shadow:6px 0 8px -6px rgba(31,33,32,.14)}'
+'html body .cprof .act-legend{position:sticky;left:0;font-size:12.5px!important;justify-content:flex-start!important;margin-top:12px!important;width:calc(100vw - 40px)}'
+'html body .cprof .ar-bdgs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 8px!important}'
+'html body .cprof .ar-bdg{width:auto!important}'
+'html body .cprof .ar-bdg-n{font-size:12.5px!important}'
+'html body .cprof .ar-stats{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px!important}'
+'html body .cprof .snap-grid,html body .cprof .asmt-grid,html body .cprof .ext-cards{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:14px!important}'
+'html body .cprof .comp-row{flex-wrap:wrap}html body .cprof .comp-row>*{flex:1 1 140px}'
+'html body .cprof .cprof-bar{position:sticky!important;bottom:0!important;padding:14px 20px calc(14px + env(safe-area-inset-bottom))!important}'
+'html body .cprof .cprof-bar{flex-direction:column!important;align-items:stretch!important;gap:10px!important;border-top:0!important;box-shadow:none!important;background:linear-gradient(to top,#fff 62%,rgba(255,255,255,0))!important}'
+'html body .cprof .pm-dock{position:sticky;bottom:0;z-index:6;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:linear-gradient(to top,#fff 55%,rgba(255,255,255,0))}'
+'html body .cprof .cprof-bar .cc-tabs,html body .cprof .pm-dock .cc-tabs{position:static!important;top:auto!important;pointer-events:auto;width:88%;box-sizing:border-box;align-self:center;margin:0 auto!important;padding:4px!important;gap:6px!important;border:1px solid var(--line)!important;border-radius:999px!important;background:#f1f0ed!important;box-shadow:0 10px 30px rgba(31,33,32,.16)!important}'
+'html body .cprof .cprof-bar .cc-tab,html body .cprof .pm-dock .cc-tab{height:38px;border:1px solid var(--line)!important;border-radius:999px!important}html body .cprof .cprof-bar .cc-tab:not(.on),html body .cprof .pm-dock .cc-tab:not(.on){background:#fff!important}'
+'html body .cprof .cprof-invite{width:100%;height:52px;padding:0!important;font-size:15.5px!important}'
+'html.pm-lock .pool{overflow:hidden!important}'
+'.pm-cpbd{position:fixed;inset:0;z-index:2099;background:rgba(17,18,17,.4);display:none;animation:pmFade .2s}html.pm-lock .pm-cpbd{display:block}'
/* fit comparison → pull-up carousel */
+'.fitm{align-items:flex-end!important;padding:0!important;z-index:2050!important;background:rgba(17,18,17,.4)!important}'
+'.fitm .fitm-sheet.pmf{width:100%!important;max-width:none!important;height:90dvh;max-height:90dvh!important;border-radius:24px 24px 0 0!important;display:flex!important;flex-direction:column;overflow:hidden;box-shadow:none!important;animation:pmUp .32s cubic-bezier(.2,.8,.2,1);transform:none}'
+'.pmf-top{flex:none;position:relative;padding:10px 20px 12px;border-bottom:1px solid var(--line);touch-action:none;background:#fff}'
+'.pmf-grab{display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto 10px}.pmf-cmp{margin:0 0 10px;text-align:center;font-family:"P22Mackinac",serif;font-weight:500;font-size:24px;letter-spacing:-.01em;color:var(--ink2);line-height:1.2}'
+'.pmf-hd{display:flex;align-items:baseline;gap:10px;min-height:22px}.pmf-t{font-size:16px;font-weight:700;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pmf-n{font-size:13px;font-weight:600;color:var(--t-faint);font-variant-numeric:tabular-nums;flex:none}'
+'.pmf .fitm-x{top:14px!important;right:14px!important;width:40px!important;height:40px!important}'
+'.pmf-track{flex:1;min-height:0;overflow:hidden;position:relative;touch-action:pan-y}.pmf-rail{display:flex;height:100%;will-change:transform}'
+'.pmf-page{flex:0 0 100%;min-width:0;height:100%;box-sizing:border-box;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.pmf-page::-webkit-scrollbar{display:none}'
+'.pmf-half{flex:1 0 auto;min-height:50%;box-sizing:border-box;padding:22px 20px;display:flex;flex-direction:column;justify-content:center}.pmf-half.l{background:#f7f7f5;border-bottom:1px solid var(--line)}'
+'.pmf-half>*,html body .fitm .pmf .pmf-half>.fitm-hl,html body .fitm .pmf .pmf-half>.fitm-hr,html body .fitm .pmf .pmf-half>.fitm-c{padding:0!important;border:0!important;background:none!important;margin:0!important}'
+'.pmf .fitm-l{font-size:11.5px!important;margin-bottom:12px!important}.pmf .fitm-c p{font-size:15px!important;line-height:1.6!important}.pmf .fitm-c p+p{margin-top:10px!important}'
+'.pmf .fitm-v.ghost{display:none!important}.pmf .fitm-v{font-size:11px!important;padding:5px 11px!important;margin-bottom:12px!important}.pmf .fitm-big{font-size:24px!important}'
+'.pmf .fitm-list li{font-size:15px!important;line-height:20px!important;grid-template-columns:20px 1fr auto!important;column-gap:12px!important}.pmf .fitm-list li em{font-size:13px!important}.pmf .fitm-dot{width:20px!important;height:20px!important}'
+'.pmf .fitm-kv{font-size:15px!important;gap:10px 16px!important}.pmf .fitm-kv dt{font-size:13px!important}.pmf .fitm-extra span{font-size:13px!important}.pmf .fitm-soft-r{font-size:14.5px!important}'
+'.pmf .fitm-kind{font-size:10.5px!important;padding:5px 11px!important;margin-bottom:12px!important;align-self:flex-start}.pmf .fitm-ttl{font-size:24px!important;line-height:1.2!important;margin-bottom:12px!important}.pmf .fitm-meta{font-size:14px!important;gap:6px 18px!important}'
+'.pmf .fitm-hr{display:grid!important;grid-template-columns:60px minmax(0,1fr) auto;grid-template-areas:"av nm sc" "av ro sc" "bd bd bd";column-gap:14px;align-items:center}'
+'.pmf .fitm-who{display:contents!important}.pmf .fitm-hr .fitm-av{grid-area:av;width:60px!important;height:60px!important;margin:0!important;align-self:center!important}'
+'.pmf .fitm-nm{grid-area:nm;font-size:23px!important;white-space:normal!important;align-self:end}.pmf .fitm-role{grid-area:ro;font-size:14px!important;white-space:normal!important;margin-top:4px!important;align-self:start}'
+'.pmf .fitm-who .pc-bdg{grid-area:bd;margin:20px 0 0!important;gap:10px 18px!important}.pmf .fitm-who .pc-bdg:empty{display:none}.pmf .pc-bdg .pb{font-size:14px!important;gap:8px!important}.pmf .pc-bdg .pb-hex{width:30px!important;height:34px!important}.pmf .pc-bdg .pb-hex svg{width:15px!important;height:15px!important}'
+'.pmf .fitm-hr .fitm-score{grid-area:sc;align-self:center!important;margin:0!important;border-radius:16px!important;padding:10px 14px 8px!important}.pmf .fitm-score b{font-size:30px!important}.pmf .fitm-score b i{font-size:14px!important}.pmf .fitm-score span{font-size:10px!important}'
+'.pmf-foot{flex:none;padding:12px 20px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:#fff;display:flex;flex-direction:column;gap:12px}'
+'.pmf-dots{display:flex;justify-content:center;gap:4px}.pmf-dots button{width:22px;height:22px;border:0;padding:0;background:none;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}.pmf-dots button::before{content:"";width:6px;height:6px;border-radius:9px;background:#d4d5d2;transition:width .2s,background .2s}.pmf-dots button.on::before{width:18px;background:var(--ink2)}'
+'.pmf-foot .fitm-full{width:100%!important;height:52px!important;padding:0!important;border-radius:999px!important;font-size:15.5px!important;font-weight:700!important;background:var(--ink2)!important;color:#fff!important;flex:none!important;order:0!important}'
+'html.pm-lock-f .pool{overflow:hidden!important}'

+'}'
+'.pm-nsel,.pm-done,.pm-short{display:none}@media (min-width:761px){.pm-frow{display:contents}}'
+'@media (max-width:760px){.pool .tw-nav .pm-long{display:none}.pool .tw-nav .pm-short{display:inline}}'
+'@keyframes pmUp{from{transform:translateY(100%)}to{transform:none}}@keyframes pmFade{from{opacity:0}to{opacity:1}}';
var st=document.createElement('style');st.id='pool-mobile-css';st.textContent=css;document.head.appendChild(st);

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function nsel(dd,label){if(!dd||dd.querySelector('.pm-nsel'))return;var menu=dd.querySelector('.cha-menu');if(!menu)return;
 var s=document.createElement('select');s.className='pm-nsel';s.setAttribute('aria-label',label);dd.appendChild(s);
 function lbl(x){var tx=x.querySelector('.cha-txt');if(tx){var title=[].filter.call(tx.childNodes,function(n){return n.nodeType===3;}).map(function(n){return n.nodeValue;}).join('').trim(),ch=[].map.call(tx.querySelectorAll('.cha-chip'),function(c){return c.textContent.trim();}).filter(Boolean);return title+(ch.length?' \u00b7 '+ch.join(' \u00b7 '):'');}var sp=x.querySelectorAll(':scope>span:not(.dot)');return sp.length?[].map.call(sp,function(s){return s.textContent.trim();}).filter(Boolean).join(' \u00b7 '):x.textContent.trim();}
 function fill(){var o=[].slice.call(menu.querySelectorAll('.cha-opt')),has=o.some(function(x){return x.classList.contains('sel');}),h=has?'':'<option value="" selected disabled>'+esc(label)+'</option>',grp=false;
  [].forEach.call(menu.querySelectorAll('.cha-sec,.cha-opt'),function(x){if(x.classList.contains('cha-sec')){h+=(grp?'</optgroup>':'')+'<optgroup label="'+esc(x.textContent.trim())+'">';grp=true;return;}var i=o.indexOf(x);h+='<option value="'+i+'"'+(x.classList.contains('sel')?' selected':'')+'>'+esc(lbl(x))+'</option>';});
  s.innerHTML=h+(grp?'</optgroup>':'');}
 fill();new MutationObserver(fill).observe(menu,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 s.addEventListener('change',function(){var o=menu.querySelectorAll('.cha-opt')[+s.value];if(o)o.click();});}
function sheet(dd){if(!dd)return;var menu=dd.querySelector('.md-menu');if(!menu)return;
 function add(){if(!menu.querySelector('.pm-done')){var b=document.createElement('button');b.type='button';b.className='pm-done';b.textContent='Done';menu.appendChild(b);}}
 add();new MutationObserver(add).observe(menu,{childList:true});
 menu.addEventListener('click',function(e){if(e.target.closest('.pm-done')){e.stopPropagation();dd.classList.remove('open');}});
 var sy=null,dy=0;
 menu.addEventListener('touchstart',function(e){if(menu.scrollTop>0){sy=null;return;}sy=e.touches[0].clientY;dy=0;},{passive:true});
 menu.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy>0){menu.style.transition='none';menu.style.transform='translateY('+dy+'px)';}},{passive:true});
 menu.addEventListener('touchend',function(){if(sy==null)return;sy=null;menu.style.transition='transform .22s ease-out';if(dy>90){dd.classList.remove('open');}menu.style.transform='';});}
function init(pool){if(pool.__pm)return;pool.__pm=1;
 var tools=pool.querySelector('.all-tools'),head=pool.querySelector('.all-head'),top=pool.querySelector('.pool-top');
 var q=function(s){return pool.querySelector(s);},srch=q('.all-search'),ttl=q('.all-ttl'),ctl=q('.pool-controls'),chal=q('#ddChal'),dR=q('#ddReq'),dT=q('#ddTech'),dS=q('#ddSort'),lt=tools&&tools.querySelector('.lay-tog');
 var sr=document.createElement('div');sr.className='pm-srow';var fr=document.createElement('div');fr.className='pm-frow';
 function place(){if(!tools)return;if(MQ.matches){[srch,dS].forEach(function(x){if(x)sr.appendChild(x);});[dR,dT].forEach(function(x){if(x)fr.appendChild(x);});tools.insertBefore(sr,tools.firstChild);tools.insertBefore(fr,sr.nextSibling);if(ttl&&ctl)ctl.insertBefore(ttl,ctl.firstChild);if(chal&&head)head.insertBefore(chal,tools);}
  else{[srch,dR,dT,dS].forEach(function(x){if(x)tools.insertBefore(x,lt||null);});if(sr.parentNode)sr.remove();if(fr.parentNode)fr.remove();if(ttl&&head)head.insertBefore(ttl,head.firstChild);if(chal&&ctl)ctl.insertBefore(chal,ctl.firstChild);}}
 place();if(MQ.addEventListener)MQ.addEventListener('change',place);
 nsel(pool.querySelector('#ddChal'),'Challenge');nsel(pool.querySelector('#ddSort'),'Sort by');
 sheet(pool.querySelector('#ddReq'));sheet(pool.querySelector('#ddTech'));
 pool.addEventListener('click',function(e){var t=e.target;if(t.classList&&t.classList.contains('cha-dd')&&t.classList.contains('open')){t.classList.remove('open');}},true);
 pool.querySelectorAll('.tw-nav a').forEach(function(a){var w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT),n,hit=[];while((n=w.nextNode()))if(n.nodeValue.indexOf('Challenges & Jobs')>=0)hit.push(n);hit.forEach(function(n){var s=document.createElement('span');s.innerHTML='<span class="pm-long">Challenges &amp; Jobs</span><span class="pm-short">Challenges</span>';n.parentNode.replaceChild(s,n);});});
 function lay(){if(top)pool.style.setProperty('--pm-top',top.offsetHeight+'px');}
 lay();if(window.ResizeObserver&&top)new ResizeObserver(lay).observe(top);
 if(head)pool.addEventListener('scroll',function(){if(!MQ.matches)return;var r=head.getBoundingClientRect(),tt=top?top.getBoundingClientRect().bottom:0;head.classList.toggle('pm-stuck',r.top<=tt+1&&pool.scrollTop>0);},{passive:true});
}
/* on mobile a candidate tap opens the fit comparison as a pull-up carousel: challenge on top, candidate below; "View full profile" opens the profile sheet */
function buildFit(f){var sh=f.querySelector('.fitm-sheet');if(!sh||sh.__pmf)return;var sc=sh.querySelector('.fitm-scroll'),hl=sh.querySelector('.fitm-hl'),hr=sh.querySelector('.fitm-hr'),body=sh.querySelector('.fitm-body'),full=sh.querySelector('.fitm-full'),x=sh.querySelector('.fitm-x');if(!sc||!hl||!hr||!body)return;sh.__pmf=1;sh.classList.add('pmf');
 var pages=[['Overview',hl,hr]],cells=[].slice.call(body.querySelectorAll(':scope>.fitm-c'));
 for(var i=0;i+1<cells.length;i+=2){var t=cells[i].querySelector('.fitm-l');pages.push([t?t.textContent.trim():'',cells[i],cells[i+1]]);}
 var top=document.createElement('div');top.className='pmf-top';top.innerHTML='<i class="pmf-grab"></i><h3 class="pmf-cmp">Comparison</h3><div class="pmf-hd"><b class="pmf-t"></b><span class="pmf-n"></span></div>';if(x)top.appendChild(x);
 var tr=document.createElement('div');tr.className='pmf-track';var rail=document.createElement('div');rail.className='pmf-rail';tr.appendChild(rail);
 pages.forEach(function(p){var pg=document.createElement('section');pg.className='pmf-page';var a=document.createElement('div');a.className='pmf-half l';a.appendChild(p[1]);var b=document.createElement('div');b.className='pmf-half r';b.appendChild(p[2]);pg.appendChild(a);pg.appendChild(b);rail.appendChild(pg);});
 var ft=document.createElement('div');ft.className='pmf-foot';var dots=document.createElement('div');dots.className='pmf-dots';dots.innerHTML=pages.map(function(p,k){return '<button type="button" aria-label="'+esc(p[0]||('Page '+(k+1)))+'"></button>';}).join('');ft.appendChild(dots);if(full)ft.appendChild(full);
 sc.remove();sh.appendChild(top);sh.appendChild(tr);sh.appendChild(ft);
 var cur=0,N=pages.length;function upd(){top.querySelector('.pmf-t').textContent=pages[cur]?pages[cur][0]:'';top.querySelector('.pmf-n').textContent=(cur+1)+' / '+N;[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===cur);});}
 function go(k,anim){cur=Math.max(0,Math.min(N-1,k));rail.style.transition=anim===false?'none':'transform .34s cubic-bezier(.2,.8,.2,1)';rail.style.transform='translate3d('+(-cur*100)+'%,0,0)';upd();}
 go(0,false);
 dots.addEventListener('click',function(e){var d=e.target.closest('button');if(!d)return;go([].indexOf.call(dots.children,d));});
 var hx=null,hy=0,hdx=0,lock=0,ht=0;
 tr.addEventListener('touchstart',function(e){var t=e.touches[0];hx=t.clientX;hy=t.clientY;hdx=0;lock=0;ht=Date.now();},{passive:true});
 tr.addEventListener('touchmove',function(e){if(hx==null)return;var t=e.touches[0],dx=t.clientX-hx,dy=t.clientY-hy;if(!lock){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;lock=Math.abs(dx)>Math.abs(dy)?1:2;}if(lock!==1)return;if(e.cancelable)e.preventDefault();hdx=dx;if((cur===0&&dx>0)||(cur===N-1&&dx<0))dx=dx/3;rail.style.transition='none';rail.style.transform='translate3d(calc('+(-cur*100)+'% + '+dx+'px),0,0)';},{passive:false});
 tr.addEventListener('touchend',function(){if(hx==null)return;hx=null;if(lock!==1)return;var w=tr.clientWidth,v=Math.abs(hdx)/Math.max(1,Date.now()-ht);go(cur+((Math.abs(hdx)>w*.22||(Math.abs(hdx)>30&&v>.35))?(hdx<0?1:-1):0));});
 tr.addEventListener('touchcancel',function(){if(hx!=null){hx=null;go(cur);}});
 var sy=null,dy=0,t0=0;
 top.addEventListener('touchstart',function(e){if(e.target.closest('.fitm-x'))return;sy=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
 top.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy<=0){sh.style.transform='';return;}if(e.cancelable)e.preventDefault();sh.style.transition='none';sh.style.transform='translateY('+dy+'px)';},{passive:false});
 top.addEventListener('touchend',function(){if(sy==null)return;var v=dy/Math.max(1,Date.now()-t0);sy=null;sh.style.transition='transform .25s cubic-bezier(.2,.8,.2,1)';if(dy>110||(dy>40&&v>.6)){sh.style.transform='translateY(100%)';setTimeout(function(){if(x)x.click();else f.classList.remove('on');},220);}else sh.style.transform='';});}
function hookFit(f){if(f.__pmH)return;f.__pmH=1;
 new MutationObserver(function(){var on=MQ.matches&&f.classList.contains('on');document.documentElement.classList.toggle('pm-lock-f',on);if(on)buildFit(f);}).observe(f,{attributes:true,attributeFilter:['class'],childList:true});}
function dockTabs(c){var on=MQ.matches&&c.classList.contains('on'),cc=c.querySelector('.cc'),tb=cc&&cc.querySelector(':scope .cc-tabs');
 if(on){if(!tb)return;c.querySelectorAll('.cprof-bar .cc-tabs,.pm-dock .cc-tabs').forEach(function(o){if(o!==tb)o.remove();});tb.__home=tb.parentNode;tb.__next=tb.nextSibling;var bar=c.querySelector('.cprof-bar');if(bar)bar.insertBefore(tb,bar.firstChild);else{var d=c.querySelector('.pm-dock');if(!d){d=document.createElement('div');d.className='pm-dock';c.appendChild(d);}d.appendChild(tb);}
  if(!tb.__pmC){tb.__pmC=1;tb.addEventListener('click',function(e){var t=e.target.closest('.cc-tab');if(t)setTimeout(function(){var l=t.offsetLeft-(tb.clientWidth-t.offsetWidth)/2;tb.scrollTo({left:l,behavior:'smooth'});},0);});}}
 else c.querySelectorAll('.cprof-bar .cc-tabs,.pm-dock .cc-tabs').forEach(function(o){if(o.__home&&o.__home.isConnected){o.__home.insertBefore(o,o.__next&&o.__next.parentNode===o.__home?o.__next:o.__home.firstChild);}});}
function hookProf(c){if(c.__pmH)return;c.__pmH=1;var bd=document.createElement('div');bd.className='pm-cpbd';if(MQ.addEventListener)MQ.addEventListener('change',function(){dockTabs(c);});
 function close(){var b=c.querySelector('.cprof-back');if(b)b.click();else c.classList.remove('on');}
 document.addEventListener('click',function(e){if(!MQ.matches||!c.classList.contains('on')||c.contains(e.target)||(e.target.closest&&e.target.closest('.arm-back')))return;e.preventDefault();e.stopPropagation();close();},true);
 c.addEventListener('click',function(e){if(MQ.matches&&e.target.closest('.cc-tab'))setTimeout(function(){c.querySelectorAll('.act').forEach(function(a){if(!a.__pmS){a.__pmS=1;a.scrollLeft=a.scrollWidth;}});},30);});
 new MutationObserver(function(){var on=MQ.matches&&c.classList.contains('on');document.documentElement.classList.toggle('pm-lock',on);c.style.transform='';c.style.transition='';dockTabs(c);function pb(){if(c.classList.contains('on')&&c.parentNode&&bd.nextSibling!==c)c.parentNode.insertBefore(bd,c);}pb();if(on){requestAnimationFrame(pb);setTimeout(pb,120);}
  if(on)setTimeout(function(){var tb=c.querySelector('.cprof-topbar');if(tb)c.style.setProperty('--pm-cpt',tb.offsetHeight+'px');c.querySelectorAll('.act').forEach(function(a){a.scrollLeft=a.scrollWidth;});},30);}).observe(c,{attributes:true,attributeFilter:['class']});
 var sy=null,dy=0,t0=0;
 c.addEventListener('touchstart',function(e){if(!MQ.matches||c.scrollTop>0||e.target.closest('.act,.cc-tabs')){sy=null;return;}sy=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
 c.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy<=0){c.style.transform='';return;}if(e.cancelable)e.preventDefault();c.style.transition='none';c.style.transform='translateY('+dy+'px)';},{passive:false});
 c.addEventListener('touchend',function(){if(sy==null)return;var v=dy/Math.max(1,Date.now()-t0);sy=null;c.style.transition='transform .25s cubic-bezier(.2,.8,.2,1)';if(dy>110||(dy>40&&v>.6)){c.style.transform='translateY(100%)';setTimeout(close,220);}else c.style.transform='';});}
function scan(){var p=document.querySelector('.pool');if(p)init(p);document.querySelectorAll('.fitm').forEach(hookFit);document.querySelectorAll('.cprof').forEach(hookProf);}
new MutationObserver(scan).observe(document.body,{childList:true});scan();
})();

/* Mobile: challenge detail (Challenges won / Currently pursuing) opens as a slide-up sheet */
(function(){if(window.__pmArm)return;window.__pmArm=1;
var st=document.createElement('style');st.textContent='@media (max-width:760px){html body .arm-back{z-index:2300;align-items:flex-end;padding:0;background:rgba(17,18,17,.45);backdrop-filter:none;-webkit-backdrop-filter:none;transition:opacity .25s ease}'
+'html body .arm{width:100%;max-width:none;max-height:88dvh;border:0;border-radius:22px 22px 0 0;padding:30px 20px calc(24px + env(safe-area-inset-bottom));transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1);box-shadow:0 -12px 40px rgba(17,18,17,.18);overscroll-behavior:contain}'
+'html body .arm::before{content:"";position:absolute;top:10px;left:50%;width:38px;height:5px;margin-left:-19px;border-radius:99px;background:#dcdad5}'
+'html body .arm-back.on .arm{transform:none}html body .arm.pm-drag{transition:none}'
+'html body .arm .arm-x{top:14px;right:14px}}';document.head.appendChild(st);
var mq=matchMedia('(max-width:760px)'),y0=null,dy=0,arm=null;
document.addEventListener('touchstart',function(e){if(!mq.matches)return;var a=e.target.closest&&e.target.closest('.arm');if(!a||a.scrollTop>0){y0=null;return;}arm=a;y0=e.touches[0].clientY;dy=0;},{passive:true});
document.addEventListener('touchmove',function(e){if(y0==null||!arm)return;dy=e.touches[0].clientY-y0;if(dy>4){arm.classList.add('pm-drag');arm.style.transform='translateY('+dy+'px)';}else if(dy<0){y0=null;arm.style.transform='';}},{passive:true});
document.addEventListener('touchend',function(){if(y0==null||!arm)return;var a=arm;y0=null;arm=null;a.classList.remove('pm-drag');if(dy>90){var x=a.querySelector('.arm-x');a.style.transform='translateY(100%)';if(x)x.click();}else a.style.transform='';});
})();

/* Company side mobile layer: Funds, Activity log, Profile, Settings (patterns mirror the candidate side) */
(function(){
if(window.__coMob)return;window.__coMob=1;
var BP='(max-width:640px)',mq=matchMedia(BP),R=document.documentElement;
var pg=document.getElementById('bfSlide')?'funds':document.getElementById('ddMem')?'log':document.querySelector('#viewProfile .pf-head')?'prof':document.getElementById('team')?'set':'';
if(!pg)return;R.classList.add('cm-'+pg);
var css='@media '+BP+'{'
/* shared page header */
+'html .hd{align-items:center!important;text-align:center;gap:18px!important;padding-bottom:22px!important}'
+'html .hd h1,html .st-title{font-size:30px!important;line-height:1.12;margin-bottom:8px!important}'
+'html .hd p,html .st-sub{font-size:14px!important;line-height:1.55;max-width:36ch;margin-left:auto!important;margin-right:auto!important;text-wrap:balance}'
+'html .hd .btn-black{align-self:stretch!important;height:48px;justify-content:center;font-size:15px;border-radius:999px}'
+'html .st-title,html .st-sub{text-align:center}'
+'html .app{padding-bottom:120px!important}'
/* bottom sheets */
+'.cm-sheet-grab{display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto 14px}'
/* ---------- Funds ---------- */
+'.cm-funds .bal{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0!important;border:1px solid var(--line);border-radius:18px;background:#fff;overflow:hidden;box-shadow:var(--shadow-card,0 1px 2px rgba(31,33,32,.05));margin-top:22px!important}'
+'.cm-funds .bal-c{border:0!important;border-radius:0!important;background:#fff!important;box-shadow:none!important;padding:15px 16px 16px!important}'
+'.cm-funds .bal-c:nth-of-type(2n){border-left:1px solid var(--line)!important}'
+'.cm-funds .bal-c:nth-of-type(n+3){border-top:1px solid var(--line)!important}'
+'.cm-funds .bal-c .v{font-size:25px!important}'
+'.cm-funds .bf{margin-top:28px!important}'
+'.cm-seg{display:flex;gap:2px;padding:3px;margin:0 0 14px;border-radius:999px;background:var(--field);border:1px solid var(--line)}'
+'.cm-seg button{flex:1;min-width:0;height:40px;border:0;border-radius:999px;background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--t-mute);cursor:pointer;-webkit-tap-highlight-color:transparent;display:flex;align-items:center;justify-content:center;gap:6px;transition:background .2s,color .2s,box-shadow .2s;white-space:nowrap}'
+'.cm-seg button.on{background:#fff;color:var(--ink2);box-shadow:0 1px 3px rgba(31,33,32,.12)}'
+'.cm-seg button i{width:7px;height:7px;border-radius:50%;background:#c98a3a;flex:none}'
+'.cm-funds .bf-focus,.cm-funds .bf-stat,.cm-funds .bf-track{display:none!important}.cm-funds .hd p:not(.cm-sub){display:none!important}'+'.cm-car{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;scrollbar-width:none;margin:-10px -14px -14px;padding:10px 14px 22px;scroll-padding:0 14px}.cm-car::-webkit-scrollbar{display:none}'+'.cm-car>.bf-big{flex:0 0 100%;box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;padding:18px!important;border-radius:20px!important;border:1px solid var(--line)!important;background:#fff;transition:border-color .2s,box-shadow .2s}.cm-car>.bf-big.cur{border-color:var(--ink2)!important}'+'.cm-car .bf-n b{font-size:40px!important}.cm-car .bf-note{font-size:14px!important;line-height:1.55}'+'.cm-dots{display:flex;justify-content:center;gap:0;margin:2px 0 0}.cm-dots button{width:14px;height:22px;transition:width .25s;padding:0;border:0;background:none;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}.cm-dots button::before{content:"";width:6px;height:6px;border-radius:999px;background:var(--line);transition:width .25s,background .25s}.cm-dots button.on{width:26px}.cm-dots button.on::before{width:18px;background:var(--ink2)}'
+'.cm-funds .bf-focus{touch-action:pan-y}'
+'.cm-funds .bf-big{width:100%!important;box-sizing:border-box;padding:18px!important;border-radius:20px!important}'
+'.cm-funds .bf-n b{font-size:40px!important}'
+'.cm-funds .bf-note{font-size:14px!important;line-height:1.55}'
+'.cm-funds .bf-exp{margin-top:14px!important;padding-top:0!important}'
+'.cm-funds .bf-list:not(.fh-list){border:0!important;border-radius:0!important;overflow:visible!important;background:none!important;display:flex;flex-direction:column;gap:10px}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row.head{display:none!important}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:12px!important;padding:16px!important;border:1px solid var(--line)!important;border-radius:18px;background:#fff;box-shadow:var(--shadow-card,0 1px 2px rgba(31,33,32,.05))}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row>.bf-rk{display:none!important}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row>.bf-who{grid-column:1/-1!important;min-width:0}'
+'.cm-funds .bf-row .bf-who b{font-size:15px;line-height:1.3;white-space:normal!important}'
+'.cm-funds .bf-row .bf-who em{white-space:normal!important;font-size:12.5px;line-height:1.45}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row>.bf-amt{grid-column:1!important;align-self:center}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row>.bf-verd{display:block!important;grid-column:1/-1!important;font-size:12.5px;line-height:1.45;margin:-4px 0 0!important}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row>.bf-act{grid-column:1/-1!important;justify-self:stretch!important;display:flex!important;flex-direction:row!important;gap:8px}'
+'.cm-funds .bf-list:not(.fh-list)>.bf-row>.bf-act .bf-btn{flex:1;height:44px;font-size:14px}'
+'.cm-funds .fh{margin-top:36px!important;padding-top:28px!important}'
+'.cm-funds .fh-hd h2{font-size:22px!important}'
+'.cm-funds .fh-list{border:1px solid var(--line)!important;border-radius:18px!important;overflow:hidden;background:#fff}'
+'.cm-funds .fh-row.head{display:none!important}'
+'.cm-funds .fh-row:not(.head){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:6px 14px!important;padding:14px 16px!important;align-items:center}'
+'.cm-funds .fh-row>.bf-who{grid-column:1!important;grid-row:1;min-width:0}'
+'.cm-funds .fh-row>.fh-amt{display:block!important;grid-column:2!important;grid-row:1;align-self:start;font-size:15px;text-align:right}'
+'.cm-funds .fh-row>.fh-dt{grid-column:1!important;grid-row:2;order:0!important;font-weight:500;color:var(--t-mute)}'
+'.cm-funds .fh-row>span:nth-child(3){display:block!important;grid-column:2!important;grid-row:2;justify-self:end}'
+'.cm-funds .fh-row .bf-who .nm{min-width:0}'
+'.cm-funds .fh-row .bf-who b{display:block;font-size:14px;line-height:1.35}'
+'.cm-funds .fh-row .bf-who em{display:block;margin-top:2px}'
+'.cm-funds .fh-pg{flex-direction:column;gap:10px;align-items:center!important;padding:14px!important;text-align:center}'
+'.cm-funds .fh-pgb{display:flex!important;align-items:center;gap:6px!important;width:100%}.cm-funds .fh-pb{width:40px!important;height:40px!important;flex:none;-webkit-tap-highlight-color:transparent}'+'.cm-funds .fh-pb[aria-label="Previous page"],.cm-funds .fh-pb[aria-label="Next page"]{width:48px!important;height:48px!important;border:1px solid var(--line)!important;border-radius:999px!important;background:#fff!important;color:var(--ink2)!important;box-shadow:0 1px 2px rgba(31,33,32,.06)}'+'.cm-funds .fh-pb[aria-label="Previous page"]{margin-right:auto}.cm-funds .fh-pb[aria-label="Next page"]{margin-left:auto}'+'.cm-funds .fh-pb[aria-label$="page"] svg{width:20px!important;height:20px!important;stroke-width:2.2}.cm-funds .fh-pb[aria-label$="page"]:active:not(:disabled){background:var(--field)!important}.cm-funds .fh-pb:disabled{opacity:.35}'
+'.cm-funds .mb{padding:0!important;align-items:flex-end!important}'
+'.cm-funds .md{width:100%!important;max-height:90dvh!important;border:0!important;border-radius:24px 24px 0 0!important;padding:12px 18px calc(24px + env(safe-area-inset-bottom))!important;box-sizing:border-box;animation:cmUp .3s cubic-bezier(.2,.8,.2,1)!important;overscroll-behavior:contain}'
+'.cm-funds .md-x{top:14px!important;right:14px!important;width:36px!important;height:36px!important}'
+'.cm-funds .md h3{font-size:22px!important;padding-right:44px}'
+'.cm-funds .md-act{display:flex!important;flex-direction:column-reverse;gap:8px!important}'
+'.cm-funds .md-act>button{width:100%;height:50px;font-size:15px;border-radius:999px;justify-content:center}'
+'@keyframes cmUp{from{transform:translateY(100%)}to{transform:none}}'
+'.cm-funds .md:has(#tAmt){display:flex;flex-direction:column;padding:12px 20px calc(24px + env(safe-area-inset-bottom))!important}'
+'.cm-funds .md:has(#tAmt) h3{margin-bottom:6px}.cm-funds .md:has(#tAmt) .md-sub{font-size:14px;margin-bottom:22px}'
+'.cm-funds .md:has(#tAmt) .fl-lbl{font-size:11px;margin-bottom:8px}.cm-funds .md:has(#tAmt) .fl-lbl[style]{margin:22px 0 8px!important}'
+'.cm-funds .md:has(#tAmt) .amt-in i{font-size:20px;left:18px}'
+'.cm-funds .md:has(#tAmt) .amt-in input{height:58px;font-size:20px;padding:0 16px 0 38px;border-radius:14px}'
+'.cm-funds .md:has(#tAmt) .amt-in~*{order:2}'
+'.cm-funds .md:has(#tAmt) .md-act{order:1;flex-direction:row!important;gap:10px!important;margin:14px 0 0}'
+'.cm-funds .md:has(#tAmt) .md-act>button{width:auto;flex:none;padding:0 22px}.cm-funds .md:has(#tAmt) .md-act>.btn-black{flex:1}'
+'.cm-funds .md:has(#tAmt) .split{display:block;margin:24px 0 0;padding:2px 16px}'
+'.cm-funds .md:has(#tAmt) .split div{display:flex;justify-content:space-between;align-items:center;margin:0;padding:12px 0;font-size:14px;font-weight:600;color:var(--t-mute);border:0}'
+'.cm-funds .md:has(#tAmt) .split div span{flex:none}'
+'.cm-funds .md:has(#tAmt) .split div+div{border-top:1px solid var(--line)}'
+'.cm-funds .md:has(#tAmt) .split .tot b{font-size:16px}'
+'.cm-funds .md:has(#tAmt) .md-pm{padding:14px 16px}'
+'.cm-funds .md:has(#tAmt) .md-pm-id b{font-size:14px}.cm-funds .md:has(#tAmt) .md-pm-id span{font-size:12.5px}'
+'.cm-funds .md:has(#tAmt) .md-pm .btn-line{height:40px;padding:0 16px}'
+'.cm-funds .md:has(#tAmt) .md-terms{padding:14px 16px}.cm-funds .md:has(#tAmt) .md-terms p{font-size:13px}'
/* ---------- Activity log ---------- */
+'.cm-log .hd .btn-black{height:46px!important}'
+'.cm-log .bar{display:flex!important;flex-wrap:nowrap!important;flex-direction:column;align-items:stretch!important;gap:10px!important;margin:18px -14px 0!important;padding:10px 14px 10px;position:sticky;top:var(--cm-top,0px);z-index:20;background:#f7f7f5}'
+'.cm-log .bar.cm-stuck{box-shadow:0 8px 12px -10px rgba(31,33,32,.18)}'
+'.cm-log .cm-r1,.cm-log .cm-r2{display:flex;gap:8px;align-items:center;min-width:0}.cm-log .cm-r1>.srch{flex:1 1 0!important;width:auto!important;min-width:96px!important}'
+'.cm-log .cm-r1 .srch input{height:44px!important;padding-right:10px!important;text-overflow:ellipsis}'
+'.cm-log .cm-r1>.dd{position:relative;flex:0 1 auto!important;min-width:0;max-width:40%}.cm-log .cm-r1 .dd-btn{padding:0 10px!important;gap:4px!important}.cm-log .cm-r2>.dd{position:relative;flex:1 1 0!important;min-width:0}'
+'.cm-log .cm-r1 .dd-btn,.cm-log .cm-r2 .dd-btn{height:44px;width:100%;max-width:none!important;padding:0 12px!important;gap:6px!important;font-size:13.5px!important;box-sizing:border-box;justify-content:space-between}'
+'.cm-log .cm-r1 .dd-btn .av,.cm-log .cm-r2 .dd-btn .av{width:20px!important;height:20px!important;margin-left:-4px}'
+'.cm-log .cm-r2 .cm-per{height:44px}'
+'.cm-log .cm-r1 .dd-btn{padding:0 10px!important;gap:4px!important}'
+'.cm-log #fRng{display:none}'
+'.cm-per{position:relative;flex:none;display:inline-flex;align-items:center;gap:7px;height:48px;box-sizing:border-box;max-width:44vw;padding:0 14px;background:#fff;border:1px solid var(--line);border-radius:999px;font-size:14px;font-weight:600;color:var(--ink2);-webkit-tap-highlight-color:transparent}'
+'.cm-per .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}'
+'.cm-per svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.cm-per svg.ch{stroke:var(--t-mute)}'
+'.cm-per.on{border-color:var(--ink2);max-width:56vw;padding:0 12px;gap:6px}.cm-per.on svg:first-child{display:none}'
+'.cm-scrim{position:fixed;inset:0;z-index:390;background:rgba(31,33,32,.32);opacity:0;pointer-events:none;transition:opacity .2s}.cm-scrim.on{opacity:1;pointer-events:auto}'
+'.cm-log #fCal{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;z-index:400;flex-direction:column;border:0;border-radius:22px 22px 0 0;max-height:90vh;overflow-y:auto;overflow-x:hidden;padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -12px 40px rgba(31,33,32,.18)}'
+'.cm-log #fCal.on{animation:cmUp .26s cubic-bezier(.2,.8,.2,1)}@keyframes cmUp{from{transform:translateY(100%)}to{transform:none}}'
+'.cm-log #fCal::before{content:"";display:block;flex:none;width:38px;height:4px;border-radius:2px;background:#d9d8d3;margin:10px auto 0}'
+'.cm-log #fCal .cal-pre{flex-direction:row;gap:8px;overflow-x:auto;scrollbar-width:none;background:none;border:0;padding:14px 16px 6px;min-width:0}.cm-log #fCal .cal-pre::-webkit-scrollbar{display:none}'
+'.cm-log #fCal .cal-pre button{flex:none;height:38px;padding:0 15px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:13.5px;box-shadow:none}'
+'.cm-log #fCal .cal-pre button.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.cm-log #fCal .cal-main{padding:10px 16px 18px}'
+'.cm-log #fCal .cal-nav{left:12px;right:12px;top:10px}.cm-log #fCal .cal-ar{width:42px;height:42px}'
+'.cm-log #fCal .cal-ms{grid-template-columns:minmax(0,1fr);gap:0}'
+'.cm-log #fCal .cal-t{line-height:42px;font-size:18px;margin-bottom:6px}'
+'.cm-log #fCal .cal-w,.cm-log #fCal .cal-g{grid-template-columns:repeat(7,minmax(0,1fr))}'
+'.cm-log #fCal .cal-w span{font-size:11px}'
+'.cm-log #fCal .cal-g button{height:46px}.cm-log #fCal .cal-g button i{width:42px;height:42px;margin:2px auto;font-size:14.5px}'
+'.cm-log #fCal .cal-f{flex-wrap:wrap;gap:10px;margin-top:14px;padding-top:14px}'
+'.cm-log #fCal .cal-sel{width:100%;justify-content:center;font-size:14px}'
+'.cm-log #fCal .cal-f .sp{display:none}'
+'.cm-log #fCal .cal-f .btn-line,.cm-log #fCal .cal-f .btn-black{flex:1;height:48px;border-radius:999px;font-size:14.5px;justify-content:center;padding:0}'
+'.cm-log #fCal .cal-note{text-align:center;margin-top:12px}'
+'.cm-log .srch{flex:none!important;min-width:0!important;width:100%}'
+'.cm-log .srch input{height:48px;box-sizing:border-box;font-size:16px!important;background:#fff!important;border-color:var(--line)!important}'
+'.cm-log .srch input:focus{border-color:var(--blue)!important}'
+'.cm-fr{display:flex;gap:8px;width:calc(100% + 28px);max-width:calc(100% + 28px);min-width:0;box-sizing:border-box;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -14px;padding:2px 14px 4px;scroll-padding:0 14px}'
+'.cm-fr::-webkit-scrollbar{display:none}'
+'.cm-log .cm-fr>.dd{position:relative;flex:none!important;min-width:0}'
+'.cm-log .cm-fr .dd-btn{height:40px;max-width:220px!important;padding:0 14px!important;gap:8px!important;font-size:13.5px!important;box-sizing:border-box}'
+'.cm-log .cm-fr .dd-btn .av{width:20px!important;height:20px!important}'
+'.cm-log .dd .dd-menu{display:none!important}'
+'.cm-log .cm-fr>.seg{flex:none;display:inline-flex!important;border:1px solid var(--line);height:40px;box-sizing:border-box;align-items:center}'
+'.cm-log .cm-fr>.seg button{height:32px;padding:0 13px!important;font-size:13px!important;white-space:nowrap}'
+'.cm-log .cnt{margin:20px 0 4px!important;justify-content:flex-start!important}'
+'.cm-log .cnt>span+span{display:none}'
+'.cm-log .list{border:0!important;border-radius:0!important;background:none!important;overflow:visible!important}'
+'.cm-log .day{position:sticky;top:calc(var(--cm-top,0px) + var(--cm-bar,0px));z-index:3;background:#f7f7f5!important;border:0!important;padding:18px 2px 8px!important;font-size:11px!important}'
+'.cm-log .day:first-child{padding-top:6px!important}'
+'.cm-log .ev{display:grid!important;grid-template-columns:40px minmax(0,1fr) auto!important;gap:2px 12px!important;align-items:start!important;padding:14px 16px!important;background:#fff;border:1px solid var(--line)!important;border-top:0!important;-webkit-tap-highlight-color:transparent;transition:background .15s}'
+'.cm-log .day+.ev{border-top:1px solid var(--line)!important;border-radius:16px 16px 0 0}'
+'.cm-log .det+.ev{border-top:1px solid var(--line)!important}'
+'.cm-log .ev:has(+.det+.day),.cm-log .ev:has(+.det:last-child){border-radius:0 0 16px 16px}'
+'.cm-log .day+.ev:has(+.det+.day),.cm-log .day+.ev:has(+.det:last-child){border-radius:16px}'
+'.cm-log .ev.open{background:var(--field)!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important}'
+'.cm-log .ev:active{background:var(--field)}'
+'.cm-log .ev-who{display:contents!important}'
+'.cm-log .ev-who>.av{grid-column:1;grid-row:1/4;width:40px!important;height:40px!important;margin:0!important}'
+'.cm-log .ev-who>.av.sys{display:grid!important;place-items:center;padding:0!important}.cm-log .ev-who>.av.sys svg{width:16px;height:17px;display:block}'
+'.cm-log .ev-who>span:not(.av){grid-column:2;grid-row:1;min-width:0;display:flex;align-items:baseline;gap:6px}'
+'.cm-log .ev-who b{font-size:14.5px!important;flex:none;max-width:60%}'
+'.cm-log .ev-who em{font-size:12.5px!important;margin:0!important;min-width:0}'
+'.cm-log .ev>.ev-t{grid-column:3;grid-row:1;justify-self:end;font-size:12.5px!important;font-weight:600!important;color:var(--t-faint)!important}'
+'.cm-log .ev>.ev-a{grid-column:2/4;grid-row:2;font-size:14.5px!important;line-height:1.5!important;margin-top:3px}'
+'.cm-log .ev>.ev-c{grid-column:2/4;grid-row:3;justify-self:start;max-width:100%;box-sizing:border-box;margin-top:8px;font-size:12px!important;font-weight:600;color:var(--t-body)!important;background:var(--field);border-radius:999px;padding:5px 11px}'
+'.cm-log .ev.open>.ev-c{background:#fff}'
+'.cm-log .ev>.ev-x{display:none!important}'
+'.cm-log .det{padding:0 16px 16px!important;background:var(--field)!important;border:1px solid var(--line);border-top:0}'
+'.cm-log .det:not(.on){display:none!important}'
+'.cm-log .det.on:has(+.day),.cm-log .det.on:last-child{border-radius:0 0 16px 16px}'
+'.cm-log .kv{grid-template-columns:repeat(2,minmax(0,1fr))!important}'
+'.cm-log .kv div{border-left:1px solid var(--line)!important;border-top:1px solid var(--line)!important;padding:12px 14px!important}'
+'.cm-log .kv div:nth-child(2n+1){border-left:0!important}'
+'.cm-log .kv div:nth-child(-n+2){border-top:0!important}'
+'.cm-log .kv b{font-size:13.5px!important}'
+'.cm-log .pg{flex-direction:column;gap:12px!important;text-align:center;margin-top:18px!important}'
+'.cm-log .pg-b{display:flex!important;width:100%;gap:10px!important}'
+'.cm-log .pg-b>button{flex:1;height:48px;border-radius:999px;font-size:14.5px;justify-content:center}'
+'.cm-nsel{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;border:0;margin:0;padding:0;-webkit-appearance:none;appearance:none;cursor:pointer;z-index:3}'
/* ---------- Profile ---------- */
+'.cm-prof .pf-head{flex-direction:column!important;align-items:center!important;text-align:center;gap:14px!important;padding:8px 0 22px!important;border-bottom:0!important}'
+'.cm-prof .pf-av{width:96px!important;height:96px!important;border-radius:26px!important;box-shadow:0 6px 18px rgba(31,33,32,.08)}'
+'.cm-prof .pf-id{flex:none!important;width:100%}'
+'.cm-prof .pf-name{font-size:30px!important;margin-bottom:6px!important}'
+'.cm-prof .pf-role{font-size:14px!important;line-height:1.5;margin:0 auto 14px!important;max-width:32ch;text-wrap:balance}'
+'.cm-prof .pf-badges{justify-content:center;gap:6px!important}'
+'.cm-prof .pf-chip{font-size:12.5px!important;padding:6px 12px!important}'
+'.cm-prof .pf-edit{order:3;margin:2px 0 0!important;width:100%;height:48px;font-size:14.5px!important;border-radius:999px;-webkit-tap-highlight-color:transparent}'
+'.cm-prof .pf-edit:active{background:var(--field)}'
+'.cm-tabs{position:sticky;top:var(--cm-top,0px);z-index:60;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -14px;padding:10px 14px;scroll-padding:0 14px;background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}'
+'.cm-tabs::-webkit-scrollbar{display:none}'
+'.cm-tabs button{flex:none;height:36px;padding:0 15px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13.5px;font-weight:600;color:var(--t-body);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .2s,color .2s,border-color .2s}'
+'.cm-tabs button.on{background:var(--ink2);border-color:var(--ink2);color:#fff}'
+'.cm-prof .pf-body{display:flex!important;flex-direction:column;align-items:stretch!important;gap:0!important;padding-top:8px!important}'
+'.cm-prof .pf-body>div{display:contents}'
+'.cm-prof .pf-body .pf-sec,.cm-prof .pf-body .rail-sec{margin:0!important;padding:26px 0 0!important;border:0!important;min-width:0}'
+'.cm-prof .pf-body .cm-grp{margin-top:30px!important;padding-top:28px!important;border-top:1px solid var(--line)!important}'
+'.cm-prof .pf-body .cm-first{padding-top:20px!important}'
+'.cm-prof .pf-h,.cm-prof .rail-h{font-family:"P22Mackinac",serif!important;font-weight:500!important;font-size:21px!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--ink2)!important;margin:0 0 14px!important}'
+'.cm-prof .pf-lede{font-size:15px!important;line-height:1.6!important;color:var(--t-body)}'
+'.cm-prof .act{display:grid!important;grid-template-columns:auto 1100px!important;column-gap:8px!important;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding-bottom:2px}'
+'.cm-prof .act::-webkit-scrollbar{display:none}'

+'.cm-prof .act-months,.cm-prof .act-grid{width:1100px!important}'
+'.cm-prof .act-grid{gap:5px!important}'
+'.cm-prof .act-months{font-size:12.5px!important;margin-bottom:8px!important}'
+'.cm-prof .act-days{position:sticky;left:0;z-index:2;background:#fff;padding-right:8px;font-size:11.5px!important;gap:5px!important;box-shadow:6px 0 8px -6px rgba(31,33,32,.12)}'
+'.cm-prof .cm-legend{display:flex!important;align-items:center;justify-content:flex-end;gap:7px;font-size:12.5px;color:var(--t-mute);margin:14px 0 0}'
+'.cm-prof .cm-legend i{width:13px!important;height:13px!important}'
+'.cm-prof .rl{gap:10px!important}'
+'.cm-prof .rl-row{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;gap:10px 10px!important;padding:15px 16px!important;border-radius:16px!important;background:#fff;-webkit-tap-highlight-color:transparent}'
+'.cm-prof .rl-row:hover{transform:none!important;box-shadow:none!important}'
+'.cm-prof .rl-row:active{background:var(--field)}'
+'.cm-prof .rl-row>.rl-t{grid-column:1/-1;grid-row:1;font-size:15px!important;line-height:1.35}'
+'.cm-prof .rl-row>.rl-t em{font-size:13px!important;line-height:1.45;margin-top:4px!important}'
+'.cm-prof .rl-row>.rl-k{grid-column:1;grid-row:2;justify-self:start}'
+'.cm-prof .rl-row>.rl-n{grid-column:2;grid-row:2;font-size:13px!important}'
+'.cm-prof .rl-row>.rl-s{grid-column:3;grid-row:2;justify-self:end}'
+'.cm-prof .pf-pills{gap:8px!important}'
+'.cm-prof .pf-pill{font-size:13.5px!important;padding:8px 14px!important}'
+'.cm-prof .pf-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0!important;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#fff}'
+'.cm-prof .pf-fld{border:0!important;border-radius:0!important;padding:14px 15px!important;min-width:0}'
+'.cm-prof .pf-fld:nth-child(2n){border-left:1px solid var(--line)!important}'
+'.cm-prof .pf-fld:nth-child(n+3){border-top:1px solid var(--line)!important}'
+'.cm-prof .pf-fld .k{font-size:10.5px!important;margin-bottom:5px!important}'
+'.cm-prof .pf-fld .v{font-size:15px!important;line-height:1.35}'
+'.cm-prof .sc-card{padding:16px 18px!important;border-radius:16px!important}'
+'.cm-prof .sc-top{min-height:44px}'
+'.cm-prof .rt-top{flex-wrap:wrap}'
+'.cm-prof .rt-row{border-radius:16px!important;padding:15px 16px!important}'
+'.cm-prof .rt-hd{flex-wrap:wrap}'
+'.cm-prof .pgr{justify-content:center!important;gap:10px}'
+'.cm-prof .pgr button{width:44px;height:44px}'
+'.cm-prof .team{gap:0!important;border:1px solid var(--line);border-radius:16px;background:#fff;overflow:hidden}'
+'.cm-prof .team-m{padding:13px 15px;gap:12px!important}'
+'.cm-prof .team-m+.team-m{border-top:1px solid var(--line)}'
+'.cm-prof .team-m img{width:42px!important;height:42px!important}'
+'.cm-prof .team-m b{font-size:15px!important}'
+'.cm-prof .team-m em{font-size:13px!important}'
+'.cm-prof .bdg-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:20px 10px!important}'
+'.cm-prof .bdg{width:auto!important}'
+'.cm-prof .pf-links{display:flex!important;flex-direction:column;gap:8px!important}'
+'.cm-prof .pf-link{display:flex!important;align-items:center;gap:10px;min-height:50px;box-sizing:border-box;padding:0 16px!important;border:1px solid var(--line);border-radius:999px;background:#fff;text-decoration:none!important;overflow:hidden;color:var(--ink2)!important;font-size:14.5px;font-weight:600}'
+'.cm-prof .pf-link span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-decoration:none}'
+'.cm-prof .pf-link:active{background:var(--field)}'
/* ---------- Settings ---------- */
+'.cm-set .st-sec .st-btn,.cm-set .st-acts>button{height:48px}'
+'.cm-set .tm-dd{position:relative}'
+'.cm-set .tm-dd .tm-dd-menu{display:none!important}'
+'.cm-set .tm-dd-btn{height:40px}'
+'.cm-set .st-in{height:48px;font-size:16px!important}'
+'}.cm-sub{display:none}@media '+BP+'{.cm-funds .hd p.cm-sub{display:block!important}}';
var st=document.createElement('style');st.id='company-mobile-css';st.textContent=css;document.head.appendChild(st);
if(!mq.matches)return;

/* native OS picker over a custom dropdown host */
function nativeSel(host,optSel,label){
 if(host.querySelector(':scope>.cm-nsel'))return;var opts=host.querySelectorAll(optSel);if(!opts.length)return;
 var s=document.createElement('select');s.className='cm-nsel';s.setAttribute('aria-label',label||'Choose');var grp=null;
 [].forEach.call(host.querySelectorAll(optSel+',.dd-sec'),function(o){
  if(o.classList.contains('dd-sec')){grp=document.createElement('optgroup');grp.label=o.textContent.trim();s.appendChild(grp);return;}
  var op=document.createElement('option');op.value=o.getAttribute('data-v');var nm=o.querySelector(':scope>span');op.textContent=(nm?nm.textContent:o.textContent).trim();if(o.classList.contains('sel'))op.selected=true;(grp||s).appendChild(op);});
 s.addEventListener('change',function(){var o=host.querySelector(optSel+'[data-v="'+s.value.replace(/"/g,'\\"')+'"]');if(o)o.click();});
 host.appendChild(s);}
function swipeClose(sheet,closeFn){var sy=null,dy=0,t0=0;
 sheet.addEventListener('touchstart',function(e){if(sheet.scrollTop>0||e.target.closest('input,textarea,select')){sy=null;return;}sy=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
 sheet.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy<=0){sheet.style.transform='';return;}if(e.cancelable)e.preventDefault();sheet.style.transition='none';sheet.style.transform='translateY('+dy+'px)';},{passive:false});
 sheet.addEventListener('touchend',function(){if(sy==null)return;var v=dy/Math.max(1,Date.now()-t0);sy=null;sheet.style.transition='transform .25s cubic-bezier(.2,.8,.2,1)';if(dy>110||(dy>40&&v>.6))closeFn();else sheet.style.transform='';});}

if(pg==='funds'){
 var h1=document.querySelector('.hd h1');if(h1&&!document.querySelector('.cm-sub')){var sp=document.createElement('p');sp.className='cm-sub';sp.textContent='theColosseum holds every challenge reward in escrow from the moment you fund it';h1.after(sp);}
 var F=window.__funds,focus=document.querySelector('.bf-focus');
 if(F&&focus){
  var seg=document.createElement('div');seg.className='cm-seg';seg.setAttribute('role','tablist');
  var car=document.createElement('div');car.className='cm-car';car.setAttribute('aria-roledescription','carousel');
  var dots=document.createElement('div');dots.className='cm-dots';
  focus.parentNode.insertBefore(seg,focus);focus.parentNode.insertBefore(car,focus);focus.parentNode.insertBefore(dots,focus);
  var SH={'Awaiting release':'Awaiting'},esc=function(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var list=[],idx=0,userScroll=0,tmr=null,lastCar='',lastNav='';
  function mark(i){if(i===idx&&car.querySelector('.cur'))return;idx=i;[].forEach.call(seg.children,function(b,j){b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i);});[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i);});[].forEach.call(car.children,function(c,j){c.classList.toggle('cur',j===i);});}
  function step(){var c=car.children[0];return c?c.offsetWidth+12:1;}
  function toIdx(i,smooth){car.scrollTo({left:i*step(),behavior:smooth?'smooth':'auto'});}
  function build(){var S=F.stages();list=[];S.forEach(function(s,i){if(i>0)list.push([i,s]);});
   var html=list.map(function(p){var s=p[1];return '<div class="bf-big" role="group" aria-label="'+esc(s.t)+'"><div class="bf-big-top"><span class="'+s.pill+'">'+esc(s.t)+'</span>'+(s.pend?'<span class="bf-flag"><i></i>'+s.pend+' waiting on you</span>':'')+'</div><div class="bf-n"><b>'+s.n+'</b><span class="bf-sub">'+esc(s.sub)+'</span></div><p class="bf-note">'+s.note+'</p></div>';}).join('');
   if(html!==lastCar){var sl=car.scrollLeft;lastCar=html;car.innerHTML=html;car.scrollLeft=sl;}
   var navH=list.map(function(p,j){var s=p[1];return '<button type="button" role="tab" data-ci="'+j+'">'+esc(SH[s.t]||s.t)+(s.pend?'<i></i>':'')+'</button>';}).join('');
   var dotH=list.map(function(p,j){return '<button type="button" data-ci="'+j+'" aria-label="'+esc(p[1].t)+'"></button>';}).join('');
   if(navH+dotH!==lastNav){lastNav=navH+dotH;seg.innerHTML=navH;dots.innerHTML=dotH;}
   var ci=Math.max(0,list.findIndex(function(p){return p[0]===F.cur();}));if(ci!==idx||!car.querySelector('.cur'))mark(ci);if(Date.now()-userScroll>900&&Math.abs(car.scrollLeft-ci*step())>2)toIdx(ci,false);}
  function settle(){var i=Math.round(car.scrollLeft/step());i=Math.max(0,Math.min(list.length-1,i));mark(i);var n=list[i]&&list[i][0];if(n&&n!==F.cur()){(function tryGo(k){if(F.busy()&&k<20)return setTimeout(function(){tryGo(k+1);},60);F.go(n);})(0);}}
  car.addEventListener('scroll',function(){userScroll=Date.now();var i=Math.round(car.scrollLeft/step());if(i!==idx&&i>=0&&i<list.length)mark(i);clearTimeout(tmr);tmr=setTimeout(settle,140);},{passive:true});
  function pick(e){var b=e.target.closest('[data-ci]');if(!b)return;e.stopPropagation();var i=+b.getAttribute('data-ci');userScroll=Date.now();mark(i);toIdx(i,true);}
  seg.addEventListener('click',pick);dots.addEventListener('click',pick);
  document.addEventListener('fundsrender',build);build();
  addEventListener('resize',function(){toIdx(idx,false);});
 }
 var md=document.getElementById('mdBody');if(md){new MutationObserver(function(){if(!md.querySelector(':scope>.cm-sheet-grab')){var g=document.createElement('span');g.className='cm-sheet-grab';g.setAttribute('aria-hidden','true');md.insertBefore(g,md.firstChild);}md.style.transform='';}).observe(md,{childList:true});
  swipeClose(md,function(){var x=md.querySelector('.md-x');if(x)x.click();setTimeout(function(){md.style.transform='';},300);});}
}

if(pg==='log'){
 var LBL={ddMem:'Member',ddAct:'Action',ddCh:'Challenge or job'};
 function scanDD(){['ddMem','ddAct','ddCh'].forEach(function(id){var h=document.getElementById(id);if(h)nativeSel(h,'.dd-opt',LBL[id]);});}
 var bar=document.querySelector('.bar');
 if(bar){var r1=document.createElement('div');r1.className='cm-r1';var sr=bar.querySelector('.srch');if(sr){bar.insertBefore(r1,sr);r1.appendChild(sr);var si=sr.querySelector('input');if(si)si.placeholder='Search';}
  var per=document.getElementById('fPer'),cal=document.getElementById('fCal');
  if(per){var pb=document.createElement('label');pb.className='cm-per';pb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"></rect><path d="M3.5 10h17M8 3v4M16 3v4"></path></svg><span class="t"></span><svg class="ch" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg><select class="cm-nsel" aria-label="Time range"></select>';r1.appendChild(pb);
   var ps=pb.querySelector('select'),pt=pb.querySelector('.t');
   var syncPer=function(){var on=per.querySelector('button.on'),cu=on&&on.getAttribute('data-d')==='custom';pt.textContent=on?on.textContent.trim():'Time';pb.classList.toggle('on',!!cu);
    ps.innerHTML=(cu?'<option value="cur" selected>'+pt.textContent+'</option>':'')+[].map.call(per.querySelectorAll('button'),function(b){var v=b.getAttribute('data-d');return '<option value="'+v+'"'+(!cu&&b===on?' selected':'')+'>'+(v==='custom'?'Custom range\u2026':b.textContent.trim())+'</option>';}).join('');};
   ps.addEventListener('change',function(){var v=ps.value,b=per.querySelector('button[data-d="'+v+'"]');if(b){if(v==='custom'){var cb=document.getElementById('fCal');if(cb&&cb.classList.contains('on'))return;}b.click();}syncPer();});
   new MutationObserver(syncPer).observe(per,{childList:true});syncPer();}
  if(cal){document.body.appendChild(cal);var scr=document.createElement('div');scr.className='cm-scrim';document.body.appendChild(scr);
   new MutationObserver(function(){var o=cal.classList.contains('on');scr.classList.toggle('on',o);document.documentElement.style.overflow=o?'hidden':'';}).observe(cal,{attributes:true,attributeFilter:['class']});}
  ['ddMem','ddAct'].forEach(function(id){var n=document.getElementById(id);if(n)r1.appendChild(n);});
  var r2=document.createElement('div');r2.className='cm-r2';var dc=document.getElementById('ddCh');if(dc)r2.appendChild(dc);if(per)r2.appendChild(r1.querySelector('.cm-per'));bar.appendChild(r2);new MutationObserver(scanDD).observe(bar,{childList:true,subtree:true});}
 scanDD();
 function topH(){var t=document.querySelector('.app-top');if(!t)return 0;var p=getComputedStyle(t).position;return(p==='fixed'||p==='sticky')?Math.max(0,t.getBoundingClientRect().bottom):0;}
 function lay(){R.style.setProperty('--cm-top',topH()+'px');if(bar)R.style.setProperty('--cm-bar',bar.offsetHeight+'px');}addEventListener('resize',lay);lay();setTimeout(lay,300);
 if(bar){if(window.ResizeObserver)new ResizeObserver(lay).observe(bar);var stk=function(){bar.classList.toggle('cm-stuck',bar.getBoundingClientRect().top<=topH()+1&&scrollY>0);};addEventListener('scroll',stk,{passive:true});stk();}
 if(mq.addEventListener)mq.addEventListener('change',function(){location.reload();});
}

if(pg==='set'){
 var team=document.getElementById('team');
 function scanTm(){team.querySelectorAll('.tm-dd').forEach(function(h){var b=h.querySelector('.tm-dd-btn');nativeSel(h,'.tm-dd-opt',b?b.getAttribute('aria-label'):'Role');});}
 new MutationObserver(scanTm).observe(team,{childList:true,subtree:true});scanTm();
}

if(pg==='prof'){
 var head=document.querySelector('#viewProfile .pf-head'),body=document.querySelector('#viewProfile .pf-body');if(!head||!body||body.children.length<2)return;
 var L=body.children[0].querySelectorAll(':scope>.pf-sec'),Rr=body.children[1].querySelectorAll(':scope>.rail-sec');
 [[L[1],1],[L[2],2],[L[0],3],[L[3],4],[L[5],5],[L[4],6],[L[6],7],[L[7],8],[L[8],9],[Rr[1],10],[Rr[2],11],[Rr[0],12]].forEach(function(p){if(p[0])p[0].style.order=p[1];});
 var G=[['About',L[1]],['Activity',L[0]],['Roles',L[3]],['Hiring',L[5]],['Score',L[7]],['Ratings',L[8]],['Team',Rr[1]]].filter(function(g){return g[1];});
 G.forEach(function(g,i){g[1].classList.add(i?'cm-grp':'cm-first');});
 var tabs=document.createElement('div');tabs.className='cm-tabs';tabs.setAttribute('role','tablist');var lock=0,cur=0;
 function topH(){var t=document.querySelector('.app-top');if(!t)return 0;var p=getComputedStyle(t).position;return(p==='fixed'||p==='sticky')?Math.max(0,t.getBoundingClientRect().bottom):0;}
 function off(){return topH()+tabs.offsetHeight;}
 function mark(i){[].forEach.call(tabs.children,function(b,j){b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i);});var b=tabs.children[i];if(b)tabs.scrollTo({left:b.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2,behavior:'smooth'});}
 G.forEach(function(g,i){var b=document.createElement('button');b.type='button';b.textContent=g[0];b.setAttribute('role','tab');if(!i)b.classList.add('on');b.addEventListener('click',function(){lock=Date.now();cur=i;mark(i);var y=g[1].getBoundingClientRect().top+scrollY-off()-(i?8:0);scrollTo({top:Math.max(0,y),behavior:'smooth'});});tabs.appendChild(b);});
 head.after(tabs);
 function lay(){R.style.setProperty('--cm-top',topH()+'px');}
 addEventListener('scroll',function(){if(Date.now()-lock<700)return;var o=off()+24,i=0;G.forEach(function(g,j){if(g[1].getBoundingClientRect().top<=o)i=j;});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=G.length-1;if(i!==cur){cur=i;mark(i);}},{passive:true});
 addEventListener('resize',lay);lay();setTimeout(lay,300);
 if(mq.addEventListener)mq.addEventListener('change',function(){location.reload();});
 var act=document.querySelector('#viewProfile .act');if(act){var lg=act.querySelector('.act-legend');if(lg){lg.classList.add('cm-legend');act.after(lg);}setTimeout(function(){act.scrollLeft=act.scrollWidth;},120);}
}
})();

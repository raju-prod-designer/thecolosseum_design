(function(){
var load=document.getElementById('load'),cl=document.querySelector('.cl'),view=document.querySelector('.ch-view');if(!load||!cl||!view)return;
var nav=window.__chNav,root=document.documentElement,MQ=matchMedia('(max-width:760px)');
var M='@media (max-width:760px){',C='html[data-tw-chpage-layout="command"] ';
function pre(a){return a.map(function(r){var i=r.indexOf('{');return r.slice(0,i).split(',').map(function(s){return C+s.trim();}).join(',')+r.slice(i);}).join('');}
var css=M+pre([
'.load.detailed{padding-left:0!important;padding-right:0!important;padding-top:0!important;padding-bottom:0!important}',
'.load.detailed .ch-view{margin-top:0!important;padding:calc(78px + env(safe-area-inset-top)) 16px calc(170px + env(safe-area-inset-bottom))!important;scroll-padding-top:88px;overflow-x:clip!important}',
'.load.detailed .load-logo{background:transparent!important}',
'.load.detailed .load-logo::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:rgba(255,255,255,.5);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);pointer-events:none}',
'.ch-meta-chips .ch-reward .ch-split{left:var(--split-x,0px)!important;right:auto!important}',
'.chlp-sstage{display:none!important}',
'.chm-stat{display:flex;justify-content:center;margin:0 0 12px}',
'.chm-stat .ch-meta-chip{margin:0;pointer-events:none}',
'.ch-chips{width:100%;max-width:none;margin:0;justify-content:center}',
'.ch-chip.ch-center{text-align:center;max-width:none;font-size:26px;line-height:1.18;letter-spacing:-.01em;text-wrap:balance}',
'.chlc{display:flex;flex:none;width:100%;max-width:none;margin:20px 0 0;gap:28px;container-type:inline-size}',
'.ch-detail{flex:none;width:100%;max-width:none;margin:30px 0 0}',
'.chlc-dh{display:block;width:100%;box-sizing:border-box;margin:0 0 14px;padding-top:24px;border-top:1px solid var(--line);text-align:left;font-size:10.5px;letter-spacing:.13em;text-transform:uppercase;font-weight:700;color:#a9aaa6}',
'.ch-cand{display:none!important}',
'.ch-meta-chips{justify-content:flex-start}',
/* stats 2x2 */
'.chlc-stats{grid-template-columns:repeat(2,minmax(0,1fr));border-radius:16px}',
'.chlc-t{padding:14px 16px;gap:5px}',
'.chlc-t:nth-child(3){border-left:0}',
'.chlc-t:nth-child(n+3){border-top:1px solid var(--line)}',
'.chlc-t b{font-size:24px}',
/* top matches: edge-to-edge snap carousel */
'.chlc-lh{margin-bottom:10px}',
'.chlc-all{min-height:44px;display:inline-flex;align-items:center;margin:-12px 0}',
'.chlc-cands{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;margin:0 -16px;padding:2px 16px 6px;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}',
'.chlc-cands::-webkit-scrollbar{display:none}',
'.chlc-c,.chlc-c:nth-child(n+5){display:flex;flex:0 0 146px;scroll-snap-align:start;padding:14px;gap:12px;-webkit-tap-highlight-color:transparent;transition:transform .15s,border-color .2s}',
'.chlc-c:active{transform:scale(.97)}',
'.chlc-c img{width:38px;height:38px}',
/* new challenge (draft) */
'.chm-back{display:none}',
'.load.chm-draft .chm-back{display:grid}',
'.load.chm-draft .chm-view{display:none!important}',
'.load.chm-draft .ch-view>.ch-detail{display:flex!important}',
'.load.chm-draft .tw-nav{display:none!important}',
'.load.chm-draft .chlc-dh{display:none!important}',
'.load.chm-draft .ch-detail{margin-top:22px!important;flex:1 0 auto!important}',
'.load.chm-draft .ch-detail.ch-drafting .ch-card{display:none!important}',
'.load.chm-draft .ch-detail .ch-card{margin-bottom:16px}',
'.ch-ai-mic svg{width:22px!important;height:22px!important}',
'.ch-ai-row{position:relative!important}',
'.bf-th{gap:8px!important;flex-wrap:nowrap!important}',
'.bf-th-l{font-size:13.5px!important;white-space:nowrap}',
'.bf-th .bf-btn{margin-left:auto!important}',
'.bf-th-btn{height:44px!important;padding:0 12px!important;font-size:16px!important;border-radius:999px!important}',
'.bf-th-btn svg{width:14px!important;height:14px!important}',
'.bf-th .bf-btn{height:44px!important;padding:0 18px!important;font-size:15px!important;flex:none}',
'.bf-th-sel .bf-th-menu{display:none!important}',
'.nsel-th{display:block!important}',
'.ch-reward .ch-split-in{min-width:64px!important;padding:6px 12px!important;font-size:15px!important;border-radius:9px!important}',
'.ch-pub-wrap{position:static!important}',
'.ch-pub-pop{left:0!important;right:0!important;min-width:0!important}',
'.ch-att-pop{left:0!important;right:0!important;min-width:0!important;padding:8px!important;border-radius:20px!important}',
'.ch-att-opt{padding:13px 12px!important;gap:14px!important;font-size:15px!important;border-radius:12px!important}',
'.ch-att-opt .ic{width:36px!important;height:36px!important;border-radius:10px!important}',
'.ch-att-opt svg{width:18px!important;height:18px!important}',
'.load.chm-draft .ch-view{padding-bottom:calc(24px + env(safe-area-inset-bottom))!important}',
'.load.chm-draft .ch-detail .ch-ai{position:sticky!important;left:auto!important;transform:none!important;bottom:calc(12px + max(env(safe-area-inset-bottom),var(--chm-kb,0px)))!important;transition:bottom .2s ease-out;width:calc(100% - 32px)!important;align-self:center!important;z-index:6;margin-top:auto!important}',
'.ch-meta-chips>.ch-statuschip{display:none!important}',
'.chm-stat{min-height:36px;align-items:center}',
'.chlc-ready{background:none;border:0;box-shadow:none;padding:6px 0 0;gap:16px}',
'.chlc-rh{display:none!important}',
'.chlc-rh b{font-size:10.5px;letter-spacing:.13em;text-transform:uppercase;font-weight:700;color:#a9aaa6}',
'.chlc-rh span,.chlc-meter{display:none!important}',
'.chlc-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;position:relative}',
'.chlc-steps::before{content:"";position:absolute;left:10%;right:10%;top:10px;height:2px;border-radius:2px;background:#e6e4df}',
'.chlc-step{flex-direction:column;align-items:center;gap:8px;border:0;border-radius:0;padding:0;font-size:11.5px;position:relative;z-index:1;text-align:center;min-width:0}',
'.chlc-step svg{display:none}',
'.chlc-step::before{content:"";width:22px;height:22px;border-radius:50%;box-sizing:border-box;background:#fff;border:2px solid #d0cec8}',
'.chlc-step.y::before{background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%273.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpolyline points=%275 12.5 10 17 19 7%27/%3E%3C/svg%3E") center/13px 13px no-repeat;border-color:var(--blue)}',
/* pipeline: same stage carousel as the candidate side */
'.chlh{gap:16px}',
'.chlh-host .bf{padding:14px 0 8px!important}',
'.chlh-host .am-stages{display:none!important}',
'.chlh-host .bf-track{display:none!important}',
'.chlh-host .am-dots{display:flex;justify-content:center;gap:6px;margin:-12px 0 6px;position:relative}',
'.chlh-host .am-dots i{width:6px;height:6px;border-radius:999px;background:var(--line);transition:width .25s,background .25s}',
'.chlh-host .am-dots i.on{width:18px;background:var(--ink2)}',
'.chlh-host .am-car{position:relative;display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;margin:0 -16px;padding:4px 40px 30px;scroll-padding:0 40px}',
'.chlh-host .am-car::-webkit-scrollbar{display:none}',
'.chlh-host .am-it{flex:0 0 100%;min-width:0;box-sizing:border-box;display:flex;scroll-snap-align:center;scroll-snap-stop:always}',
'.chlh-host .am-it>.bf-big-col{flex:1;display:flex;flex-direction:column}',
'.chlh-host .am-it>.bf-big,.chlh-host .am-it>.bf-big-col>.bf-big{flex:1;width:auto!important;max-width:none!important;opacity:.45;transform:scale(.95);transition:opacity .3s,transform .35s cubic-bezier(.2,.8,.2,1),border-color .3s;border-color:var(--line)!important;box-shadow:none!important;display:flex;flex-direction:column;box-sizing:border-box}',
'.chlh-host .am-it .bf-big .bf-big-f{margin-top:auto}',
'.chlh-host .am-it.is-cur>.bf-big,.chlh-host .am-it.is-cur>.bf-big-col>.bf-big{opacity:1;transform:none;border-color:var(--ink2)!important;box-shadow:0 12px 30px -18px rgba(50,52,50,.4)!important}',
'.chlh-host .am-pv{cursor:pointer}',
'.chlh-host .am-pv-note{color:var(--t-faint)!important}',
'.chlh-host .bf:has(.am-car) .bf-focus{display:none!important}',
'.chlh-host .bf-stack{padding:0!important;margin:0!important}',
'.chlh-host .bf-big{padding:18px!important;border-radius:20px!important;touch-action:pan-x pan-y}',
'.chlh-host .bf-big-top{flex-wrap:wrap;gap:8px}',
'.chlh-host .bf-n b{font-size:40px!important}',
'.chlh-host .bf-note{font-size:14px!important;margin:10px 0 14px!important}',
'.chlh-host .bf-big-f .bf-btn{flex:1;height:46px;font-size:14px}',
'.chlh-host .bf-exp{margin-top:6px!important;padding-top:14px!important}',
'.chlh-host .bf-stat{display:none!important}',
'.chlh-host .bf-list{border:0!important;border-radius:0!important;overflow:visible!important;display:flex;flex-direction:column;gap:10px}',
'.chlh-host .bf-row.head{display:none!important}',
'.chlh-host .bf-row:not(.head){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:12px 12px!important;padding:16px!important;border:1px solid var(--line)!important;border-radius:18px;background:#fff;box-shadow:var(--shadow-card);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s}',
'.chlh-host .bf-row:not(.head):active{transform:scale(.99)}',
'.chlh-host .bf-row:has(+.bf-slot.on){border-radius:18px 18px 0 0;border-bottom-color:transparent!important;box-shadow:none}',
'.chlh-host .bf-row>.bf-rk{display:none!important}',
'.chlh-host .bf-row>.bf-who{grid-column:1/-1!important;align-items:flex-start;gap:12px;min-width:0}',
'.chlh-host .bf-who img{width:42px!important;height:42px!important;border-radius:11px!important}',
'.chlh-host .bf-who b{font-size:15px!important;line-height:1.3}',
'.chlh-host .bf-who em{font-size:12.5px!important;line-height:1.45;display:block;margin-top:4px;white-space:normal!important}',
'.chlh-host .bf-row>.bf-sc{grid-column:1/-1!important;margin:0!important}',
'.chlh-host .bf-row>.bf-verd{grid-column:1!important;align-self:center;margin:0!important;font-size:13px!important}',
'.chlh-host .bf-row>.bf-btn{grid-column:2!important;align-self:center;height:38px;padding:0 16px!important;font-size:13px!important}',
'.chlh-host .bf-slot.on{margin-top:-10px;padding:0 12px 14px!important;border:1px solid var(--line);border-top:0;border-radius:0 0 18px 18px;box-shadow:var(--shadow-card)}',
'.chlh-host .bf-slot .sd{padding:14px!important}',
'.chlh-host .sd-lead{font-size:14px!important}',
'.chlh-host .sd-grid{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}',
'.chlh-host .sd-soft-grid,.chlh-host .sd-iv{grid-template-columns:minmax(0,1fr)!important}',
'.chlh-host .sd-actions{display:grid!important;grid-template-columns:minmax(0,1fr);gap:8px!important}',
'.chlh-host .sd-actions .sd-btn{width:100%;height:44px;font-size:14px;display:flex;align-items:center;justify-content:center;margin:0!important;box-sizing:border-box}',
'.chlh-host .sd-cal{margin:0!important;justify-content:center}',
'.chlh-host .bf-more{border:0!important;background:none!important;flex-direction:column;gap:10px!important;padding:6px 0 0!important;text-align:center}',
'.chlh-host .bf-more .bf-btn{width:100%;height:44px}',
/* challenges list → bottom sheet */
'.load.detailed .cl{display:flex!important;position:fixed!important;left:0!important;right:0!important;top:auto!important;bottom:0!important;width:auto!important;height:88dvh;z-index:1700;transform:translate3d(0,105%,0);visibility:hidden;transition:transform .34s cubic-bezier(.2,.8,.2,1),visibility 0s .34s;will-change:transform}',
'.load.detailed .cl.chm-on{transform:none;visibility:visible;transition:transform .34s cubic-bezier(.2,.8,.2,1),visibility 0s}',
'.cl .cl-panel{border-radius:24px 24px 0 0;box-shadow:0 -18px 50px rgba(17,18,17,.22);animation:none}',
'.cl .cl-panel::before{content:"";display:block;flex:none;width:38px;height:4px;border-radius:9px;background:#d4d3cf;margin:8px auto 0}',
'.cl .cl-head{padding-top:12px;touch-action:none}',
'.cl .cl-top h2{font-size:22px}',
'.cl .cl-new,.cl .cl-st2 button{min-height:40px}',
'.cl .cl-f button{min-height:36px}',
'.cl .cl-body{padding-bottom:calc(24px + env(safe-area-inset-bottom))}',
'.cl .cl-card{-webkit-tap-highlight-color:transparent;transition:transform .15s,border-color .2s}',
'.cl .cl-card:active{transform:scale(.985)}',
'.chm-scrim{display:block}',
'.ch-view>.ch-detail{display:none!important}',
'.chm-view{display:inline-flex}',
'.chm-ds{display:flex}',
'.chm-dock{display:flex}'
])
+'.chm-scrim{position:fixed;inset:0;z-index:1690;background:rgba(17,18,17,.32);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:0;pointer-events:none;transition:opacity .3s}'
+'.chm-scrim.on{opacity:1;pointer-events:auto}'
+'.chm-dock{position:fixed;left:50%;bottom:calc(80px + env(safe-area-inset-bottom));z-index:860;align-items:center;gap:10px;transform:translateX(-50%);transition:opacity .2s}'
+'.chm-fab{display:inline-flex;align-items:center;gap:7px;height:42px;padding:0 16px 0 14px;border:1px solid var(--line);border-radius:999px;background:#fff;box-shadow:0 8px 24px rgba(31,33,32,.14);font:inherit;font-size:15px;font-weight:700;color:var(--ink2);cursor:pointer;transition:transform .15s;-webkit-tap-highlight-color:transparent}'
+'.chm-new{display:grid;place-items:center;width:42px;height:42px;flex:none;padding:0;border:0;border-radius:50%;background:var(--ink2);color:#fff;box-shadow:0 8px 24px rgba(31,33,32,.22);cursor:pointer;transition:transform .15s;-webkit-tap-highlight-color:transparent}'
+'.chm-new svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}'
+'.chm-fab:active,.chm-new:active{transform:scale(.96)}'
+'.chm-fab svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}'

+'html:has(.cl.chm-on) .chm-dock,html:has(.chm-ds.on) .chm-dock,html:has(.pool) .chm-dock,html:has(.cprof.on) .chm-dock,html:has(.hb-menu.hb-open) .chm-dock,html:has(.app-notif.open) .chm-dock,html:has(.app-chat.open) .chm-dock,html:has(.cc-back) .chm-dock,html:has(.fitm.on) .chm-dock,html:not(:has(.load.detailed)) .chm-dock{opacity:0;pointer-events:none}'
+'.chm-view{flex:none;box-sizing:border-box;align-self:center;align-items:center;gap:8px;height:40px;margin:16px 0 0;padding:0 18px 0 15px;border:1px solid var(--line);border-radius:999px;background:#fff;box-shadow:0 1px 2px rgba(31,33,32,.05);font:inherit;font-size:14px;font-weight:700;color:var(--ink2);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s,background .15s}'
+'.chm-view:active{transform:scale(.97);background:var(--field)}'
+'.chm-view svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
+'.chm-ds{position:fixed;left:0;right:0;bottom:0;height:90dvh;z-index:1700;flex-direction:column;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -18px 50px rgba(17,18,17,.22);transform:translate3d(0,105%,0);visibility:hidden;transition:transform .34s cubic-bezier(.2,.8,.2,1),visibility 0s .34s;will-change:transform;text-align:left}'
+'.chm-ds.on{transform:none;visibility:visible;transition:transform .34s cubic-bezier(.2,.8,.2,1),visibility 0s}'
+'.chm-ds-h{flex:none;position:relative;display:flex;align-items:center;justify-content:center;padding:22px 56px 14px;border-bottom:1px solid var(--line);touch-action:none}'
+'.chm-ds-h::before{content:"";position:absolute;top:8px;left:50%;width:38px;height:4px;margin-left:-19px;border-radius:9px;background:#d4d3cf}'
+'.chm-ds-h h3{margin:0;font-family:"P22Mackinac",serif;font-weight:500;font-size:20px;letter-spacing:-.01em;color:var(--ink2)}'
+'.chm-ds-x{position:absolute;right:12px;top:50%;margin-top:-18px;width:36px;height:36px;border:0;border-radius:50%;background:var(--field);cursor:pointer;-webkit-tap-highlight-color:transparent}'
+'.chm-ds-x::before,.chm-ds-x::after{content:"";position:absolute;left:50%;top:50%;width:14px;height:2px;border-radius:2px;background:var(--ink2);transform:translate(-50%,-50%) rotate(45deg)}.chm-ds-x::after{transform:translate(-50%,-50%) rotate(-45deg)}'
+'.chm-ds-b{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:16px 16px calc(24px + env(safe-area-inset-bottom))}'
+'.chm-ds .ch-detail{display:flex!important;margin:0!important;width:100%;max-width:none}'
+'.chm-ds .chlc-dh{display:none!important}'
+'.chm-ds .ch-ai{bottom:12px}'
+'.chm-back{place-items:center;align-self:flex-start;flex:none;box-sizing:border-box;width:36px;height:36px;margin:0 0 -36px;padding:0;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--ink2);cursor:pointer;position:relative;z-index:2;-webkit-tap-highlight-color:transparent}'
+'.chm-back svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
+'.chm-dock.chm-off{display:none!important}'
+'}'
+'.chm-scrim,.chm-dock,.chm-view,.chm-ds,.chm-stat,.chm-back,.nsel-th{display:none}'
+'.nsel-th{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;border:0;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;z-index:2}';
var st=document.createElement('style');st.id='ch-mobile-css';st.textContent=css+'@media (max-width:760px){'
+'.sub-back{z-index:2200!important;align-items:flex-end!important;padding:0!important}'
+'.sub,.sub.cfm{width:100%!important;max-height:90dvh!important;border-radius:24px 24px 0 0!important;border:0!important;padding:14px 18px calc(24px + env(safe-area-inset-bottom))!important;box-sizing:border-box;transform:translateY(100%)!important;transition:transform .32s cubic-bezier(.2,.8,.2,1)!important;overscroll-behavior:contain}'
+'.sub-back.on .sub{transform:none!important}'
+'.sub::before{content:"";display:block;width:38px;height:4px;border-radius:9px;background:#d9d9d5;margin:0 auto 14px}'
+'.sub-x{top:14px!important;right:14px!important;width:36px!important;height:36px!important;background:var(--field)!important}'
+'.sub .sub-hd{gap:12px;padding-right:48px;margin:4px 0 0}.sub .sub-hd img{width:44px;height:44px}.sub .sub-hd b{font-size:15.5px}.sub .sub-hd em{font-size:12.5px}'+'.sub .sub-t{font-size:24px!important;line-height:1.2;margin:18px 0 12px!important;text-wrap:balance}'+'.sub .sub-meta{display:flex;flex-wrap:wrap;gap:6px!important;margin:0 0 18px!important}.sub .sub-meta span{font-size:12px;font-weight:600;color:var(--t-body);background:var(--field);border-radius:999px;padding:6px 11px;line-height:1}'+'.sub .sub-kv{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0!important;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#fff}'+'.sub .sub-kv div{padding:13px 14px}.sub .sub-kv div:nth-child(2n){border-left:1px solid var(--line)}.sub .sub-kv div:nth-child(n+3){border-top:1px solid var(--line)}'+'.sub .sub-kv b{font-family:"P22Mackinac",serif;font-weight:500;font-size:24px!important;letter-spacing:-.01em;margin-bottom:4px}.sub .sub-kv em{font-size:12px}'+'.sub .sub-sec{padding-top:20px!important;margin-top:20px!important}.sub .sub-sec h5{font-size:10.5px;margin-bottom:10px!important}'+'.sub .sub-sec p{font-size:14.5px!important;line-height:1.6!important;margin-bottom:12px!important}'+'.sub .sub-files{border-radius:14px!important}.sub .sub-file{grid-template-columns:minmax(0,1fr) auto!important;gap:2px 12px!important;padding:12px 14px!important}'+'.sub .sub-file code{font-size:13px!important;grid-column:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sub .sub-file span{font-size:12px!important}.sub .sub-file span:last-child{grid-column:1;grid-row:2}.sub .sub-file span:nth-of-type(1){grid-column:2;grid-row:1/3;align-self:center}'+'.sub .sub-pre{font-size:12px!important;overflow-x:auto;white-space:pre;-webkit-overflow-scrolling:touch;border-radius:12px!important;margin:0 -2px}'+'.sub .sub-tests{font-size:12.5px!important;gap:8px!important}.sub .sub-tests div{align-items:flex-start;line-height:1.45}'+'.sub .tr-l p{font-size:14.5px!important;line-height:1.55}'+'.cfm-act{display:grid!important;grid-template-columns:minmax(0,1fr);gap:8px}.cfm-act .sd-btn{height:46px;width:100%;font-size:14px}'
+'html:has(.sub-back.on){overflow:hidden}'
+'html:has(.sub-back) .chm-dock,html:has(.sub-back.on) .tw-nav{opacity:0!important;pointer-events:none!important}'
+'}';document.head.appendChild(st);
/* swipe down to dismiss the submission sheet */
(function(){var sy=null,dy=0,t0=0,sh=null;document.addEventListener('touchstart',function(e){if(!MQ.matches)return;var s=e.target.closest&&e.target.closest('.sub-back.on .sub');if(!s){sy=null;return;}if(s.scrollTop>0&&!e.target.closest('.sub-x')){sy=null;return;}sh=s;sy=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
document.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy<=0){sh.style.removeProperty('transform');return;}if(e.cancelable)e.preventDefault();sh.style.setProperty('transition','none','important');sh.style.setProperty('transform','translateY('+dy+'px)','important');},{passive:false});
document.addEventListener('touchend',function(){if(sy==null)return;var v=dy/Math.max(1,Date.now()-t0),s=sh;sy=null;s.style.removeProperty('transition');if(dy>110||(dy>40&&v>.6)){var x=s.querySelector('.sub-x');if(x)x.click();else s.style.removeProperty('transform');}else s.style.removeProperty('transform');});})();

function on(){return MQ.matches&&root.getAttribute('data-tw-chpage-layout')==='command';}
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/></svg>';
var fab=document.createElement('button');fab.type='button';fab.className='chm-fab';fab.setAttribute('aria-label','Open challenges list');fab.innerHTML=ICON+'<span>View all</span>';var dock=document.createElement('div');dock.className='chm-dock';var nb=document.createElement('button');nb.type='button';nb.className='chm-new';nb.setAttribute('aria-label','New challenge');nb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';dock.appendChild(fab);dock.appendChild(nb);document.body.appendChild(dock);
nb.addEventListener('click',function(){var c=cl.querySelector('.cl-new');if(c)c.click();setTimeout(function(){view.scrollTo({top:0,behavior:'smooth'});},30);});
var scrim=document.createElement('div');scrim.className='chm-scrim';load.insertBefore(scrim,cl);
function count(){}
var body=cl.querySelector('.cl-body');
/* challenge details: pill under the title opens them in a bottom sheet */
var chips=view.querySelector(':scope>.ch-chips'),detail=view.querySelector(':scope>.ch-detail');
var vbtn=document.createElement('button');vbtn.type='button';vbtn.className='chm-view';vbtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>View challenge';
if(chips)view.insertBefore(vbtn,chips.nextSibling);
/* status pill above the title (mirrors the one in challenge details) */
var stat=document.createElement('div');stat.className='chm-stat';stat.setAttribute('aria-hidden','true');if(chips)view.insertBefore(stat,chips);
function syncStat(){var s=detail&&detail.querySelector('.ch-statuschip');if(!s){stat.innerHTML='';return;}var html=s.outerHTML;if(stat.__h!==html){stat.__h=html;stat.innerHTML=html;}}
if(detail)new MutationObserver(syncStat).observe(detail,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
document.addEventListener('chcenter',function(){setTimeout(syncStat,0);});syncStat();
/* new challenge (draft): back arrow, no bottom menus, details inline */
var bk=document.createElement('button');bk.type='button';bk.className='chm-back';bk.setAttribute('aria-label','Back to challenges');bk.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';view.insertBefore(bk,stat);
var lastPub=null;
function syncDraft(){var it=nav&&nav.info()[nav.cur()],d=!!(it&&!it.published);load.classList.toggle('chm-draft',d);var dk=document.querySelector('.chm-dock');if(dk)dk.classList.toggle('chm-off',d);if(it&&it.published)lastPub=nav.cur();}
bk.addEventListener('click',function(){var info=nav.info(),i=lastPub;if(i==null||!info[i]||!info[i].published){i=-1;info.forEach(function(x,j){if(i<0&&x.published)i=j;});}if(i>=0)nav.go(i);setTimeout(function(){view.scrollTo({top:0});},30);});
document.addEventListener('chcenter',function(){setTimeout(syncDraft,0);});
if(detail)new MutationObserver(function(){syncDraft();}).observe(detail,{attributes:true,attributeFilter:['class']});
var ds=document.createElement('div');ds.className='chm-ds';ds.setAttribute('role','dialog');ds.setAttribute('aria-label','Challenge details');ds.innerHTML='<div class="chm-ds-h"><h3>Challenge details</h3><button type="button" class="chm-ds-x" aria-label="Close"></button></div><div class="chm-ds-b"></div>';load.appendChild(ds);
var dsb=ds.querySelector('.chm-ds-b'),dHome=null,dT=0;
function openDet(){if(!on()||!detail)return;clearTimeout(dT);if(detail.parentNode!==dsb){dHome=detail.nextSibling;dsb.appendChild(detail);}dsb.scrollTop=0;ds.classList.add('on');scrim.classList.add('on');ds.setAttribute('aria-modal','true');}
function restoreDet(){if(detail&&detail.parentNode===dsb){if(dHome&&dHome.parentNode===view)view.insertBefore(detail,dHome);else view.appendChild(detail);}}
function closeDet(now){if(!ds.classList.contains('on')&&detail&&detail.parentNode!==dsb)return;ds.classList.remove('on');ds.style.transform='';ds.style.transition='';ds.removeAttribute('aria-modal');if(!cl.classList.contains('chm-on'))scrim.classList.remove('on');clearTimeout(dT);if(now===true)restoreDet();else dT=setTimeout(restoreDet,360);}
vbtn.addEventListener('click',openDet);ds.querySelector('.chm-ds-x').addEventListener('click',function(){closeDet();});
(function(){var sy=null,dy=0,t0=0;ds.addEventListener('touchstart',function(e){if(!ds.classList.contains('on'))return;var inHead=!!e.target.closest('.chm-ds-h');if(!inHead&&dsb.scrollTop>0){sy=null;return;}if(!inHead&&e.target.closest('input,textarea,[contenteditable]')){sy=null;return;}sy=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
ds.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy<=0){ds.style.transform='';return;}if(e.cancelable)e.preventDefault();ds.style.transition='none';ds.style.transform='translate3d(0,'+dy+'px,0)';},{passive:false});
ds.addEventListener('touchend',function(){if(sy==null)return;var v=dy/Math.max(1,Date.now()-t0);sy=null;ds.style.transition='';if(dy>110||(dy>40&&v>.6))closeDet();else ds.style.transform='';});})();
function open(){if(!on())return;count();cl.classList.add('chm-on');scrim.classList.add('on');cl.setAttribute('role','dialog');cl.setAttribute('aria-modal','true');
  requestAnimationFrame(function(){var c=cl.querySelector('.cl-card.on');if(c&&body){var hd=cl.querySelector('.cl-head');body.scrollTop=Math.max(0,c.offsetTop-(hd?hd.offsetHeight:0)-16);}});}
function close(){cl.classList.remove('chm-on');scrim.classList.remove('on');cl.style.transform='';cl.style.transition='';cl.removeAttribute('aria-modal');}
fab.addEventListener('click',open);
scrim.addEventListener('click',function(){close();closeDet();});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(cl.classList.contains('chm-on'))close();if(ds.classList.contains('on'))closeDet();});
cl.addEventListener('click',function(e){if(!on())return;
  if(e.target.closest('.cl-card')){close();setTimeout(function(){view.scrollTo({top:0,behavior:'smooth'});},30);return;}
  if(e.target.closest('.cl-new'))close();});
/* swipe the sheet down to dismiss */
var sy=null,dy=0,t0=0;
cl.addEventListener('touchstart',function(e){if(!cl.classList.contains('chm-on'))return;var inHead=e.target.closest('.cl-head')||!e.target.closest('.cl-body');if(!inHead&&body&&body.scrollTop>0){sy=null;return;}sy=e.touches[0].clientY;dy=0;t0=Date.now();},{passive:true});
cl.addEventListener('touchmove',function(e){if(sy==null)return;dy=e.touches[0].clientY-sy;if(dy<=0){cl.style.transform='';return;}if(e.cancelable)e.preventDefault();cl.style.transition='none';cl.style.transform='translate3d(0,'+dy+'px,0)';},{passive:false});
cl.addEventListener('touchend',function(){if(sy==null)return;var v=dy/Math.max(1,Date.now()-t0);sy=null;cl.style.transition='';if(dy>110||(dy>40&&v>.6))close();else cl.style.transform='';});
/* pipeline stage carousel (candidate-side pattern); persistent across re-renders, neighbours preloaded */
(function(){var host=document.querySelector('.chlh-host');if(!host)return;
var car=null,dots=null,cur=-1,tm=0,ready=false,touching=false,cache={},realExp=null,shown=-1,bfEl=null,busy=false,keys='';
function center(el){if(!car||!el)return;car.style.scrollSnapType='none';car.scrollLeft=el.offsetLeft-(car.clientWidth-el.offsetWidth)/2;void car.offsetWidth;car.style.scrollSnapType='';}
function centerSmooth(el){if(!car||!el)return;car.scrollTo({left:el.offsetLeft-(car.clientWidth-el.offsetWidth)/2,behavior:'smooth'});}
function nearest(){var k=car.children,best=0,bd=1e9,mid=car.scrollLeft+car.clientWidth/2;for(var i=0;i<k.length;i++){var c=k[i].offsetLeft+k[i].offsetWidth/2,d=Math.abs(c-mid);if(d<bd){bd=d;best=i;}}return best;}
function mark(i){[].forEach.call(car.children,function(c,j){c.classList.toggle('is-cur',j===i);});if(dots)[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i);});showExp(i);}
function strip(n){n.removeAttribute('id');n.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id');});return n;}
function finishAnims(){host.querySelectorAll('.bf-row,.bf-slide').forEach(function(r){r.getAnimations&&r.getAnimations().forEach(function(an){try{an.finish();}catch(e){}});});}
function go(k){var m=host.querySelector('.bf-slide>.bf-mini[data-s="'+k+'"]');if(m){m.click();return true;}return false;}
function curKey(){var s=host.querySelector('.bf-slide'),b=s&&s.querySelector(':scope>.bf-big-col,:scope>.bf-big');return b?b.getAttribute('data-k'):null;}
function snap(){var k=curKey(),s=host.querySelector('.bf-slide'),b=s&&s.querySelector(':scope>.bf-big-col,:scope>.bf-big'),e=host.querySelector('.bf>.bf-exp');if(k==null||!b)return;cache[k]={big:strip(b.cloneNode(true)),exp:e?strip(e.cloneNode(true)):null};}
function preload(){var k0=curKey();if(k0==null)return;snap();var ks=[].map.call(host.querySelectorAll('.bf-slide>.bf-mini[data-s]'),function(m){return m.getAttribute('data-s');}).filter(function(k){return !cache[k];});
 ks.forEach(function(k){if(go(k)){snap();go(k0);}});finishAnims();}
function showExp(i){if(!car||!bfEl||i===shown)return;var it=car.children[i];if(!it)return;shown=i;var now=bfEl.querySelector(':scope>.bf-exp'),c=cache[it.dataset.s],nx=i===cur?realExp:(c&&c.exp?c.exp.cloneNode(true):null);if(nx&&now&&nx!==now)now.replaceWith(nx);}
function settle(){if(!car||!ready||touching)return;var i=nearest();if(i!==cur){var k=car.children[i].dataset.s;cur=i;go(k);finishAnims();}}
function content(c){var k=c.getAttribute('data-k'),s=c.getAttribute('data-s')||k;if(c.classList.contains('bf-big')||c.classList.contains('bf-big-col'))return c;
 if(cache[s]){var pv=cache[s].big.cloneNode(true);pv.classList.add('am-pv');return pv;}
 var p=document.createElement('div');p.className='bf-big am-pv';var pill=c.querySelector('.bf-pill'),sub=c.querySelector('.bf-sub');p.innerHTML='<div class="bf-big-top"></div><div class="bf-n"><b></b><span class="bf-sub"></span></div><p class="bf-note am-pv-note">Swipe or tap to open this stage.</p>';if(pill)p.firstChild.appendChild(pill.cloneNode(true));p.querySelector('.bf-n b').textContent=(c.querySelector('.bf-mini-n')||{}).textContent||'0';p.querySelector('.bf-sub').textContent=sub?sub.textContent:'';return p;}
function bind(me){me.addEventListener('touchstart',function(){touching=true;clearTimeout(tm);},{passive:true});
 ['touchend','touchcancel'].forEach(function(ev){me.addEventListener(ev,function(){touching=false;clearTimeout(tm);tm=setTimeout(settle,180);},{passive:true});});
 me.addEventListener('scroll',function(){if(!ready||car!==me)return;mark(nearest());clearTimeout(tm);tm=setTimeout(settle,160);},{passive:true});
 if('onscrollend' in me)me.addEventListener('scrollend',function(){if(car!==me||touching)return;clearTimeout(tm);settle();});}
function sync(){if(!on())return;var bf=host.querySelector('.bf'),slide=host.querySelector('.bf-slide');if(!bf||!slide||(car&&bf.contains(car)))return;busy=true;
 preload();vo.takeRecords();bf=host.querySelector('.bf');slide=host.querySelector('.bf-slide');if(!bf||!slide){busy=false;return;}
 var ex=bf.querySelector(':scope>.am-car');if(ex&&ex!==car){car=ex;var nd=ex.nextElementSibling;dots=nd&&nd.classList.contains('am-dots')?nd:null;bfEl=bf;bf.querySelectorAll(':scope>.am-car,:scope>.am-dots').forEach(function(n){if(n!==car&&n!==dots)n.remove();});ready=true;vo.takeRecords();busy=false;return;}
 bfEl=bf;realExp=bf.querySelector(':scope>.bf-exp');
 var items=[].slice.call(slide.children).filter(function(c){return c.getAttribute('data-k')!=null;});
 var ks=items.map(function(c){return c.getAttribute('data-s')||c.getAttribute('data-k');}).join(',');
 if(!car||ks!==keys){car=document.createElement('div');car.className='am-car';items.forEach(function(c){var it=document.createElement('div');it.className='am-it';it.dataset.s=c.getAttribute('data-s')||c.getAttribute('data-k');car.appendChild(it);});
  dots=document.createElement('div');dots.className='am-dots';dots.setAttribute('aria-hidden','true');dots.innerHTML=new Array(items.length+1).join('<i></i>');bind(car);}
 keys=ks;var nc=0;items.forEach(function(c,i){var n=content(c);if(n===c)nc=i;var it=car.children[i];while(it.firstChild)it.removeChild(it.firstChild);it.appendChild(n);});
 bf.insertBefore(car,bf.firstChild);car.after(dots);cur=nc;shown=cur;
 [].forEach.call(car.children,function(c,j){c.classList.toggle('is-cur',j===cur);});[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===cur);});
 ready=false;center(car.children[cur]);var me=car;requestAnimationFrame(function(){if(car!==me)return;if(!touching)center(car.children[cur]);ready=true;});setTimeout(function(){if(car===me)ready=true;},120);
 vo.takeRecords();busy=false;}
host.addEventListener('click',function(e){if(!on())return;var pv=e.target.closest('.am-pv');if(pv){centerSmooth(pv.closest('.am-it'));return;}
 var row=e.target.closest('.bf-row');if(row&&!row.classList.contains('head')&&!e.target.closest('button,a')){var r=row.querySelector('.bf-rev');if(r)r.click();}});
var vo=new MutationObserver(function(){if(!busy)sync();});
function watch(){vo.disconnect();var vp=host.firstElementChild;if(vp)vo.observe(vp,{childList:true});sync();}
new MutationObserver(function(){car=null;keys='';watch();}).observe(host,{childList:true});watch();
MQ.addEventListener?MQ.addEventListener('change',function(){if(host.querySelector('.am-car'))location.reload();}):0;
document.addEventListener('chcenter',function(){cache={};var b=host.querySelector('.bf');if(!(car&&b&&b.contains(car))){car=null;keys='';}setTimeout(watch,0);});
})();
/* open a top-match candidate inside the full candidates view */
window.__chMobPick=function(name){var q=String(name||'').trim().toLowerCase(),f=q.split(' ')[0],n=0,R=document.documentElement;
  if(!document.getElementById('pm-peek-css')){var st=document.createElement('style');st.id='pm-peek-css';st.textContent='html.pm-peek .pool{visibility:hidden!important;transition:none!important}html.pm-peek .pool .cprof,html.pm-peek .pool .pm-cpbd,html.pm-peek .fitm{visibility:visible!important}';document.head.appendChild(st);}
  R.classList.add('pm-peek');
  function end(){R.classList.remove('pm-peek');}
  function nm(r){var e=r.querySelector('.lxs-nm,.prw-nm,.pc-nm,b,h4');return(e?e.textContent:r.textContent).trim().toLowerCase();}
  function watch(){var t0=Date.now(),mo=new MutationObserver(chk);mo.observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
    function chk(){if(Date.now()-t0<400)return;setTimeout(function(){var fit=document.querySelector('.fitm.on'),prof=document.querySelector('.cprof.on');if(fit||prof)return;mo.disconnect();var b=document.querySelector('.pool .pool-back');if(b)b.click();setTimeout(end,460);},60);}}
  (function go(){var rows=[].slice.call(document.querySelectorAll('.pool .lxs-row[data-sp],.pool .prw[data-i],.pool .pc[data-i]'));if(!rows.length){if(n++<40)setTimeout(go,60);else end();return;}
    var t=rows.filter(function(r){return nm(r)===q;})[0]||rows.filter(function(r){return f&&nm(r).split(' ')[0]===f;})[0]||rows.filter(function(r){return f&&r.textContent.toLowerCase().indexOf(f)>=0;})[0];
    if(!t){end();return;}t.click();setTimeout(function(){if(!document.querySelector('.fitm.on')){end();return;}watch();},80);})();};
/* publish blocked by empty reward: bring the reward dropdown into view */
new MutationObserver(function(ms){if(!MQ.matches)return;for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t.classList&&t.classList.contains('rw-need')&&!(ms[i].oldValue||'').match(/\brw-need\b/)){setTimeout(function(){var sc=t.closest('.chm-ds-b')||view,top=sc.scrollTop+t.getBoundingClientRect().top-sc.getBoundingClientRect().top-(sc===view?120:16);sc.scrollTo({top:Math.max(0,top),behavior:'smooth'});},80);return;}}}).observe(load,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
/* threshold dropdown: native OS picker on mobile */
(function(){function att(w){if(w.querySelector(':scope>.nsel-th'))return;var sel=document.createElement('select');sel.className='nsel-th';sel.setAttribute('aria-label','Threshold');w.querySelectorAll('.bf-th-o').forEach(function(o){var op=document.createElement('option');op.value=o.getAttribute('data-th-v');op.textContent=o.textContent;if(o.classList.contains('on'))op.selected=true;sel.appendChild(op);});sel.addEventListener('change',function(){var o=w.querySelector('.bf-th-o[data-th-v="'+sel.value+'"]');if(o)o.click();});w.appendChild(sel);}
function scanTh(){document.querySelectorAll('.bf-th-sel').forEach(att);}new MutationObserver(scanTh).observe(load,{childList:true,subtree:true});scanTh();})();
document.addEventListener('chcenter',function(){count();closeDet();});syncDraft();
MQ.addEventListener?MQ.addEventListener('change',function(){if(!on()){close();closeDet(true);}}):MQ.addListener(function(){if(!on()){close();closeDet(true);}});
count();
/* keep the AI chat composer above the on-screen keyboard */
(function(){var vv=window.visualViewport;if(!vv)return;var foc=false;
 function kb(){var h=foc?Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop)):0;root.style.setProperty('--chm-kb',(h>60?h:0)+'px');}
 function lift(el){var ai=el.closest('.ch-ai');if(!ai)return;var r=ai.getBoundingClientRect(),vis=vv.height+vv.offsetTop,target=vv.offsetTop+vv.height*0.5;if(r.bottom>vis-8||r.top<vv.offsetTop){var sc=ai.closest('.ch-view');var d=r.top+r.height/2-target;if(sc&&sc.scrollHeight>sc.clientHeight)sc.scrollBy({top:d,behavior:'smooth'});else window.scrollBy({top:d,behavior:'smooth'});}}
 document.addEventListener('focusin',function(e){if(!MQ.matches)return;var t=e.target;if(!t.closest||!t.closest('.ch-ai')||!t.matches('input,textarea,[contenteditable]'))return;foc=true;kb();[120,320,600].forEach(function(ms){setTimeout(function(){kb();lift(t);},ms);});});
 document.addEventListener('focusout',function(e){if(e.target.closest&&e.target.closest('.ch-ai')){foc=false;setTimeout(kb,60);}});
 vv.addEventListener('resize',kb);vv.addEventListener('scroll',kb);
})();
})();
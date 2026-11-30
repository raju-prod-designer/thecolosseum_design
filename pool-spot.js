/* Company "All candidates" spotlight layout (desktop): narrower roster, full-height columns, larger detail type */
(function(){
var P='@media (min-width:761px){html .pool ',Q='@media (min-width:761px){html ';
var css='@media (min-width:641px){}'
+'@media (min-width:641px){html body .pool.pool-embed .lxs,html body .pool .lxs{grid-template-columns:minmax(260px,290px) minmax(0,1fr)!important;gap:20px!important}}'
+'@media (min-width:641px){html .pool .lxs-roster,html .pool.pool-embed .lxs-roster{height:var(--lxs-h,auto);max-height:none!important;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#d9d9d5 transparent}}'
+'@media (min-width:641px){html .pool .lxs-panel{height:var(--lxs-h,auto);display:flex!important;flex-direction:column;box-sizing:border-box}}'
+'@media (min-width:641px){html .pool .lxs-panel .fitm-scroll,html .pool.pool-embed .lxs-panel .fitm-scroll{flex:1;min-height:0;max-height:none!important}}'
/* toolbar */
+P+'.all-tools{gap:8px!important}}'
+P+'.all-sec{row-gap:14px!important}}'+P+'.all-head{margin-bottom:0!important}}'
+P+'.all-search input{height:36px!important;width:240px!important;font-size:13.5px!important}}'
+P+'.all-tools .cha-btn{height:36px;box-sizing:border-box;font-size:13.5px!important;padding:0 14px!important}}'
/* roster */
+P+'.lxs-roster{padding:6px!important}}'
+P+'.lxs-row{padding:10px 12px!important;gap:11px!important}}'
+P+'.lxs-av{width:38px!important;height:38px!important}}'
+P+'.lxs-nm{font-size:14.5px!important}}'
+P+'.lxs-role{font-size:12.5px!important}}'
+P+'.lxs-m{font-size:17px!important}}'
/* detail panel (selectors not tied to .pool — page embeds the list in .chlh-ghost) */
+Q+'.lxs-panel .fitm-hl,html .lxs-panel .fitm-hr{padding:26px 30px!important}}'
+Q+'.lxs-panel .fitm-c{padding:24px 30px 26px!important}}'
+Q+'.lxs-panel .fitm-ch{font-size:11px!important;padding:13px 30px!important}}'
+Q+'.lxs-panel .fitm-kind{font-size:10.5px!important;padding:5px 11px!important;margin-bottom:12px!important}}'
+Q+'.lxs-panel .fitm-ttl{font-size:26px!important;line-height:1.2!important;margin-bottom:10px!important}}'
+Q+'.lxs-panel .fitm-meta{font-size:14px!important;gap:6px 18px!important}}'
+Q+'.lxs-panel .fitm-hr{display:grid!important;grid-template-columns:64px minmax(0,1fr) auto;grid-template-areas:"av nm sc" "av ro sc" "bd bd bt";column-gap:16px!important;row-gap:0!important;align-items:center!important;align-content:center}}'
+Q+'.lxs-panel .fitm-who{display:contents!important}}'
+Q+'.lxs-panel .fitm-hr .fitm-av{grid-area:av;width:64px!important;height:64px!important;margin:0!important;align-self:center!important;box-shadow:0 0 0 3px #fff,0 0 0 4px var(--line)}}'
+Q+'.lxs-panel .fitm-nm{grid-area:nm;font-size:26px!important;line-height:1.15!important;align-self:end}}'
+Q+'.lxs-panel .fitm-role{grid-area:ro;font-size:14px!important;margin-top:5px!important;align-self:start}}'
+Q+'.lxs-panel .fitm-who .pc-bdg{grid-area:bd;margin:24px 0 0!important;padding:0!important;border:0!important;gap:10px 22px!important;align-self:center}}'
+Q+'.lxs-panel .fitm-hr .fitm-score{grid-area:sc;background:rgba(103,141,198,.12)!important;border:0!important;border-radius:16px!important;padding:12px 18px 10px!important;margin:0!important;text-align:center!important;align-self:center!important;min-width:92px;box-sizing:border-box}}'
+Q+'.lxs-panel .fitm-score b{font-size:34px!important;letter-spacing:-.02em}}'
+Q+'.lxs-panel .fitm-score b i{font-size:15px!important;margin-left:1px}}'
+Q+'.lxs-panel .fitm-score span{font-size:10.5px!important;margin-top:6px!important;color:#7f8ba0!important}}'
+Q+'.lxs-panel .fitm-hr .fitm-full{grid-area:bt;align-self:center!important;justify-self:end;margin:24px 0 0!important;height:44px;padding:0 22px!important;border:0!important;border-radius:999px!important;background:var(--ink2)!important;color:#fff!important;font-size:14px!important;font-weight:700!important;display:inline-flex;align-items:center}}'
+Q+'.lxs-panel .fitm-hr .fitm-full:hover{background:var(--blue)!important}}'
+Q+'.lxs-panel .pc-bdg .pb{font-size:14px!important;gap:9px!important}}'
+Q+'.lxs-panel .pc-bdg .pb-hex{width:32px!important;height:36px!important}}'
+Q+'.lxs-panel .pc-bdg .pb-hex svg{width:16px!important;height:16px!important}}'
+Q+'.lxs-panel .fitm-l{font-size:11px!important;margin-bottom:12px!important}}'
+Q+'.lxs-panel .fitm-c p{font-size:15px!important;line-height:1.65!important}}'
+Q+'.lxs-panel .fitm-c p+p{margin-top:10px!important}}'
+Q+'.lxs-panel .fitm-big{font-size:26px!important}}'
+Q+'.lxs-panel .fitm-v{font-size:11px!important;padding:5px 11px!important;margin-bottom:12px!important}}'
+Q+'.lxs-panel .fitm-list li{font-size:15px!important;line-height:20px!important;min-height:20px!important;grid-template-columns:20px 1fr auto!important;column-gap:12px!important}}'
+Q+'.lxs-panel .fitm-list li em{font-size:13px!important;line-height:20px!important}}'
+Q+'.lxs-panel .fitm-dot{width:20px!important;height:20px!important}}'
+Q+'.lxs-panel .fitm-dot svg{width:12px!important;height:12px!important}}'
+Q+'.lxs-panel .fitm-extra span{font-size:13px!important;padding:5px 12px!important}}'
+Q+'.lxs-panel .fitm-kv{font-size:15px!important;gap:10px 16px!important}}'
+Q+'.lxs-panel .fitm-kv dt{font-size:13px!important}}'
+Q+'.lxs-panel .fitm-soft-r{font-size:14.5px!important}}'
+Q+'.lxs-panel .fitm-who .pc-bdg:empty{display:none!important}}'
+'@media (min-width:761px) and (max-width:1199px){html .lxs-panel .fitm-hl,html .lxs-panel .fitm-hr{padding:22px!important}html .lxs-panel .fitm-hr{grid-template-columns:52px minmax(0,1fr)!important;column-gap:14px!important;grid-template-areas:"av nm" "av ro" "sc sc" "bd bd" "bt bt"!important}html .lxs-panel .fitm-hr .fitm-av{width:52px!important;height:52px!important}html .lxs-panel .fitm-nm{font-size:22px!important;white-space:normal!important}html .lxs-panel .fitm-role{white-space:normal!important}html .lxs-panel .fitm-hr .fitm-score{display:inline-flex;align-items:baseline;gap:8px;justify-self:start;padding:8px 14px!important;min-width:0;margin-top:18px!important}html .lxs-panel .fitm-score b{font-size:30px!important}html .lxs-panel .fitm-score span{margin-top:0!important}html .lxs-panel .fitm-hr .fitm-full{justify-self:stretch;justify-content:center}}';
var st=document.createElement('style');st.id='pool-spot-css';st.textContent=css;document.head.appendChild(st);
function init(pool){if(pool.__ps)return;pool.__ps=1;
 function fit(){var lx=pool.querySelector('.lxs');if(!lx||innerWidth<=640||!lx.offsetWidth||getComputedStyle(lx).gridTemplateColumns.split(' ').length<2)return;
  var r=lx.getBoundingClientRect(),z=r.width/lx.offsetWidth||1,top=r.top+pool.scrollTop*z;
  pool.style.setProperty('--lxs-h',Math.max(420,Math.floor((innerHeight-top-24)/z))+'px');}
 var res=pool.querySelector('#poolRes');if(res)new MutationObserver(function(){requestAnimationFrame(fit);}).observe(res,{childList:true});
 addEventListener('resize',fit);fit();setTimeout(fit,300);}
function scan(){var p=document.querySelector('.pool');if(p)init(p);}
new MutationObserver(scan).observe(document.body,{childList:true});scan();
})();

/* Centre the company top-nav in the free space between the logo and the right-hand actions (pill, icons). */
(function(){
  function one(nav){
    var box=nav.parentElement,acts=box&&box.querySelector(':scope > .app-actions');
    if(!acts||!nav.getClientRects().length)return;
    if(innerWidth<=720||getComputedStyle(nav).position!=='absolute'){nav.style.left='';return;}
    var rg=document.createRange();rg.setStart(box,0);rg.setEndBefore(nav);
    var L=-Infinity;[].forEach.call(rg.getClientRects(),function(r){if(r.width)L=Math.max(L,r.right);});
    var R=Infinity;[].forEach.call(acts.children,function(c){var r=c.getBoundingClientRect();if(r.width&&getComputedStyle(c).display!=='none')R=Math.min(R,r.left);});
    if(!isFinite(L)||!isFinite(R)||R<=L){nav.style.left='';return;}
    var op=nav.offsetParent||box,O=op.getBoundingClientRect(),z=op.offsetWidth?O.width/op.offsetWidth:1;
    nav.style.left=(((L+R)/2-O.left-(op.clientLeft||0)*z)/z)+'px';
  }
  function place(){[].forEach.call(document.querySelectorAll('.tw-nav'),function(n){if(n.querySelector('a[data-nav="db"]'))one(n);});}
  var raf;function q(){cancelAnimationFrame(raf);raf=requestAnimationFrame(place);}
  var seen=typeof WeakSet!=='undefined'?new WeakSet():null,ro=window.ResizeObserver?new ResizeObserver(q):null;
  function watch(){if(!ro)return;[].forEach.call(document.querySelectorAll('.tw-nav'),function(n){var b=n.parentElement;[b].concat([].slice.call(b.querySelectorAll(':scope > .app-actions, :scope > .app-actions > *, :scope > .app-logo, :scope > .pool-logo'))).forEach(function(e){if(seen&&seen.has(e))return;seen&&seen.add(e);ro.observe(e);});});}
  function init(){watch();place();addEventListener('resize',q);
    if(window.MutationObserver)new MutationObserver(function(){watch();q();}).observe(document.body,{childList:true,subtree:true});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(q);
    setTimeout(q,300);setTimeout(q,1200);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

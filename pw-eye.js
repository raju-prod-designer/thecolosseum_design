/* Password show/hide: one behaviour everywhere.
   Hidden password (dots) -> eye-off. Visible password -> open eye.
   Also adds the toggle to Settings password fields (.st-sec) that don't have one. */
(function(){
  if(window.__pwEye)return;window.__pwEye=1;
  var SEL='.eye,.si-eye,.pw-eye';
  var OPEN='<g class="eye-on"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></g>',OFF='<g class="eye-off"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.8 9.8 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></g>';
  var EYE='<svg viewBox="0 0 24 24" aria-hidden="true">'+OPEN+OFF+'</svg>';
  var st=document.createElement('style');st.id='pw-eye-css';
  st.textContent='.eye-on{display:none}[aria-pressed="true"]>svg .eye-on{display:inline}[aria-pressed="true"]>svg .eye-off{display:none}'
    +'.eye svg,.si-eye svg,.pw-eye svg{stroke-linecap:round;stroke-linejoin:round}'
    +'.pw-wrap{position:relative;display:block}.pw-wrap>input{padding-right:48px!important}'
    +'.pw-eye{position:absolute;right:16px;top:50%;transform:translateY(-50%);width:20px;height:20px;display:grid;place-items:center;stroke:var(--t-mute,#6b6b67);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;cursor:pointer;background:transparent;border:0;padding:0}'
    +'.pw-eye svg{width:20px;height:20px;display:block}.pw-eye:hover{stroke:var(--ink2,#1c1d1c)}.pw-eye:focus-visible{outline:2px solid var(--blue,#678DC6);outline-offset:3px;border-radius:4px}'
    +'@media (max-width:640px){.pw-eye{width:40px;height:40px;right:6px}}';
  document.head.appendChild(st);
  function inputOf(b){var w=b.parentNode;return w&&w.querySelector('input[type="password"],input[type="text"]');}
  function sync(b){var i=inputOf(b);if(!i)return;var on=i.type==='text';b.setAttribute('aria-pressed',on?'true':'false');b.setAttribute('aria-label',on?'Hide password':'Show password');}
  function slash(b){var s=b.querySelector('svg');if(s&&!s.querySelector('.eye-off'))s.innerHTML=OPEN+OFF;sync(b);}
  function wrap(inp){if(inp.parentNode.classList.contains('pw-wrap'))return;var w=document.createElement('span');w.className='pw-wrap';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
    var b=document.createElement('button');b.type='button';b.className='pw-eye';b.innerHTML=EYE;w.appendChild(b);
    b.addEventListener('click',function(){inp.type=inp.type==='password'?'text':'password';});}
  function init(){
    document.querySelectorAll('.st-sec input[type="password"]').forEach(wrap);
    document.querySelectorAll(SEL).forEach(slash);
  }
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest(SEL);if(b)setTimeout(function(){sync(b);},0);});
  document.addEventListener('reset',function(e){setTimeout(function(){e.target.querySelectorAll('input').forEach(function(i){if(i.closest('.pw-wrap'))i.type='password';});document.querySelectorAll(SEL).forEach(sync);},0);},true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

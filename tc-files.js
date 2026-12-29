/* Shared "Attach files" control (support tickets and disputes).
   TCFiles.mount(el,{max:5,mb:12}) -> {names(), busy(), count(), clear(), problems()}
   States per file: uploading -> checking -> ready, or failed (Retry) / blocked. Prototype: a file whose
   name contains "fail" fails once, one containing "virus" or "blocked" is blocked by the security check. */
(function(){
if(window.TCFiles)return;
var EXT=/\.(pdf|docx|png|jpe?g)$/i;
var CSS=`
.tf{display:grid;gap:8px}
.tf-drop{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 14px;border:1.5px dashed #d6d3cc;border-radius:14px;background:#fff;transition:border-color .15s,background .15s}
.tf-drop.over{border-color:var(--blue);background:rgba(103,141,198,.06)}
.tf-add{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer}
.tf-add:hover{border-color:var(--ink2)}.tf-add[disabled]{opacity:.45;cursor:default}
.tf-add svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tf-hint{font-size:12px;color:var(--t-mute);line-height:1.45}
.tf-list{display:grid;gap:6px}
.tf-f{display:grid;grid-template-columns:30px minmax(0,1fr) auto 30px;align-items:center;gap:10px;padding:8px 8px 8px 10px;border:1px solid var(--line);border-radius:12px;background:#fff;font-size:12.5px}
.tf-ic{width:30px;height:30px;border-radius:8px;background:var(--field);display:grid;place-items:center;font-size:8.5px;font-weight:800;letter-spacing:.04em;color:var(--t-mute);text-transform:uppercase}
.tf-nm{min-width:0}.tf-nm b{display:block;font-weight:600;color:var(--ink2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tf-nm span{display:block;font-size:11.5px;color:var(--t-faint);margin-top:1px}
.tf-bar{height:3px;border-radius:3px;background:var(--field);margin-top:5px;overflow:hidden}.tf-bar i{display:block;height:100%;background:var(--blue);transition:width .15s linear}
.tf-st{font-size:11.5px;font-weight:700;white-space:nowrap;color:var(--t-mute)}
.tf-st.ready{color:#2f6d4a}.tf-st.failed,.tf-st.blocked{color:oklch(0.52 0.15 25)}
.tf-st button{font:inherit;font-size:11.5px;font-weight:700;color:var(--ink2);background:none;border:0;padding:0 0 0 6px;text-decoration:underline;cursor:pointer}
.tf-rm{width:30px;height:30px;border-radius:50%;border:0;background:none;display:grid;place-items:center;cursor:pointer;color:var(--t-faint)}
.tf-rm:hover{background:var(--field);color:var(--ink2)}
.tf-rm svg{width:13px;height:13px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}
.tf-f.blocked{border-color:oklch(0.62 0.14 25 / .35);background:oklch(0.62 0.14 25 / .04)}
.tf-err{font-size:12.5px;font-weight:600;color:oklch(0.55 0.14 25);margin:0}
.tf-err:empty{display:none}
@media (max-width:640px){.tf-drop{padding:12px}.tf-add{height:44px;padding:0 16px;font-size:14px}.tf-f{grid-template-columns:30px minmax(0,1fr) 36px;row-gap:2px}.tf-f .tf-st{grid-column:2;grid-row:2}.tf-f .tf-rm{grid-column:3;grid-row:1/3;width:36px;height:36px}.tf-ic{grid-row:1/3}}
`;
var st=document.createElement('style');st.id='tf-css';st.textContent=CSS;document.head.appendChild(st);
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function size(b){return b>=1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';}
var CLIP='<svg viewBox="0 0 24 24"><path d="M21 11.5l-8.6 8.6a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9"/></svg>';
var X='<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';
function mount(el,o){o=o||{};var MAX=o.max||5,MB=o.mb||12,files=[],uid=0;
 el.innerHTML='<div class="tf"><div class="tf-drop"><button type="button" class="tf-add">'+CLIP+'Attach files</button><span class="tf-hint">Up to '+MAX+' files \u00b7 PDF, DOCX, PNG or JPEG \u00b7 '+MB+' MB each</span><input type="file" multiple accept=".pdf,.docx,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden /></div><div class="tf-list"></div><p class="tf-err" role="alert"></p></div>';
 var drop=el.querySelector('.tf-drop'),inp=el.querySelector('input'),list=el.querySelector('.tf-list'),err=el.querySelector('.tf-err'),add=el.querySelector('.tf-add');
 function draw(){list.innerHTML=files.map(function(f){var ext=(f.name.match(/\.([a-z0-9]+)$/i)||['',''])[1];
  var s=f.st==='uploading'?'Uploading '+f.p+'%':f.st==='checking'?'Checking\u2026':f.st==='ready'?'Ready':f.st==='failed'?'Upload failed<button type="button" data-retry="'+f.id+'">Retry</button>':'Blocked';
  return '<div class="tf-f '+f.st+'"><span class="tf-ic">'+esc(ext.slice(0,4))+'</span><span class="tf-nm"><b title="'+esc(f.name)+'">'+esc(f.name)+'</b><span>'+(f.st==='blocked'?'Failed our security check. Remove it and try another file.':size(f.size))+'</span>'+(f.st==='uploading'?'<span class="tf-bar"><i style="width:'+f.p+'%"></i></span>':'')+'</span><span class="tf-st '+f.st+'">'+s+'</span><button type="button" class="tf-rm" data-rm="'+f.id+'" aria-label="Remove '+esc(f.name)+'">'+X+'</button></div>';}).join('');
  add.disabled=files.length>=MAX;}
 function run(f){f.st='uploading';f.p=0;draw();var iv=setInterval(function(){if(!~files.indexOf(f)){clearInterval(iv);return;}f.p=Math.min(100,f.p+20);
  if(f.p>=100){clearInterval(iv);if(/fail/i.test(f.name)&&!f.tried){f.tried=1;f.st='failed';draw();return;}f.st='checking';draw();
   setTimeout(function(){if(!~files.indexOf(f))return;f.st=/virus|blocked/i.test(f.name)?'blocked':'ready';draw();if(o.onChange)o.onChange();},900);}else{var b=list.querySelector('[data-rm="'+f.id+'"]');if(b){var bar=b.parentNode.querySelector('.tf-bar i'),t=b.parentNode.querySelector('.tf-st');if(bar)bar.style.width=f.p+'%';if(t)t.textContent='Uploading '+f.p+'%';}}},180);}
 function take(fl){err.textContent='';var msgs=[];[].forEach.call(fl,function(x){
  if(files.length>=MAX){if(msgs.indexOf('max')<0)msgs.push('max');return;}
  if(!EXT.test(x.name)){msgs.push('type:'+x.name);return;}
  if(x.size>MB*1048576){msgs.push('big:'+x.name);return;}
  var f={id:++uid,name:x.name,size:x.size||0,st:'uploading',p:0};files.push(f);run(f);});
  err.textContent=msgs.map(function(m){return m==='max'?'You can attach up to '+MAX+' files.':m.indexOf('type:')===0?m.slice(5)+' isn\u2019t a PDF, DOCX, PNG or JPEG file.':m.slice(4)+' is over '+MB+' MB.';}).join(' ');
  draw();if(o.onChange)o.onChange();}
 add.onclick=function(){inp.click();};
 inp.onchange=function(){take(inp.files);inp.value='';};
 ['dragenter','dragover'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over');});});
 ['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over');});});
 drop.addEventListener('drop',function(e){if(e.dataTransfer&&e.dataTransfer.files)take(e.dataTransfer.files);});
 list.addEventListener('click',function(e){var r=e.target.closest('[data-rm]');if(r){var id=+r.getAttribute('data-rm');files=files.filter(function(f){return f.id!==id;});err.textContent='';draw();if(o.onChange)o.onChange();return;}
  var t=e.target.closest('[data-retry]');if(t){var f=files.filter(function(x){return x.id===+t.getAttribute('data-retry');})[0];if(f)run(f);}});
 draw();
 return {names:function(){return files.filter(function(f){return f.st==='ready';}).map(function(f){return f.name;});},
  busy:function(){return files.some(function(f){return f.st==='uploading'||f.st==='checking';});},
  problems:function(){return files.filter(function(f){return f.st==='failed'||f.st==='blocked';}).length;},
  count:function(){return files.length;},clear:function(){files=[];err.textContent='';draw();},
  add:function(list){take(list);},error:function(t){err.textContent=t||'';}};}
/* chips for already-sent file names (not openable) */
function chips(names){if(!names||!names.length)return '';return '<span class="tf-sent">'+names.map(function(n){return '<span class="tf-chip">'+CLIP+esc(n)+'</span>';}).join('')+'</span>';}
var st2=document.createElement('style');st2.textContent='.tf-sent{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.tf-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;font-size:11.5px;font-weight:600;color:inherit;background:rgba(0,0,0,.05);border-radius:999px;padding:4px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tf-chip svg{width:12px;height:12px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}';document.head.appendChild(st2);
window.TCFiles={mount:mount,chips:chips};
})();

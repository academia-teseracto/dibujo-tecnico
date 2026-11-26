(()=>{'use strict';
 const bridge=window.teseractoBridge,groups=window.teseractoGroups, cfg=window.teseractoConfig;
 if(!bridge||!groups||!cfg)return;
 const cases=bridge.lessonData();
 const peel=s=>{let tmp=document.createElement('div');tmp.innerHTML=String(s??'');return tmp.textContent.trim()};
 const stitle=s=>peel(Array.isArray(s)?s[1]:s.title||s.name||'Trazo');
 const action=s=>{const x=Array.isArray(s)?s[3]:s.action||s.instruction||s.act||s.inst||s.txt||s.how||s.desc||s.explain||s.actions||s.instructions||s.summary||s.lead||s.description;return peel(Array.isArray(x)?x.join(' · '):x)};
 
 if(cases.length!==groups.length||cases.some((c,i)=>c.steps.length!==groups[i].at(-1)[0])){console.error('Teseracto: índice de bloques incompatible');return;}
 let wrap=document.createElement('section');wrap.id='tx-compact';wrap.setAttribute('aria-label','Guion compacto MAER');
 const root=document.body.firstElementChild;
 document.body.insertBefore(wrap,root);
 wrap.innerHTML='<div class="tx-row"><div class="tx-brand"><img class="tx-logo" alt="Academia Teseracto" src="'+cfg.logo+'"><a class="tx-home" href="'+cfg.home+'">← Biblioteca</a></div><button type="button" id="tx-toggle" aria-expanded="true">Ocultar guion</button></div><div id="tx-body"><div class="tx-row" style="margin-top:10px"><div><span class="tx-label">Modo compacto · memoriza el orden</span><h2 class="tx-title" id="tx-topic"></h2><p class="tx-note">Memoriza los bloques en orden; pulsa un trazo cuando necesites ver cómo se hace.</p></div><label id="tx-casewrap" hidden><span class="tx-label">Ejercicio / variante</span><br><select id="tx-case" aria-label="Elegir ejercicio o variante"></select></label></div><nav class="tx-route" id="tx-route" aria-label="Bloques de construcción"></nav><div class="tx-guide"><div class="tx-row"><div class="tx-stage"><span class="tx-label" id="tx-gcount"></span><b id="tx-current"></b></div><span class="tx-progress" id="tx-progress"></span></div><div class="tx-micros" id="tx-micros" aria-label="Trazos del bloque"></div><p class="tx-action" id="tx-action" aria-live="polite"></p><details class="tx-details" id="tx-details"><summary>Ver instrucciones de todos los trazos de este bloque</summary><ol id="tx-list"></ol></details><div class="tx-controls" style="margin-top:8px"><button type="button" id="tx-prev">← Bloque anterior</button><button type="button" id="tx-next-trace">Siguiente trazo</button><button type="button" id="tx-end">Ver último trazo del bloque</button><button type="button" id="tx-next" class="tx-next">Siguiente bloque →</button><button type="button" id="tx-drawing">Ver dibujo ↓</button></div><p class="tx-note" style="margin-top:7px">La lámina original y las explicaciones detalladas están justo debajo.</p></div></div>';
 const $=id=>wrap.querySelector('#'+id);
 const btn=(text,fn,cls='')=>{let e=document.createElement('button');e.type='button';e.textContent=text;e.className=cls;e.addEventListener('click',fn);return e};
 $('tx-drawing').onclick=()=>{
  const candidates=[...document.querySelectorAll('svg,canvas,.slide.active .plotbox img')].filter(e=>!wrap.contains(e)&&e.getBoundingClientRect().width>100&&e.getBoundingClientRect().height>100&&getComputedStyle(e).visibility!=='hidden');
  candidates.sort((a,b)=>{const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return B.width*B.height-A.width*A.height});
  (candidates[0]||root).scrollIntoView({behavior:'smooth',block:'start'});
 };
 const sel=$('tx-case');cases.forEach((c,i)=>{let opt=document.createElement('option');opt.value=i;opt.textContent=c.title||'Ejercicio '+(i+1);sel.append(opt)});$('tx-casewrap').hidden=cases.length<2;
 const jump=(c,i)=>{bridge.set(c,i);refresh(true)};
 sel.onchange=()=>jump(Number(sel.value),0);
 $('tx-toggle').onclick=()=>{let hidden=$('tx-body').hidden=!$('tx-body').hidden;$('tx-toggle').textContent=hidden?'Mostrar guion compacto':'Ocultar guion';$('tx-toggle').setAttribute('aria-expanded',String(!hidden))};
 const dock=document.createElement('div');dock.id='tx-dock';dock.hidden=true;dock.innerHTML='<button type="button" class="tx-dock-home">↑ Guion</button><span aria-live="polite" class="tx-dock-label"></span><button type="button" class="tx-dock-next">Siguiente →</button>';document.body.append(dock);
 const dockHome=dock.querySelector('.tx-dock-home'),dockNext=dock.querySelector('.tx-dock-next'),dockLabel=dock.querySelector('.tx-dock-label');
 dockHome.onclick=()=>wrap.scrollIntoView({behavior:'smooth',block:'start'});
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{dock.hidden=entries[0].isIntersecting},{threshold:0}).observe(wrap);
 let lastCase=-1,lastStep=-1;
 function refresh(force=false){
  const [c,i]=bridge.state();if(!cases[c]||!cases[c].steps[i])return;
  if(!force&&c===lastCase&&i===lastStep)return;
  const gr=groups[c];const g=gr.findIndex(a=>i<a[0]);if(g<0)return;
  const start=g===0?0:gr[g-1][0],end=gr[g][0]-1,changed=c!==lastCase||lastStep<start||lastStep>end;
  lastCase=c;lastStep=i;
  $('tx-topic').textContent=cfg.title+(cases.length>1?' · '+cases[c].title:'');
  sel.value=c;$('tx-gcount').textContent='Bloque '+(g+1)+' / '+gr.length;$('tx-current').textContent=gr[g][1];
  $('tx-progress').textContent='Trazo '+(i+1)+' de '+cases[c].steps.length+' (etapa original)';
  $('tx-action').textContent=stitle(cases[c].steps[i]);
  $('tx-route').replaceChildren(...gr.map((r,j)=>{const b=btn((j+1)+'. '+r[1],()=>jump(c,j?gr[j-1][0]:0),j<g?'tx-done':'');if(j===g)b.setAttribute('aria-current','step');return b}));
  $('tx-micros').replaceChildren(...Array.from({length:end-start+1},(_,k)=>{const j=start+k,b=btn(String(k+1),()=>jump(c,j),j<i?'tx-done':'');b.title=stitle(cases[c].steps[j]);b.setAttribute('aria-label','Trazo '+(k+1)+': '+b.title);if(i===j)b.setAttribute('aria-current','step');return b}));
  if(changed||force){$('tx-list').replaceChildren(...cases[c].steps.slice(start,end+1).map((s,k)=>{const li=document.createElement('li');li.append(btn(stitle(s),()=>jump(c,start+k)));const p=document.createElement('p');p.textContent=action(s);li.append(p);return li}));if(changed)$('tx-details').open=false;}
  $('tx-prev').disabled=g===0;$('tx-prev').onclick=()=>jump(c,g>1?gr[g-2][0]:0);
  $('tx-next-trace').disabled=i>=end;$('tx-next-trace').onclick=()=>jump(c,i+1);
  $('tx-end').disabled=i===end;$('tx-end').onclick=()=>jump(c,end);
  dockLabel.textContent='Bloque '+(g+1)+'/'+gr.length;dockNext.disabled=i===cases[c].steps.length-1;dockNext.onclick=()=>jump(c,Math.min(i+1,cases[c].steps.length-1));
  $('tx-next').disabled=g===gr.length-1;$('tx-next').textContent=g===gr.length-1?'Último bloque':'Siguiente bloque →';$('tx-next').onclick=()=>jump(c,gr[g][0]);
 }
 refresh(true);
 // La navegación original (variantes, flechas, teclado y barra) mantiene el guion sincronizado.
 let scheduled=false;new MutationObserver(records=>{if(!records.some(r=>!wrap.contains(r.target))||scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh()})}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true});
})();

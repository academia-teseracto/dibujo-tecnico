(()=>{'use strict';const D=window.TXShortcuts,T=window.TXTools,$=id=>document.getElementById(id);let c=0,i=0,clean=false,showTool=true;
const B=(t,fn)=>{const e=document.createElement('button');e.type='button';e.textContent=t;e.onclick=fn;return e};const num=n=>Number(n.toFixed(3)),str=p=>p.map(num).join(','),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shape(s,sc){let cl=s.cls,k=esc(s.label||'');if(s.type==='line')return '<line class="geom '+cl+'" x1="'+num(s.p[0][0])+'" y1="'+num(s.p[0][1])+'" x2="'+num(s.p[1][0])+'" y2="'+num(s.p[1][1])+'"/>';if(s.type==='circle')return '<circle class="geom '+cl+'" cx="'+num(s.p[0][0])+'" cy="'+num(s.p[0][1])+'" r="'+num(s.p[1])+'"/>';if(s.type==='poly')return '<polyline class="geom '+cl+'" points="'+s.p.map(str).join(' ')+'"/>';if(s.type==='point')return '<circle class="mark '+cl+'" cx="'+num(s.p[0])+'" cy="'+num(s.p[1])+'" r="'+3.1*sc+'"/>'+(k?'<text class="lab '+cl+'" x="'+num(s.p[0]+(s.dx||7)*sc)+'" y="'+num(s.p[1]+(s.dy||-7)*sc)+'" font-size="'+12*sc+'">'+k+'</text>':'');return ''}
function box(sh){let coords=sh.flatMap(s=>s.type==='circle'?[[s.p[0][0]-s.p[1],s.p[0][1]-s.p[1]],[s.p[0][0]+s.p[1],s.p[0][1]+s.p[1]]]:s.type==='point'?[s.p]:s.p);let xx=coords.map(p=>p[0]),yy=coords.map(p=>p[1]),minX=Math.min(...xx),minY=Math.min(...yy),w=Math.max(...xx)-minX,h=Math.max(...yy)-minY,margin=Math.max(w,h)*.11;return [minX-margin,minY-margin,w+2*margin,h+2*margin]}
const a=(p,q)=>p.map((v,j)=>v+q[j]),m=(p,k)=>p.map(v=>v*k),s=(p,q)=>a(p,m(q,-1)),norm=p=>Math.hypot(...p),u=p=>m(p,1/norm(p)),rot=p=>[-p[1],p[0]];
function circlefit(p,q,r){let x=s(q,p),y=s(r,p),den=2*(x[0]*y[1]-x[1]*y[0]);if(Math.abs(den)<1e-8)return null;let x2=norm(x)**2,y2=norm(y)**2;return a(p,[(x2*y[1]-y2*x[1])/den,(x[0]*y2-y[0]*x2)/den])}
function ghost(st,sc,bb){let sh=st.shapes,tool=st.tool,act=st.actions.join(' ');if(!showTool)return '';
 let last=[...sh].reverse().find(x=>x.type==='circle'||x.type==='poly');
 if(/compás/i.test(tool)&&last&&!/escuadra.*compás|regla.*compás/i.test(tool)){
  let O,Q;if(last.type==='circle'){O=last.p[0];Q=a(O,[last.p[1],0])}else if(last.p.length>5){let p=last.p[0],q=last.p[Math.floor(last.p.length/2)],r=last.p.at(-1);O=circlefit(p,q,r);Q=q}
  if(O&&Q)return TXInstrument.compass(O,Q,sc,{tips:false,view:bb});
 }
 let l=[...sh].reverse().find(x=>x.type==='line');if(l&&/regla/i.test(tool)&&!/escuadra/i.test(tool)){let [p,q]=l.p,d=s(q,p);if(norm(d)>1e-5)return TXInstrument.ruler(p,q,sc)}
 return ''
}
function go(j){i=Math.max(0,Math.min(D[c].steps.length-1,j));clean=false;render()}
function choose(n){c=n;i=0;clean=false;history.replaceState(null,'','#'+D[c].id);render()}
D.forEach((d,n)=>{let e=document.createElement('option');e.value=n;e.textContent=d.title;$('case').append(e)});$('case').onchange=()=>choose(+$('case').value);
function render(){let d=D[c],st=d.steps[i];$('case').value=c;$('case-title').textContent=d.title;$('goal').textContent=d.goal;$('old').textContent=d.old;$('new').textContent=d.steps.length;$('blocks').textContent=d.groups.length;$('original').href=d.source+({'inv1':'#caso=1','inv2':'#caso=2','inv3':'#caso=3','inv4':'#caso=4','inv5':'#caso=5','triangulo':'#caso=1','cuadrado':'#caso=2','invneg':'#caso=3','invarco':'#caso=4','cpp2':'#caso=2','cpp3':'#caso=3'}[d.id]||'');$('count').textContent='Operación '+(i+1)+' / '+d.steps.length;$('group').textContent='Bloque '+(st.group+1)+' / '+d.groups.length;$('step').textContent=st.title;$('tool').textContent=st.tool;$('actions').replaceChildren(...st.actions.map(t=>{let e=document.createElement('li');e.textContent=t;return e}));$('checkwrap').hidden=!st.check;$('check').textContent=st.check;$('reason').textContent=d.proof;$('verify').textContent='Pruebas de equivalencia implementadas: '+d.verified.length+' comprobaciones superadas con los datos geométricos del ejercicio. No se usa una medición aproximada como método.';$('final-check').textContent=d.check;$('drawtitle').textContent=clean?'Solo datos y resultado':st.title;
 $('route').replaceChildren(...d.groups.map((g,j)=>{let e=B((j+1)+'. '+g,()=>go(d.steps.findIndex(x=>x.group===j)));if(st.group===j)e.setAttribute('aria-current','step');else if(j<st.group)e.className='tx-done';return e}));
 $('ops').replaceChildren(...d.steps.map((st,j)=>[st,j]).filter(([s])=>s.group===st.group).map(([s,j])=>{let e=document.createElement('li'),b=B(s.title,()=>go(j));if(i===j)b.setAttribute('aria-current','step');e.append(b);return e}));
 let all=d.steps.flatMap(x=>x.shapes),bb=box([...d.base,...all]),sc=Math.max(bb[2],bb[3])/570;let vis=clean?all.filter(s=>s.cls==='res'):d.steps.slice(0,i+1).flatMap((st,j)=>st.shapes.map(x=>({...x,cls:j===i&&x.cls==='aux'?'active':x.cls})));
 // Active labels drawn once, on top of lines.
 let svg=$('sheet');svg.setAttribute('viewBox',bb.map(num).join(' '));let shapes=[...d.base,...vis];svg.innerHTML='<title>'+esc(d.title+' — '+st.title)+'</title>'+shapes.filter(x=>x.type!=='point').map(x=>shape(x,sc)).join('')+(!clean?ghost(st,sc,bb):'')+shapes.filter(x=>x.type==='point').map(x=>shape(x,sc)).join('');
 $('only').textContent=clean?'Volver a la operación':'Solo resultado';$('tooltoggle').textContent=showTool?'Ocultar instrumento':'Mostrar instrumento';
 T.render($('tech'),T.detect(st.title+' '+st.actions.join(' '),st.tool));
 for(let id of ['prev','dp']){$(id).disabled=i===0;$(id).onclick=()=>go(i-1)}for(let id of ['next','dn']){$(id).disabled=i===d.steps.length-1;$(id).onclick=()=>go(i+1)}$('ds').textContent=(i+1)+' / '+d.steps.length
}
$('only').onclick=()=>{clean=!clean;render()};$('tooltoggle').onclick=()=>{showTool=!showTool;render()};function load(){let n=D.findIndex(d=>d.id===location.hash.slice(1));c=Math.max(n,0);i=0;render()}window.addEventListener('hashchange',load);load();
document.addEventListener('keydown',e=>{if(['SELECT','INPUT','BUTTON'].includes(e.target.tagName))return;if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
})();

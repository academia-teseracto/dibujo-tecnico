(()=>{'use strict';
const data=window.ELLIPSE, T=window.TXTools,$=id=>document.getElementById(id);
const sections=[['ejes','Fundamentos y ejes'],['trazado','Trazado de elipses'],['tangentes','Tangentes y ejes'],['interseccion','Intersección recta–elipse']];
let section='ejes',lesson=0,index=0,micro=0,clean=false,answered=null;
const button=(text,onclick,cl='')=>{let b=document.createElement('button');b.type='button';b.textContent=text;b.className=cl;b.onclick=onclick;return b};
function load(hash){let [s,id]=hash.replace(/^#/,'').split('/');section=sections.some(q=>q[0]===s)?s:'ejes';let ls=data.filter(x=>x.group===section);lesson=Math.max(0,ls.findIndex(x=>x.id===id));index=0;micro=0;answered=null;clean=false;render()}
function set(sec,i=0){section=sec;lesson=i;index=0;micro=0;clean=false;answered=null;const d=data.filter(x=>x.group===section)[lesson];history.replaceState(null,'','#'+sec+'/'+d.id);render()}
function current(){return data.filter(x=>x.group===section)[lesson]}
function setBlock(i,m=0){index=Math.max(0,Math.min(current().steps.length-1,i));micro=Math.max(0,Math.min(current().steps[index].ops.length-1,m));clean=false;render()}
function advance(k){let d=current();if(k>0){if(micro<d.steps[index].ops.length-1)setBlock(index,micro+1);else if(index<d.steps.length-1)setBlock(index+1);else setBlock(0)}else if(micro>0)setBlock(index,micro-1);else if(index>0)setBlock(index-1,d.steps[index-1].ops.length-1)}
const sub=(p,q)=>p.map((x,i)=>x-q[i]),add=(p,q)=>p.map((x,i)=>x+q[i]),mul=(p,k)=>p.map(x=>x*k),norm=p=>Math.hypot(...p),xy=p=>[380+p[0],235-p[1]],fs=p=>p.map(x=>Number(x.toFixed(2))).join(',');
function ghost(op){let sh=[...op.shapes].reverse();let last=sh.find(x=>x.type==='circle'||x.type==='poly'&&x.p.length>12);if(/Compás/.test(op.tool)&&last){let O,Q;
 if(last.type==='circle'){O=last.p[0];Q=add(O,[last.p[1],0])}else{let p=last.p[0],q=last.p[Math.floor(last.p.length/2)],r=last.p.at(-1),x=sub(q,p),y=sub(r,p),d=2*(x[0]*y[1]-x[1]*y[0]);if(Math.abs(d)>1e-7){let xx=norm(x)**2,yy=norm(y)**2;O=add(p,[(xx*y[1]-yy*x[1])/d,(x[0]*yy-y[0]*xx)/d]);Q=q}}
 if(O&&Q){let d=sub(Q,O),l=norm(d),h=add(add(O,mul(d,.5)),mul([-d[1],d[0]],.4));return '<g opacity=".8" fill="none" stroke="#496b81" stroke-linecap="round"><path d="M'+fs(xy(O))+' L'+fs(xy(h))+' L'+fs(xy(Q))+'" stroke-width="4"/><circle cx="'+xy(O)[0]+'" cy="'+xy(O)[1]+'" r="4" fill="#1a4357"/><circle cx="'+xy(Q)[0]+'" cy="'+xy(Q)[1]+'" r="4" fill="#b67a22"/></g>'}}
 let e=sh.find(x=>x.type==='line');if(e&&/Regla/.test(op.tool)&&!/Escuadra/.test(op.tool)){let [p,q]=e.p,d=sub(q,p),l=norm(d);if(l>1){let n=mul([-d[1],d[0]],13/l);return '<polygon points="'+[p,q,add(q,n),add(p,n)].map(p=>fs(xy(p))).join(' ')+'" fill="#81c1d4" fill-opacity=".25" stroke="#457f94" stroke-width="1"/>'}}
 return ''}
function render(){const d=current(),st=d.steps[index],op=st.ops[micro],ls=data.filter(x=>x.group===section),total=d.steps.reduce((n,s)=>n+s.ops.length,0),nth=d.steps.slice(0,index).reduce((n,s)=>n+s.ops.length,0)+micro+1;
 $('topics').replaceChildren(...sections.map(([s,n])=>{let b=button(n,()=>set(s));b.setAttribute('aria-current',String(s===section));return b}));
 $('lesson').replaceChildren(...ls.map((l,i)=>{let o=document.createElement('option');o.value=i;o.textContent=l.title;return o}));$('lesson').value=lesson;$('lesson').onchange=e=>set(section,+e.target.value);
 $('group').textContent=sections.find(x=>x[0]===section)[1]+' · '+ls.length+' guías';$('title').textContent=d.title;$('goal').textContent=d.goal;
 $('source').href='../../recursos/elipse-p'+d.page+'.jpg';
 $('route').replaceChildren(...d.steps.map((s,i)=>{let b=button((i+1)+'. '+s.title,()=>setBlock(i),i<index?'done':'');if(i===index)b.setAttribute('aria-current','step');return b}));
 $('drawing-title').textContent=clean?'Resultado y datos':'Bloque '+(index+1)+' · Operación '+(micro+1);
 $('clean').textContent=clean?'Volver a la operación':'Ver solo resultado';$('clean').onclick=()=>{clean=!clean;render()};
 let vis=clean?d.steps.flatMap(s=>s.shapes).filter(x=>x.cls==='res'):[...d.steps.slice(0,index).flatMap(s=>s.ops.flatMap(o=>o.shapes)),...st.ops.slice(0,micro).flatMap(o=>o.shapes),...op.shapes.map(x=>({...x,cls:x.cls==='aux'?'active':x.cls}))];
 $('drawing').setAttribute('viewBox',d.view.join(' '));$('drawing').innerHTML='<title>'+d.title+' — '+st.title+'</title>'+[...d.base,...vis].map(window.ellipseShape).join('')+(clean?'':ghost(op));
 $('counter').textContent='Bloque '+(index+1)+' / '+d.steps.length+' · Operación '+nth+' / '+total;$('fill').style.width=nth/total*100+'%';$('step-title').textContent=st.title;$('instrument').textContent=op.tool;
 $('micros').replaceChildren(...st.ops.map((o,j)=>{let b=button('Operación '+(j+1),()=>setBlock(index,j),j<micro?'done':'');if(j===micro)b.setAttribute('aria-current','step');b.title=o.title;return b}));
 $('actions').replaceChildren(...op.actions.map(x=>{let li=document.createElement('li');li.textContent=x;return li}));$('check').textContent=st.check;$('check').previousElementSibling.textContent=micro===st.ops.length-1?'Antes de cerrar el bloque':'Resultado que debe quedar al cerrar el bloque';
 let keys=T.detect(op.actions.join(' '),op.tool);T.render($('tech'),keys);$('tech').previousElementSibling.hidden=!keys.length;
 $('method-link').hidden=!(/traza.*elipse|traza.*comprueba|traza y verifica/i.test(st.title)&&['rytz','ejes-t-punto','ejes-t-distancia','ejes-dos-tangentes'].includes(d.id));
 $('previous').disabled=nth===1;$('next').textContent=nth===total?'Repetir construcción ↺':'Siguiente operación →';$('previous').onclick=()=>advance(-1);$('next').onclick=()=>advance(1);
 $('memory').replaceChildren(...d.steps.map(x=>{let li=document.createElement('li');li.textContent=x.title+' — '+x.ops.flatMap(o=>o.actions).join(' ');return li}));
 $('question').textContent=d.quiz[0];$('answers').replaceChildren(...d.quiz[1].map((a,i)=>button(a,()=>{answered=i;render()},answered===i?(i===d.quiz[2]?'right':'wrong'):'')));$('feedback').textContent=answered===null?'':(answered===d.quiz[2]?'Correcto. ':'Revisa el dibujo. ')+d.quiz[3];
 $('practice').textContent=d.practice;
}
$('reset').onclick=()=>setBlock(0);$('print').onclick=()=>window.print();
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','BUTTON','TEXTAREA'].includes(e.target.tagName))return;if(e.key==='ArrowLeft')advance(-1);if(e.key==='ArrowRight')advance(1)});
window.addEventListener('hashchange',()=>load(location.hash));load(location.hash);
})();

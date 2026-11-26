(()=>{'use strict';
const data=window.ELLIPSE, $=id=>document.getElementById(id);
const sections=[['ejes','Fundamentos y ejes'],['trazado','Trazado de elipses'],['tangentes','Tangentes y ejes'],['interseccion','Intersección recta–elipse']];
let section='ejes',lesson=0,index=0,clean=false;
const button=(text,onclick,cl='')=>{let b=document.createElement('button');b.type='button';b.textContent=text;b.className=cl;b.onclick=onclick;return b};
function load(hash){let [s,id]=hash.replace(/^#/,'').split('/');section=sections.some(q=>q[0]===s)?s:'ejes';let ls=data.filter(x=>x.group===section);lesson=Math.max(0,ls.findIndex(x=>x.id===id));index=0;clean=false;render()}
function set(sec,i=0){section=sec;lesson=i;index=0;clean=false;const d=data.filter(x=>x.group===section)[lesson];history.replaceState(null,'','#'+sec+'/'+d.id);render()}
function current(){return data.filter(x=>x.group===section)[lesson]}
function setStep(i){index=Math.max(0,Math.min(current().steps.length-1,i));clean=false;render()}
function render(){const d=current(),st=d.steps[index],ls=data.filter(x=>x.group===section);
 $('topics').replaceChildren(...sections.map(([s,n])=>{let b=button(n,()=>set(s));b.setAttribute('aria-current',String(s===section));return b}));
 $('lesson').replaceChildren(...ls.map((l,i)=>{let o=document.createElement('option');o.value=i;o.textContent=l.title;return o}));$('lesson').value=lesson;$('lesson').onchange=e=>set(section,+e.target.value);
 $('group').textContent=sections.find(x=>x[0]===section)[1]+' · '+ls.length+' guías';$('title').textContent=d.title;$('goal').textContent=d.goal;
 $('source').href='../../recursos/elipse-p'+d.page+'.jpg';
 $('route').replaceChildren(...d.steps.map((s,i)=>{let b=button((i+1)+'. '+s.title,()=>setStep(i),i<index?'done':'');if(i===index)b.setAttribute('aria-current','step');return b}));
 $('drawing-title').textContent=clean?'Resultado y datos':'Bloque '+(index+1)+' · '+st.title;
 $('clean').textContent=clean?'Volver al paso actual':'Ver solo resultado';$('clean').onclick=()=>{clean=!clean;render()};
 let vis=clean?d.steps.flatMap(s=>s.shapes).filter(x=>x.cls==='res'):d.steps.slice(0,index+1).flatMap((s,j)=>s.shapes.map(x=>({...x,cls:j===index&&x.cls==='aux'?'active':x.cls})));
 $('drawing').setAttribute('viewBox',d.view.join(' '));$('drawing').innerHTML='<title>'+d.title+' — '+st.title+'</title>'+[...d.base,...vis].map(window.ellipseShape).join('');
 $('counter').textContent='Bloque '+(index+1)+' de '+d.steps.length;$('fill').style.width=(index+1)/d.steps.length*100+'%';$('step-title').textContent=st.title;$('instrument').textContent=st.tool;
 $('actions').replaceChildren(...st.actions.map(x=>{let li=document.createElement('li');li.textContent=x;return li}));$('check').textContent=st.check;
 $('previous').disabled=index===0;$('next').textContent=index===d.steps.length-1?'Repetir construcción ↺':'Siguiente →';$('previous').onclick=()=>setStep(index-1);$('next').onclick=()=>setStep(index===d.steps.length-1?0:index+1);
 $('memory').replaceChildren(...d.steps.map(x=>{let li=document.createElement('li');li.textContent=x.title+' — '+x.actions.join(' ');return li}));
 $('question').textContent=d.quiz[0];$('answers').replaceChildren(...d.quiz[1].map((a,i)=>button(a,()=>{[...$('answers').children].forEach(x=>x.classList.remove('right','wrong'));$('answers').children[i].classList.add(i===d.quiz[2]?'right':'wrong');$('feedback').textContent=(i===d.quiz[2]?'Correcto. ':'Revisa el dibujo. ')+d.quiz[3]})));$('feedback').textContent='';
 $('practice').textContent=d.practice;
}
$('reset').onclick=()=>setStep(0);$('print').onclick=()=>window.print();
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','BUTTON','TEXTAREA'].includes(e.target.tagName))return;if(e.key==='ArrowLeft')setStep(index-1);if(e.key==='ArrowRight')setStep(index+1)});
window.addEventListener('hashchange',()=>load(location.hash));load(location.hash);
})();

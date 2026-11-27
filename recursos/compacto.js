(()=>{'use strict';
const bridge=window.teseractoBridge,groups=window.teseractoGroups,cfg=window.teseractoConfig,tools=window.TXTools;if(!bridge||!groups||!cfg||!tools)return;
const cases=bridge.lessonData(),source=[...document.body.children].filter(e=>!['SCRIPT','STYLE','LINK','TEMPLATE'].includes(e.tagName));
if(cases.length!==groups.length||cases.some((c,i)=>c.steps.length!==groups[i].at(-1)[0])){console.error('Teseracto: índice de construcción incompatible');return}
const tidy=x=>{if(typeof x!=='string')return '';if(/<\s*(svg|path|polygon|g |line|circle|rect|polyline)\b/i.test(x))return '';let e=document.createElement('div');e.innerHTML=x.replace(/<\/(p|li|div)>/gi,'</$1>\n').replace(/<br\s*\/?>/gi,'\n');return e.textContent.trim()};
const title=s=>tidy(Array.isArray(s)?s[1]:s.title||s.name||'Operación');
const texts=x=>Array.isArray(x)?x.flatMap(texts):[tidy(x)].filter(Boolean);
const among=(s,keys)=>[...new Set(keys.flatMap(k=>texts(s[k])))];
const tang=(i,c)=>[
 ['Elige un punto cómodo de cada recta original (no V). Con escuadra, apoya un cateto sobre la recta y traza por ese punto el otro cateto, perpendicular.','Abre el compás exactamente a R (radio dado). Pincha en cada punto de la recta, sin modificar la abertura, y marca en la perpendicular el corte a distancia R hacia '+(c?'DENTRO del ángulo.':'FUERA del ángulo.')],
 ['Alinea un canto de la escuadra con la primera recta original. Sujeta el cartabón como guía y desliza la escuadra hasta su marca R. Traza la paralela. Repite en la segunda recta, por su propia marca.','Marca V′ donde se cortan las dos paralelas. Pincha en V′, traza un arco que corte los lados del nuevo ángulo; desde esos dos cortes dibuja arcos iguales que se crucen dentro del ángulo. Regla por V′ y ese cruce: bisectriz.'],
 ['Elige M sobre la bisectriz. Coloca un cateto de la escuadra sobre una paralela; desliza hasta que el otro pase por M, traza la perpendicular y marca su pie.','Pincha en M, abre hasta ese pie; sin variar la abertura, dibuja la circunferencia auxiliar de centro M. Debe tocar ambas paralelas.'],
 ['Apoya la regla sobre V′ y C, y traza su recta.','Marca X en uno de los dos cortes de esa recta con la circunferencia auxiliar (el corte elegido en el dibujo). El otro corte puede generar otra solución.'],
 ['Regla por X y M, traza XM.','Alinea la escuadra con XM; sujeta el cartabón como guía. Desliza la escuadra hasta que su mismo canto pase por C. Dibuja la paralela hasta la bisectriz y marca O en el corte.'],
 ['Apoya un cateto de la escuadra sobre una de las rectas ORIGINALES (no la desplazada). Desliza hasta que el otro cateto pase por O; traza la perpendicular y marca el pie.','Clava la punta seca en O, abre hasta el pie sobre la recta original. Gira el compás sin mover el centro ni cambiar la abertura. Comprueba que la circunferencia toca las dos rectas y es tangente a la circunferencia dada.']
][i];
function transform(s,c,i){
 if(Array.isArray(s))return {tool:texts(s[2]),context:[],where:[],actions:texts(s[3]),check:texts(s[5]),why:texts(s[4])};
 const isTang=cfg.key.includes('tangencias-dilatacion-contraccion');
 let tool=among(s,['tool','instrument']),context=among(s,['intro','lead','summary','goal','explain','description','desc']),actions=among(s,['action','actions','instruction','instructions','act','inst','txt','how']),where=among(s,['where','rem']),check=among(s,['check','checkpoint','expected','see','warning','error','tip','note','practice']),why=among(s,['why','reason']);
 if(s.desc&&!actions.length){actions=among(s,['desc']);context=context.filter(x=>!actions.includes(x))}
 if(!actions.length){actions=context;context=[]}
 if(isTang){actions=tang(i,c);tool=[['Escuadra y cartabón · compás','Escuadra y cartabón · compás · regla','Escuadra · compás','Regla · lápiz','Regla · escuadra y cartabón','Escuadra · compás'][i]];check=among(s,['action'])}
 // Las listas de identificadores de instrumentos de dibujos nativos no son instrucciones de texto.
 actions=actions.filter(x=>!['ruler','axial','compass','square','triangle','guide','setSquare','set-square','cartabon','pencil','none'].includes(x));
 return {tool,context,where,actions,check,why}
}
const root=document.createElement('section');root.id='tx-compact';
const logo=cfg.logo,base=logo.replace(/teseracto\.svg$/,'');
root.innerHTML='<div class="tx-ui"><div class="tx-row"><div class="tx-brand"><img class="tx-logo" src="'+logo+'" alt="Academia Teseracto"><a class="tx-home" href="'+cfg.home+'">← Biblioteca</a></div><div class="tx-row"><a class="tx-link" href="'+base+'../instrumentos.html">Instrumentos</a><button id="tx-mode">Ver tutorial original</button></div></div><div id="tx-guidehead"><div class="tx-row" style="margin-top:12px"><div><p class="tx-label">Guía de ejecución · aprender por patrones</p><h1 id="tx-topic"></h1></div><label id="tx-casewrap" hidden><span class="tx-label">Ejercicio / variante</span><select id="tx-case"></select></label></div><div id="tx-shortcut" class="tx-tipbox" hidden></div><p class="tx-label" style="margin-top:12px">Memoriza solo este orden</p><nav id="tx-route" class="tx-route" aria-label="Guion de memoria"></nav></div></div><div id="tx-guide"><div class="tx-work"><article class="tx-instructions"><div class="tx-row"><span class="tx-badge" id="tx-count"></span><span class="tx-progress" id="tx-progress"></span></div><h2 id="tx-title"></h2><div id="tx-fields"></div><div class="tx-controls"><button id="tx-prev">← Anterior</button><button id="tx-next" class="tx-primary">Siguiente operación →</button></div><p class="tx-note" id="tx-status"></p><section style="margin-top:12px"><div class="tx-label">Técnica de la mano · con los instrumentos</div><div id="tx-tech"></div></section><details id="tx-theory"><summary>Por qué funciona (no necesitas memorizarlo como trazo)</summary><div id="tx-why"></div></details></article><section class="tx-drawarea"><div id="tx-canvas"></div><div class="tx-ui" style="margin-top:8px"><div class="tx-row"><div><div class="tx-label">Secuencia del bloque</div><b id="tx-block"></b></div><button id="tx-jump">Siguiente bloque ↠</button></div><ol id="tx-list" class="tx-steps"></ol><p class="tx-note">Cada operación actualiza la lámina. El salto de bloque es solo para repasar, no para aprender un trazo nuevo.</p></div></section></div><div class="tx-dock"><button id="tx-dprev">←</button><span class="tx-progress" id="tx-dstatus"></span><button id="tx-dnext" class="tx-primary">Siguiente →</button></div></div>';
document.body.prepend(root);
const $=id=>root.querySelector('#'+id),btn=(t,f)=>{let b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;return b};
let card=document.querySelector(cfg.canvas),placeholder=null,tangencia=cfg.key.includes('tangencias-dilatacion-contraccion');
if(cfg.canvas==='#viewer'&&card)card=card.closest('section.panel')||card;
if(!card){console.error('Teseracto: no encontramos la lámina',cfg.canvas);root.remove();return}
if(!tangencia){placeholder=document.createComment('Posición original de la lámina');card.before(placeholder);card.classList.add('tx-native')}
for(let e of source)if(!/(modal|dialog|overlay|lightbox)/i.test(e.id+' '+e.className)&&e.tagName!=='DIALOG')e.classList.add('tx-origin');
let guided=true,lastC=-1,lastI=-1;
const select=$('tx-case');cases.forEach((c,i)=>{let o=document.createElement('option');o.value=i;o.textContent=c.title;select.append(o)});$('tx-casewrap').hidden=cases.length===1;
const legendNote=document.createElement('p');legendNote.className='tx-instrument-legend';legendNote.innerHTML='<b>▰</b> Los instrumentos con cuerpo y nombre (morado) son ayudas de colocación: no se dibujan.';if($('tx-canvas'))$('tx-canvas').before(legendNote);
function mode(v){guided=v;document.body.classList.toggle('tx-guided',v);$('tx-guide').hidden=!v;$('tx-guidehead').hidden=!v;$('tx-mode').textContent=v?'Ver tutorial original':'Volver a guía de ejecución';if(!tangencia){if(v)$('tx-canvas').append(card);else placeholder.after(card)};if(v)refresh(true);requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))}
$('tx-mode').onclick=()=>mode(!guided);
function jump(c,i){bridge.set(c,i);refresh(true)}
select.onchange=()=>jump(+select.value,0);
const scMap={'ejercicios/dilatacion-lugar-de-centros.html':['dilatacion'],'ejercicios/apolonio-ccp-dilatacion.html':['ccp'],'ejercicios/inversion-cinco.html':['inv1','inv2','inv3','inv4','inv5'],'ejercicios/apolonio-cpp.html':[null,'cpp2','cpp3'],'ejercicios/inversion-cuatro/index.html':['triangulo','cuadrado','invneg','invarco']};
function fillField(label,values,type=''){if(!values.length)return;let box=document.createElement('div');box.className='tx-field '+type;let h=document.createElement('strong');h.textContent=label;box.append(h);if(values.length>1&&type==='tx-actionfield'){let ol=document.createElement('ol');values.forEach(t=>{let li=document.createElement('li');li.textContent=t;ol.append(li)});box.append(ol)}else values.forEach(t=>{let p=document.createElement('p');p.textContent=t;box.append(p)});$('tx-fields').append(box)}
function refresh(force=false){if(!guided)return;const [c,i]=bridge.state();if(!cases[c]?.steps[i])return;if(!force&&lastC===c&&lastI===i)return;
 const s=cases[c].steps[i],g=groups[c].findIndex(x=>i<x[0]),start=g?groups[c][g-1][0]:0,end=groups[c][g][0]-1,n=cases[c].steps.length,f=transform(s,c,i);lastC=c;lastI=i;
 $('tx-topic').textContent=cfg.title;select.value=c;
 const shortcut=scMap[cfg.key]?.[c];$('tx-shortcut').hidden=!shortcut;if(shortcut){$('tx-shortcut').innerHTML='';const a=document.createElement('a');a.href=base+'../atajos.html#'+shortcut;a.className='tx-link';a.textContent='Método recomendado: atajo geométrico comprobado →';$('tx-shortcut').append(a,document.createTextNode(' · Método equivalente con menos operaciones de construcción. Usa esta guía si quieres estudiar el método anterior completo.'))}
 $('tx-count').textContent='Bloque '+(g+1)+' / '+groups[c].length;$('tx-progress').textContent='Etapa '+(i+1)+' de '+n;$('tx-title').textContent=title(s);$('tx-block').textContent=groups[c][g][1];$('tx-status').textContent=i===n-1?'Has llegado al final. Comprueba la figura y repite sin mirar.':'Avanza únicamente cuando hayas realizado la operación en tu papel.';
 $('tx-route').replaceChildren(...groups[c].map((r,j)=>{let b=btn((j+1)+'. '+r[1],()=>jump(c,j?groups[c][j-1][0]:0));if(j<g)b.className='tx-done';if(j===g)b.setAttribute('aria-current','step');return b}));
 $('tx-list').replaceChildren(...cases[c].steps.slice(start,end+1).map((s,k)=>{let li=document.createElement('li'),b=btn(title(s),()=>jump(c,start+k));if(start+k===i)b.setAttribute('aria-current','step');li.append(b);return li}));
 $('tx-fields').replaceChildren();fillField('Instrumento',f.tool);fillField('Qué buscamos',f.context);fillField('Dónde colocarlo',f.where);fillField('Haz exactamente esto',f.actions,'tx-actionfield');
 if(cfg.key.includes('02_hexagono_regular')&&i>=3&&i<=7){let tip=i<=5?'Si el examen permite el cartabón, puedes sustituir los dos arcos para construir 60° por un trazo directo: apoya el vértice de 60° del cartabón en A₀, un lado de ese ángulo sobre p en el sentido que marca la guía, y dibuja por el otro canto hacia r′ hasta llegar a B₀. No necesitas marcar K₀ ni T₀. La equivalencia es exacta: el triángulo equilátero y ese vértice determinan 60°.':'Si se permite cartabón, sustituye los arcos del giro por su ángulo de 60°. Coloca el vértice de 60° en B₀, un lado sobre la prolongación de A₀B₀ en el sentido del movimiento y el otro hacia C₀ (según la figura); traza esa dirección y corta con compás abierto a A₀B₀. Así omites X₀ y su paralela.';fillField('Atajo si se permite el cartabón', [tip]);}
fillField('Comprueba / cuidado',f.check,'tx-check');
 $('tx-why').replaceChildren(...f.why.map(t=>{let p=document.createElement('p');p.textContent=t;return p}));$('tx-theory').hidden=!f.why.length;
 // No exigir una nueva receta en un paso puramente de reconocimiento; las instrucciones específicas siempre están a la vista.
 const keys=tools.detect([title(s),...f.actions,...f.where].join(' '),f.tool.join(' '));tools.render($('tx-tech'),keys);$('tx-tech').parentElement.hidden=!keys.length;
 for(let id of ['tx-prev','tx-dprev']){$(id).disabled=i===0;$(id).onclick=()=>jump(c,i-1)}
 for(let id of ['tx-next','tx-dnext']){$(id).disabled=i===n-1;$(id).onclick=()=>jump(c,i+1)}
 $('tx-dstatus').textContent=(i+1)+' / '+n;$('tx-jump').disabled=g===groups[c].length-1;$('tx-jump').onclick=()=>jump(c,end+1);
 if(tangencia){let img=document.querySelector(cfg.canvas);if(img){const copy=img.cloneNode(true);copy.removeAttribute('id');$('tx-canvas').replaceChildren(copy)}}
}
function fromHash(){const initial=location.hash.match(/^#caso=(\d+)$/);if(initial&&cases[+initial[1]-1])jump(+initial[1]-1,0)}
const initial=location.hash.match(/^#caso=(\d+)$/);if(initial&&cases[+initial[1]-1])bridge.set(+initial[1]-1,0);
mode(true);window.addEventListener('hashchange',fromHash);
let scheduled=false;new MutationObserver(recs=>{if(!guided||scheduled||!recs.some(r=>!root.contains(r.target)||card.contains(r.target)))return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;refresh()})}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true});
})();

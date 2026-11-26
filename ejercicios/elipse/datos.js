/* Construcciones originales de Teseracto, basadas en los contenidos de las páginas 3–7.
   Las coordenadas solo dibujan las relaciones geométricas; no son operaciones exigidas al alumno. */
(()=>{
'use strict';
const D=[], O=[0,0], pi=Math.PI, deg=x=>x*pi/180, v=(x,y)=>[x,y], add=(a,b)=>v(a[0]+b[0],a[1]+b[1]), sub=(a,b)=>v(a[0]-b[0],a[1]-b[1]), mul=(a,k)=>v(a[0]*k,a[1]*k), norm=a=>Math.hypot(...a), dist=(a,b)=>norm(sub(a,b)), unit=a=>mul(a,1/norm(a)), dot=(a,b)=>a[0]*b[0]+a[1]*b[1], perp=a=>v(-a[1],a[0]), mid=(a,b)=>mul(add(a,b),.5), polar=(a,r,t)=>add(a,[r*Math.cos(t),r*Math.sin(t)]), ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]), cross=(a,b)=>a[0]*b[1]-a[1]*b[0], foot=(p,a,b)=>add(a,mul(sub(b,a),dot(sub(p,a),sub(b,a))/dot(sub(b,a),sub(b,a)))), refl=(p,a,b)=>sub(mul(foot(p,a,b),2),p);
const inter=(a,b,c,d)=>add(a,mul(sub(b,a),cross(sub(c,a),sub(d,c))/cross(sub(b,a),sub(d,c))));
function cc(c,r,d,s){const L=dist(c,d),u=unit(sub(d,c)),x=(r*r-s*s+L*L)/(2*L),h=Math.sqrt(Math.max(0,r*r-x*x)),p=add(c,mul(u,x));return [add(p,mul(perp(u),h)),add(p,mul(perp(u),-h))]}
function lc(p,q,c,r){const h=foot(c,p,q),u=unit(sub(q,p)),t=Math.sqrt(Math.max(0,r*r-dist(c,h)**2));return [add(h,mul(u,t)),add(h,mul(u,-t))]}
const sh=(type,p,cls='aux',more={})=>({type,p,cls,...more});
const L=(p,q,cls='aux')=>sh('line',[p,q],cls), C=(p,r,cls='aux')=>sh('circle',[p,r],cls), P=(p,label='',cls='aux',dx=9,dy=-9)=>sh('point',p,cls,{label,dx,dy}), E=(c,p,q,cls='res')=>sh('ellipse',[c,p,q],cls), poly=(p,cls='aux')=>sh('poly',p,cls), txt=(p,label,cls='aux')=>sh('text',p,cls,{label}), arc=(c,r,t1,t2,cls='aux')=>poly(Array.from({length:42},(_,i)=>polar(c,r,t1+(t2-t1)*i/41)),cls), arcAt=(c,p,spread=26,cls='aux')=>arc(c,dist(c,p),ang(c,p)-deg(spread),ang(c,p)+deg(spread),cls),
 infinite=(p,q,h=290,cls='aux')=>L(add(p,mul(unit(sub(q,p)),-h)),add(p,mul(unit(sub(q,p)),h)),cls), perpLine=(p,dir,h=140,cls='aux')=>L(add(p,mul(unit(perp(dir)),-h)),add(p,mul(unit(perp(dir)),h)),cls),
 right=(p,u,w)=>{u=mul(unit(u),12);w=mul(unit(w),12);return poly([add(p,u),add(add(p,u),w),add(p,w)])};
const bisectorRytz=(p,r)=>perpLine(mid(p,r),sub(p,r),70);
const pointSet=(ps,cls='res')=>ps.map(p=>P(p,'',cls));
const axes=(a,b,focus=false,extra=0)=>{let ar=[L([-a-extra,0],[a+extra,0],'given'),L([0,-b-extra],[0,b+extra],'given'),P([-a,0],'A','given',-18,5),P([a,0],'B','given',8,5),P([0,b],'D','given',8,-10),P([0,-b],'C','given',8,16),P(O,'O','given',8,18)];if(focus){let c=Math.sqrt(a*a-b*b);ar.push(P([-c,0],'F','given',-12,19),P([c,0],'F′','given',-2,19))}return ar};
const ep=(a,b,t)=>v(a*Math.cos(t),b*Math.sin(t)), ecurve=(a,b,cls='res')=>E(O,[a,0],[0,b],cls);
const st=(title,tool,actions,check,shapes=[])=>({title,tool,actions,check,shapes});
const lesson=(group,id,title,page,goal,base,steps,quiz,practice)=>D.push({group,id,title,page,goal,base,steps,quiz,practice});
const a=185,b=120,c=Math.sqrt(a*a-b*b),F=[-c,0],Fp=[c,0],A=[-a,0],B=[a,0],U=[0,b],V=[0,-b];
const shape=(s)=>{const xy=p=>[380+p[0],235-p[1]],fmt=x=>Number(x.toFixed(2)), pt=p=>xy(p).map(fmt).join(','), safe=t=>String(t).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x])), cls=s.cls;
 if(s.type==='line'){let [p,q]=s.p.map(xy);return '<line class="shape '+cls+'" x1="'+fmt(p[0])+'" y1="'+fmt(p[1])+'" x2="'+fmt(q[0])+'" y2="'+fmt(q[1])+'"/>'}
 if(s.type==='circle'){let [p,r]=s.p,q=xy(p);return '<circle class="shape '+cls+'" cx="'+fmt(q[0])+'" cy="'+fmt(q[1])+'" r="'+fmt(r)+'"/>'}
 if(s.type==='ellipse'){let [o,p,q]=s.p;let arr=Array.from({length:181},(_,i)=>add(o,add(mul(p,Math.cos(i*pi/90)),mul(q,Math.sin(i*pi/90)))));return '<polyline class="shape '+cls+'" points="'+arr.map(pt).join(' ')+'"/>'}
 if(s.type==='poly')return '<polyline class="shape '+cls+'" points="'+s.p.map(pt).join(' ')+'"/>';
 if(s.type==='point'||s.type==='text'){let [x,y]=xy(s.p),label=s.label||'';return (s.type==='point'?'<circle class="point '+cls+'" cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="3.8"/>':'')+(label?'<text class="lab '+cls+'" x="'+fmt(x+(s.dx||0))+'" y="'+fmt(y+(s.dy||0))+'">'+safe(label)+'</text>':'')}
 return '';
};
window.ellipseShape=shape;
// 2. Definición y parámetros
{
 const T=ep(a,b,deg(52)), Q=foot(T,[a*a/c,-200],[a*a/c,200]), H=[0,c];const d=a*a/c;
 lesson('ejes','fundamentos','Elementos de una elipse',3,'Identifica qué es la elipse, sus ejes, focos, directrices, radios vectores y circunferencias auxiliares.',[...axes(a,b),ecurve(a,b,'given')],[
 st('Fija los ejes','Regla y escuadra',['Localiza el centro O, intersección de dos ejes perpendiculares.','El eje mayor AB mide 2a; el eje menor CD mide 2b. Los semiejes son OA y OD.'],'A, O, B están alineados y C, O, D están alineados; los ejes son perpendiculares.',[txt([-90,-25],'2a'),txt([10,65],'b')]),
 st('Localiza los focos','Compás',['Abre el compás con OA. Pincha en D y traza dos arcos que corten el eje mayor.','Marca F y F′ en los cortes. OF = OF′ = c; la distancia focal es 2c.'],'DF = DF′ = OA. Se cumple a² = b² + c².',[arcAt(U,F,18),arcAt(U,Fp,18),P(F,'F','res',-14,17),P(Fp,'F′','res',0,17)]),
 st('Comprueba los radios vectores','Regla y compás',['Elige P sobre la elipse. Une P con los dos focos.','Transporta FP y F′P consecutivamente sobre una recta y compara la suma con AB.'],'FP + F′P = AB = 2a en cualquier punto de la curva.',[P(T,'P','res'),L(F,T),L(Fp,T),txt([-300,-173],'FP + F′P = 2a','res')]),
 st('Reconoce las circunferencias y directrices','Regla y compás',['Circunferencia principal: centro O, radio OA; contiene los pies de las perpendiculares de los focos a las tangentes.','Circunferencias focales: centros F y F′, radio AB; contienen los simétricos del otro foco respecto de las tangentes.','Las directrices son perpendiculares al eje mayor. La excentricidad es la razón entre distancia al foco y distancia a su directriz, menor que 1.'],'No confundas radio a con 2a. La elipse tiene dos directrices y dos focos.',[C(O,a),L([d,-185],[d,185]),L([-d,-185],[-d,185]),txt([d+6,180],'d₂'),txt([-d-24,180],'d₁'),L(T,Q),P(Q,'Q'),arc(F,2*a,deg(-25),deg(25)),arc(Fp,2*a,deg(155),deg(205))]),
 st('Identifica diámetros conjugados','Regla',['Dos diámetros son conjugados si cada uno biseca las cuerdas paralelas al otro.','Dibuja una pareja no necesariamente perpendicular. Los ejes principales son un caso particular.'],'No todo par de diámetros que pase por O es conjugado.',[L(mul(ep(a,b,deg(35)),-1),ep(a,b,deg(35)),'res'),L(mul(ep(a,b,deg(125)),-1),ep(a,b,deg(125)),'res'),...[-.55,.55].map(t=>{let p=mul(ep(a,b,deg(125)),t),u=mul(ep(a,b,deg(35)),Math.sqrt(1-t*t));return L(sub(p,u),add(p,u))})])
 ],['¿Qué distancia permanece constante?',['FP + F′P','FP − F′P','OF + OD'],0,'La suma de los dos radios vectores es siempre 2a.'],'En una elipse de ejes 100 y 60 mm, localiza focos mediante arco desde D y dibuja tres pares de radios vectores.');
}
// 2.1: ejes conocidos -> diámetros conjugados
{
 const t=deg(32), p=ep(a,b,t),q=polar(O,a,t),r=polar(O,a,t+pi/2),k=ep(a,b,t+pi/2),m=polar(O,b,t+pi/2);
 lesson('ejes','conjugados','De ejes principales a diámetros conjugados',4,'Dada la elipse y la dirección de un diámetro, hallar su conjugado por afinidad con la circunferencia principal.',[...axes(a,b),ecurve(a,b,'given'),L(mul(unit(p),-235),mul(unit(p),235),'given')],[
 st('Construye el punto P','Regla y compás',['Por O, dibuja el diámetro en la dirección dada. Marca P donde corta la elipse.','Con centro O y radio OA, traza la circunferencia principal.'],'El diámetro dado pasa por O.',[P(p,'P'),C(O,a)]),
 st('Lleva P a la circunferencia','Escuadra y regla',['Por P, levanta una perpendicular al eje mayor hasta cortar la circunferencia en Q del mismo semiplano.','Une O con Q.'],'PQ es paralela al eje menor; Q está en la circunferencia.',[L(p,q),P(q,'Q'),L(O,q)]),
 st('Traza el diámetro perpendicular','Escuadra y regla',['Por O, traza la perpendicular a OQ.','Marca R donde esa recta corta la circunferencia principal.'],'OQ y OR forman 90°.',[L(mul(r,-1),r),right(O,q,r),P(r,'R', 'aux',-18,-8)]),
 st('Devuelve R a la elipse','Escuadra y regla',['Por R, traza una perpendicular al eje mayor.','Marca S en el corte con la elipse del mismo semiplano; une S con O y prolonga hasta el otro extremo.'],'Los dos diámetros son conjugados; en la elipse no tienen por qué ser perpendiculares.',[L(r,k),P(k,'S','res'),L(mul(p,-1),p,'res'),L(mul(k,-1),k,'res')])
 ],['¿En qué figura construyes primero los 90°?',['En cualquier elipse','En la circunferencia principal','En los focos'],1,'Una afinidad convierte diámetros perpendiculares de la circunferencia en conjugados de la elipse.'],'Dibuja ejes de 120 y 80 mm y construye el conjugado de un diámetro que forme un ángulo de 30° con el mayor.');
}
// Rytz
{
 const t=deg(39),p=ep(a,b,t),q=ep(a,b,t+pi/2),r=[q[1],-q[0]],m=mid(p,r),[u,w]=lc(p,r,m,dist(m,O));let x=Math.abs(u[1])<Math.abs(w[1])?u:w, y=x===u?w:u;
 lesson('ejes','rytz','De diámetros conjugados a ejes principales (Rytz)',4,'Recuperar el eje mayor y menor mediante un giro, un punto medio y una circunferencia.',[L(mul(p,-1),p,'given'),L(mul(q,-1),q,'given'),P(O,'O','given',8,18),P(p,'P','given'),P(q,'Q','given',-18,-6)],[
 st('Gira un semidiámetro 90°','Escuadra y compás',['Por O, traza una perpendicular a OQ.','Con compás abierto a OQ, lleva Q a R girando 90° en sentido horario, hacia el lado de P.'],'OR = OQ y OR es perpendicular a OQ.',[L(O,r),right(O,q,r),arc(O,norm(q),ang(O,r),ang(O,q)),P(r,'R')]),
 st('Une P y R; halla M','Regla y compás',['Une P con R y prolonga la recta.','Con centros P y R y una abertura mayor que la mitad de PR, dibuja arcos iguales; une sus cortes y marca M, el punto medio de PR.'],'MP = MR.',[infinite(p,r,205),...cc(p,dist(p,r)*.9,r,dist(p,r)*.9).flatMap(j=>[arcAt(p,j,18),arcAt(r,j,18)]),bisectorRytz(p,r),P(m,'M')]),
 st('Circunferencia de Rytz','Compás',['Pincha en M y abre hasta O.','Traza la circunferencia y marca X e Y en sus cortes con la recta PR.'],'MX = MY = MO.',[C(m,norm(m)),P(x,'X','aux',8,12),P(y,'Y','aux',8,-10)]),
 st('Construye las direcciones y longitudes','Regla y compás',['Une O con X y O con Y; prolonga ambas rectas. Son las direcciones de los ejes.','Abre el compás con PY y marca a ambos lados de O sobre OX. Abre con PX y marca a ambos lados sobre OY.'],'Las longitudes obtenidas son los semiejes; el mayor es PY en esta disposición.',[infinite(O,x,220),infinite(O,y,175),arcAt(O,A),arcAt(O,B),arcAt(O,U),arcAt(O,V),P(A,'A','res',-19,6),P(B,'B','res',8,6),P(U,'D','res'),P(V,'C','res',8,15)]),
 st('Traza y verifica la elipse','Regla, compás y plantilla',['Usa el método de afinidad con los ejes que acabas de hallar (siguiente apartado) para marcar puntos.','Une suavemente los puntos. Verifica que los extremos P y Q dados pertenecen a la curva.'],'Los ejes principales se cortan en O y son perpendiculares.',[L(A,B,'res'),L(V,U,'res'),ecurve(a,b)])
 ],['¿Qué radio tiene la circunferencia de Rytz?',['PR','MO','OP'],1,'La circunferencia tiene centro en M, punto medio de PR, y pasa por O.'],'Repite con otra pareja de diámetros conjugados. Usa una elipse conocida para comprobar los semiejes recuperados.');
}
// 2.2: puntos focales
{
 const mk=(h)=>{let ra=dist(A,[h,0]),rb=dist(B,[h,0]);let pp=cc(F,ra,Fp,rb);return {h,ra,rb,pp}};
 const trials=[mk(25),mk(78),mk(-48),mk(-108),mk(110),mk(-20)];
 lesson('trazado','puntos','Método por puntos (radios vectores)',5,'Dibujar la elipse utilizando la propiedad FP + F′P = 2a.',axes(a,b),[
 st('Halla los focos','Compás',['Abre el compás a OA. Pincha en D y corta el eje mayor a ambos lados de O.','Nombra los cortes F y F′.'],'DF = DF′ = OA.',[arcAt(U,F),arcAt(U,Fp),P(F,'F','aux',-10,20),P(Fp,'F′','aux',0,20)]),
 st('Elige un punto 1 en FF′','Regla',['Marca 1 entre F y F′ sobre el eje mayor.','Toma con el compás A–1 y después 1–B; no modifiques sus longitudes hasta usarlas.'],'A–1 + 1–B = AB.',[P([25,0],'1'),L(A,[25,0]),L([25,0],B)]),
 st('Cruza los arcos','Compás',['Desde F, traza arcos con abertura A–1.','Desde F′, traza arcos con abertura 1–B. Marca los dos cruces P₁ y P₂.'],'Cada cruce tiene como suma de distancias AB.',trials[0].pp.flatMap((p,i)=>[arcAt(F,p),arcAt(Fp,p),P(p,'P'+(i+1),'res') ])),
 st('Repite el patrón','Compás',['Elige varios puntos más entre los focos. Cada vez repite las dos aberturas y cruza arcos.','Intercambia las aberturas si necesitas más puntos simétricos. Marca los extremos de los ejes.'],'Cuantos más puntos repartidos alrededor del contorno, mejor.',trials.slice(1).flatMap(x=>[P([x.h,0]),...x.pp.flatMap(p=>[arcAt(F,p,11),arcAt(Fp,p,11),P(p,'','res')]) ])),
 st('Une con una curva suave','Plantilla de curvas o mano alzada controlada',['Une los puntos sin segmentos rectos, pasando por A, B, C y D.','Comprueba con compás un punto cualquiera.'],'Los extremos del eje menor están a distancia a de ambos focos.',[ecurve(a,b)])
 ],['¿Qué aberturas usas desde ambos focos?',['OA y OD','A–1 y 1–B','OF y OF′'],1,'Las aberturas son complementarias y suman AB.'],'Construye una elipse con AB=140 mm y CD=90 mm. Obtén al menos 12 puntos por arcos.');
}
// afinidad
{
 const angs=[35,55,75,105,125,145,215,235,255,285,305,325].map(deg);
 const pts=t=>{let q=polar(O,a,t),r=polar(O,b,t),p=[q[0],r[1]];return [q,r,p]};
 const trace=t=>{let [q,r,p]=pts(t);return [L(O,q),L(q,p),L(r,p),P(p,'','res')]};
 let [q,r,p]=pts(angs[0]);
 lesson('trazado','afinidad','Método por afinidad (dos circunferencias)',5,'Obtener puntos de la elipse cruzando perpendiculares y paralelas a los ejes.',axes(a,b),[
 st('Dibuja dos circunferencias','Compás',['Pincha en O y traza la circunferencia de radio OA.','Sin mover el centro, cambia la abertura a OD y traza la segunda.'],'Las dos circunferencias son concéntricas.',[C(O,a),C(O,b)]),
 st('Traza un radio común','Regla',['Traza una semirrecta que salga de O y corte ambas circunferencias.','Marca Q en la grande y R en la pequeña.'],'O, R y Q están alineados.',[L(O,q),P(q,'Q'),P(r,'R', 'aux',-18,12)]),
 st('Cruza vertical y horizontal','Escuadra y cartabón',['Por Q, traza una paralela al eje menor.','Por R, traza una paralela al eje mayor. El cruce es P, punto de la elipse.'],'P tiene la abscisa de Q y la altura de R.',[L(q,p),L(r,p),P(p,'P','res')]),
 st('Repite en todo el contorno','Regla y escuadras',['Traza otros radios comunes. Por cada corte exterior, paralela al eje menor; por cada corte interior, paralela al eje mayor.','Marca todos los cruces.'],'No intercambies las dos direcciones.',angs.slice(1).flatMap(trace)),
 st('Une y revisa','Plantilla de curvas',['Une los puntos con curva continua. Pasa exactamente por los cuatro extremos de los ejes.','Comprueba la simetría respecto a AB y CD.'],'No confundas la elipse con una circunferencia.',[ecurve(a,b)])
 ],['¿Qué línea trazas desde la circunferencia mayor?',['Paralela al eje mayor','Paralela al eje menor','Tangente a la circunferencia'],1,'La circunferencia mayor determina la coordenada horizontal del punto.'],'Construye una elipse con ejes 130 y 80 mm utilizando 12 radios comunes.');
}
// haces proyectivos
{
 const corner=[-a,b], f=t=>[-a+a*t,0], g=t=>[-a,b*t], rp=t=>inter(V,f(t),U,g(t)), ts=[.2,.4,.6,.8],reflects=p=>[p,[-p[0],p[1]],[p[0],-p[1]],[-p[0],-p[1]]];
 lesson('trazado','haces','Método por haces proyectivos',5,'Construir la elipse mediante dos familias de rectas desde los extremos del eje menor.',axes(a,b),[
 st('Completa el rectángulo auxiliar','Escuadra y cartabón',['Por A y B traza paralelas al eje menor; por C y D, paralelas al mayor.','Las cuatro rectas delimitan el rectángulo circunscrito.'],'A, B, C y D son los puntos medios de sus lados.',[poly([[-a,-b],[-a,b],[a,b],[a,-b],[-a,-b]])]),
 st('Divide AO y el lado A–esquina','Regla, compás y paralelas',['En AO, haz cinco partes iguales: usa una semirrecta auxiliar desde A, cinco marcas de compás y paralelas a la unión de la última marca con O.','Repite el reparto en A–esquina superior izquierda. Numera ambas series desde A.'],'Ambos segmentos tienen el mismo número de divisiones, no necesariamente de igual longitud entre sí.',[...ts.flatMap((t,i)=>[P(f(t),String(i+1),'aux',-4,16),P(g(t),String(i+1),'aux',-17,-3)])]),
 st('Cruza los haces correspondientes','Regla',['Une D con la marca 1 del lado vertical y C con la marca 1 de AO.','Marca su intersección. Repite con la misma numeración para cada par.'],'Solo unes marcas que tienen el mismo número.',ts.flatMap(t=>[L(U,g(t)),L(V,f(t)),P(rp(t),'','res')])),
 st('Refleja los puntos y dibuja','Escuadra, compás y plantilla',['Refleja los puntos obtenidos respecto de ambos ejes trasladando las distancias en perpendicular.','Une suavemente todos los puntos, incluidos A, B, C y D.'],'Los cuatro cuadrantes deben ser simétricos.',[...pointSet(ts.flatMap(t=>reflects(rp(t)))),ecurve(a,b)])
 ],['¿Qué dos marcas se emparejan?',['La primera y la última','Las que tienen el mismo número','Cualquier marca de las dos series'],1,'Los haces proyectivos se cruzan por parejas numeradas.'],'Construye un cuadrante con 6 divisiones y reproduce los otros tres mediante simetría.');
}
// card
{
 const positions=[deg(115),deg(140),deg(160),deg(38),deg(55),deg(75),deg(218),deg(240),deg(260),deg(300),deg(325),deg(345)];
 function card(t){let p=ep(a,b,t),u=[Math.cos(t),Math.sin(t)],one=sub(p,mul(u,b)),two=sub(p,mul(u,a));return {p,one,two}}
 let h=card(positions[1]),h2=card(positions[4]);
 lesson('trazado','tarjeta','Método de la tarjeta',5,'Encontrar puntos moviendo una tira con las dos longitudes de los semiejes marcadas.',axes(a,b),[
 st('Prepara la tarjeta','Una tira recta, regla y compás',['Marca en el borde recto un punto P.','A partir de P mide OD y marca 1; desde P mide OA y marca 2 en el mismo sentido.'],'P–1 = b y P–2 = a.',[L([-285,-175],[-285+a+20,-175]),P([-285,-175],'P'),P([-285+b,-175],'1'),P([-285+a,-175],'2'),txt([-285,-203],'Tarjeta')]),
 st('Coloca las dos marcas en los ejes','Tarjeta',['Mueve la tira hasta que la marca 1 toque el eje mayor AB y la marca 2 toque el eje menor CD.','Mantén las tres marcas alineadas; indica la posición P sobre el papel.'],'No cambies las marcas de la tarjeta.',[L(h.p,h.two),P(h.one,'1'),P(h.two,'2'),P(h.p,'P','res')]),
 st('Desliza y repite','Tarjeta',['Gira y desliza sin separar 1 de AB ni 2 de CD.','Señala nuevas posiciones de P en todas las zonas de la elipse.'], 'Las dos condiciones sobre los ejes se mantienen simultáneamente.',[L(h2.p,h2.two),P(h2.one,'1'),P(h2.two,'2'),P(h2.p,'P₂','res'),...pointSet(positions.map(t=>card(t).p))]),
 st('Une los puntos','Plantilla de curvas',['Añade los extremos de ambos ejes. Une los puntos con una línea continua y suave.'],'El resultado debe pasar por A, B, C, D.',[ecurve(a,b)])
 ],['¿Qué marca debe estar sobre el eje mayor?',['La 1, a distancia b de P','La 2, a distancia a de P','P'],0,'La marca más cercana a P recorre el eje mayor.'],'Recorta una tira; marca P–1=35 mm y P–2=60 mm; dibuja 12 puntos.');
}
// conjugate ellipse via affine mapping from circle
{
 const p=[177,0],q=[-45,110],r=[0,177], ts=[25,45,65,90,115,145,205,225,245,270,295,325].map(deg),
 pair=t=>{const w=polar(O,norm(p),t),h=[w[0],0],k=add(mul(p,Math.cos(t)),mul(q,Math.sin(t)));return {w,h,k}},z=pair(ts[1]);
 lesson('trazado','conjugados-trazado','Elipse por diámetros conjugados',5,'Construir una elipse a partir de dos semidiámetros conjugados no perpendiculares, usando afinidad.',[L(mul(p,-1),p,'given'),L(mul(q,-1),q,'given'),P(O,'O','given',7,16),P(p,'B','given'),P(mul(p,-1),'A','given',-18,6),P(q,'D','given'),P(mul(q,-1),'C','given',8,16)],[
 st('Construye la circunferencia de referencia','Compás y escuadra',['Dibuja la circunferencia con centro O y radio OB.','Levanta por O una perpendicular a AB. Marca R en la circunferencia del lado de D.'],'OR = OB y OR es perpendicular a AB.',[C(O,norm(p)),L(O,r),P(r,'R')]),
 st('Fija la dirección de afinidad','Regla',['Une R con D. Esa recta da la dirección de afinidad del círculo a la elipse.','El eje de afinidad es AB: sus puntos no se mueven.'],'R corresponde a D; A y B son dobles.',[L(r,q)]),
 st('Construye un punto por dos paralelas','Escuadras',['Elige W en la circunferencia; baja una perpendicular a AB y marca H.','Por H, traza una paralela a OD; por W, una paralela a RD. Marca su cruce P.'],'Las dos paralelas determinan un único P.',[P(z.w,'W'),L(z.w,z.h),P(z.h,'H'),L(z.h,z.k),L(z.w,z.k),P(z.k,'P','res')]),
 st('Repite con más puntos','Escuadra y cartabón',['Elige más W alrededor de la circunferencia. Repite las perpendiculares y las paralelas a OD y RD.','Refleja respecto de O para obtener los puntos opuestos.'],'Los diámetros OP y su opuesto quedan equilibrados por el centro.',ts.filter((_,i)=>i!==1).flatMap(t=>{let {w,h,k}=pair(t);return [L(w,h),L(h,k),L(w,k),P(k,'','res')]})),
 st('Traza la elipse','Plantilla de curvas',['Une suavemente los puntos. Verifica que pasa por los cuatro extremos de los conjugados.'],'No supongas que los diámetros dados son necesariamente los ejes mayor y menor.',[E(O,p,q)])
 ],['¿Qué relación une cada punto original y su afín?',['Rectas que pasan por O','Paralelas a RD','Perpendiculares a OD'],1,'RD fija la dirección de la transformación afín.'],'Dibuja dos diámetros conjugados de 100 y 70 mm con un ángulo oblicuo y construye una elipse.');
}
// projection
{
 const p=[170,0],q=[-53,115], box=[add(p,q),sub(q,p),mul(add(p,q),-1),sub(p,q),add(p,q)],X=t=>add(mul(p,Math.cos(t)),mul(q,Math.sin(t))), srcO=[-235,0], targetO=[115,0],sp=[78,0],sq=[0,78],tp=[125,0],tq=[-44,90], src=t=>add(srcO,add(mul(sp,Math.cos(t)),mul(sq,Math.sin(t)))), dst=t=>add(targetO,add(mul(tp,Math.cos(t)),mul(tq,Math.sin(t)))), corners=(o,p,q)=>[add(o,add(p,q)),add(o,sub(q,p)),sub(o,add(p,q)),add(o,sub(p,q)),add(o,add(p,q))], ts=[45,135,225,315].map(deg);
 lesson('trazado','proyeccion','Elipse como proyección de una circunferencia',5,'Método usado en diédrico y axonometría: trasladar puntos notables de una circunferencia a su paralelogramo proyectado.',[poly(corners(srcO,sp,sq),'given'),E(srcO,sp,sq,'given'),poly(corners(targetO,tp,tq),'given'),P(srcO,'O','given'),P(targetO,'O′','given')],[
 st('Construye las diagonales','Regla',['Dibuja el cuadrado que circunscribe la circunferencia y su imagen como paralelogramo.','Traza las diagonales en ambas figuras. Sus cruces dan O y O′.'],'En una proyección paralela, las diagonales siguen cortándose en los centros.',[L(corners(srcO,sp,sq)[0],corners(srcO,sp,sq)[2]),L(corners(srcO,sp,sq)[1],corners(srcO,sp,sq)[3]),L(corners(targetO,tp,tq)[0],corners(targetO,tp,tq)[2]),L(corners(targetO,tp,tq)[1],corners(targetO,tp,tq)[3])]),
 st('Traslada los cuatro puntos de tangencia','Regla y escuadra',['Une los puntos medios de lados opuestos del cuadrado y del paralelogramo.','Marca los cuatro contactos de la circunferencia y sus homólogos. Las dos rectas proyectadas son diámetros conjugados.'],'Los contactos son puntos medios en la proyección paralela.',[L(add(srcO,sp),sub(srcO,sp)),L(add(srcO,sq),sub(srcO,sq)),L(add(targetO,tp),sub(targetO,tp)),L(add(targetO,tq),sub(targetO,tq)),...pointSet([add(targetO,tp),sub(targetO,tp),add(targetO,tq),sub(targetO,tq)])]),
 st('Proyecta más puntos notables','Escuadra, regla y compás',['Localiza los cuatro cortes de la circunferencia con las diagonales.','Por cada corte, dibuja paralelas a los lados del cuadrado hasta los lados. Para transportar cada división: desde un vértice del lado homólogo traza una semirrecta auxiliar; con compás copia sobre ella la longitud del lado original y la distancia del vértice a la marca. Une el extremo copiado con el extremo del lado homólogo; por la marca, paralela a esa unión hasta cortar el lado homólogo.','Por las dos marcas trasladadas, traza paralelas a los lados homólogos en el paralelogramo. Su intersección es el punto de la elipse.'], 'El punto de imagen se encuentra sobre la diagonal homóloga.',ts.flatMap(t=>{let p=src(t),q=dst(t),u=add(targetO,mul(tp,Math.cos(t))),w=add(targetO,mul(tq,Math.sin(t)));return [P(p,'','aux'),L(p,[p[0],srcO[1]+78]),L(u,q),L(w,q),P(q,'','res')]})),
 st('Completa la curva','Plantilla de curvas',['Repite para más puntos y une los ocho (o más) puntos de imagen.','La elipse queda inscrita en el paralelogramo. Si la proyección es cónica general, usa las rectas hacia los puntos de fuga para trasladar cada punto: no tomes medios métricos del cuadrilátero como si fuese una afinidad.'],'El contorno toca los cuatro lados sin rebasarlos.',[E(targetO,tp,tq)])
 ],['En proyección paralela, los diámetros que unen los contactos opuestos son…',['Conjugados','Siempre perpendiculares','Rectas límite'],0,'Los ejes del cuadrado proyectados siguen siendo diámetros conjugados.'],'Representa un cuadrado de 80 mm y un paralelogramo oblicuo. Lleva al menos ocho puntos de la circunferencia al paralelogramo. Para perspectiva cónica emplea las fugas reales.');
}
// 2.3 Tangentes
const tangent=(a,b,t)=>({p:ep(a,b,t),d:[-a*Math.sin(t),b*Math.cos(t)]});
const bisector=(X,Y,h=160,cls='aux')=>perpLine(mid(X,Y),sub(X,Y),h,cls);
const bisArcs=(X,Y)=>cc(X,dist(X,Y)*.72,Y,dist(X,Y)*.72).flatMap(J=>[arcAt(X,J,12),arcAt(Y,J,12),P(J)]);
const tanLine=(T,d,h=160,cls='res')=>L(sub(T,mul(unit(d),h)),add(T,mul(unit(d),h)),cls);
{
 const aa=148,bb=96,ff=Math.sqrt(aa*aa-bb*bb),f=[-ff,0],fp=[ff,0],p=ep(aa,bb,deg(45)),x=add(f,mul(unit(sub(p,f)),2*aa)),m=mid(fp,x),d=perp(sub(x,fp));
 lesson('tangentes','en-punto','Tangente por un punto de la elipse',6,'Trazar la tangente y la normal en P a partir de los focos.',[...axes(aa,bb,true),ecurve(aa,bb,'given'),P(p,'P','given')],[
 st('Une P con los focos','Regla',['Une F con P y F′ con P.','Prolonga FP más allá de P.'],'Los dos radios vectores parten de los focos.',[L(f,p),L(fp,p),L(p,add(p,mul(unit(sub(p,f)),130)))]),
 st('Marca el simétrico del foco','Compás',['Copia la distancia F′P. Pincha en P y marca X en la prolongación de FP, más allá de P.','Une X con F′.'],'PX = PF′; por tanto FX = 2a.',[arcAt(p,x,35),P(x,'X'),L(fp,x)]),
 st('Traza la bisectriz exterior (tangente)','Regla, compás y escuadra',['Construye la mediatriz de F′X con arcos de igual apertura desde ambos extremos.','Une los cortes de los arcos. La recta obtenida pasa por P: es t.'],'En el punto P, t biseca el ángulo exterior entre los radios vectores.',[...bisArcs(fp,x),bisector(fp,x,145,'res'),txt(add(p,mul(unit(d),-130)),'t','res')]),
 st('Traza la normal','Escuadra',['Por P, traza la perpendicular a t.','Comprueba que la normal biseca el ángulo interior entre PF y PF′.'],'Tangente y normal forman 90° en P.',[tanLine(p,sub(x,fp),94),right(p,d,sub(x,fp)),txt(add(p,mul(unit(sub(x,fp)),65)),'n','aux')])
 ],['¿Cuál de las bisectrices es la tangente?',['La interior','La exterior','La del eje mayor'],1,'La normal es la bisectriz interior; la tangente es perpendicular a ella.'],'Elige un punto en el otro cuadrante y repite la construcción.');
}
{
 const aa=132,bb=86,ff=Math.sqrt(aa*aa-bb*bb),f=[-ff,0],fp=[ff,0],p=[213,52],xs=cc(f,2*aa,p,dist(p,fp)),contact=x=>inter(f,x,mid(fp,x),add(mid(fp,x),perp(sub(x,fp)))),ts=xs.map(contact);
 lesson('tangentes','exterior','Tangentes desde un punto exterior',6,'Hallar las dos rectas tangentes y sus puntos de contacto usando la circunferencia focal.',[...axes(aa,bb,true),ecurve(aa,bb,'given'),P(p,'P','given',9,5)],[
 st('Traza la circunferencia focal','Compás',['Abre el compás con AB = 2a.','Pincha en F y describe la circunferencia focal (en la lámina basta con los arcos necesarios).'],'Radio de la focal: AB, no OA.',xs.flatMap(x=>[arcAt(f,x,24)])),
 st('Cruza con el círculo de centro P','Compás',['Abre el compás con PF′; pincha en P.','Traza los arcos que cortan la circunferencia focal. Etiqueta X₁ y X₂.'],'PX₁ = PX₂ = PF′.',[C(p,dist(p,fp)),...xs.map((x,i)=>P(x,'X'+(i+1),'aux',8,-10))]),
 st('Construye las dos mediatrices','Regla y compás',['Une F′ con X₁ y con X₂.','Desde cada pareja de extremos dibuja arcos iguales y une sus cruces para construir las mediatrices.','Las mediatrices son t₁ y t₂ y pasan por P.'], 'Cada mediatriz contiene P, equidistante de F′ y Xᵢ.',xs.flatMap((x,i)=>[L(fp,x),...bisArcs(fp,x),tanLine(p,sub(ts[i],p),160,'res')])),
 st('Marca los contactos','Regla',['Une F con X₁ y con X₂.','Cada recta corta su tangente en T₁ o T₂. Repasa solo las tangentes y los contactos.'],'Hay dos tangentes distintas cuando P es exterior, salvo casos degenerados.',xs.flatMap((x,i)=>[L(f,x),P(ts[i],'T'+(i+1),'res',10,-8)]))
 ],['¿Dónde está el centro de la segunda circunferencia auxiliar?',['En O','En F′','En P'],2,'Su radio es PF′, porque P es equidistante del foco y su simétrico.'],'Sitúa un punto exterior diferente y determina las dos tangentes.');
}
{
 const aa=135,bb=88,ff=Math.sqrt(aa*aa-bb*bb),f=[-ff,0],fp=[ff,0],d=unit([1,.38]),n=perp(d),xs=lc(fp,add(fp,n),f,2*aa),ts=xs.map(x=>inter(f,x,mid(fp,x),add(mid(fp,x),d)));
 lesson('tangentes','direccion','Tangentes dada su dirección',6,'Construir las dos tangentes a la elipse paralelas a una recta de dirección dada.',[...axes(aa,bb,true),ecurve(aa,bb,'given'),tanLine([-70,169],d,65,'given'),txt([-147,182],'dirección','given')],[
 st('Fija la circunferencia focal','Compás',['Toma AB con el compás. Pincha en F y traza arcos de radio AB.'],'La focal contiene los simétricos de F′ respecto a todas las tangentes.',xs.flatMap(x=>[arcAt(f,x,22)])),
 st('Perpendicular a la dirección por F′','Escuadra y regla',['Coloca la escuadra perpendicular a la dirección dada.','Deslízala hasta F′ y traza esa perpendicular. Corta los arcos focales en X₁, X₂.'],'F′X₁ y F′X₂ son perpendiculares a la dirección pedida.',[L(xs[0],xs[1]),...xs.map((x,i)=>P(x,'X'+(i+1)))]),
 st('Halla las dos tangentes','Compás y regla',['Construye las mediatrices de F′X₁ y F′X₂.','Estas son las dos tangentes, paralelas a la dirección dada.'],'Las mediatrices son paralelas entre sí.',xs.flatMap((x,i)=>[...bisArcs(fp,x),tanLine(ts[i],d,173,'res')])),
 st('Localiza los puntos de contacto','Regla',['Une F con X₁ y F con X₂; las intersecciones con las tangentes dan T₁ y T₂.','Comprueba el paralelismo con la dirección inicial.'],'T₁ y T₂ quedan en extremos opuestos de un diámetro.',xs.flatMap((x,i)=>[L(f,x),P(ts[i],'T'+(i+1),'res')]))
 ],['¿Qué recta sirve para encontrar los dos simétricos del foco?',['Una perpendicular por F′','El eje menor','Una paralela por F'],0,'La recta que une un punto con su simétrico es perpendicular al espejo.'],'Repite con una dirección horizontal y luego con una inclinada 45°.');
}
// Construcción de ejes a partir de focos y 2a
function fromFoci(f,g,aa,suffix=''){
 let o=mid(f,g),u=unit(sub(g,f)),n=perp(u),c=dist(f,g)/2,bb=Math.sqrt(aa*aa-c*c),A=sub(o,mul(u,aa)),B=add(o,mul(u,aa)),D=add(o,mul(n,bb)),C0=sub(o,mul(n,bb));
 return {o,u,n,c,bb,A,B,D,C:C0,major:[L(A,B,'res'),P(o,'O'+suffix,'res',8,14),P(A,'A'+suffix,'res',-18,12),P(B,'B'+suffix,'res',8,8)],minor:[L(C0,D,'res'),arcAt(f,D,20),arcAt(f,C0,20),P(D,'D'+suffix,'res'),P(C0,'C'+suffix,'res',8,15)],curve:E(o,mul(u,aa),mul(n,bb))};
}
const reflection=(f,T,d,label='X',footLabel='H')=>{let h=foot(f,T,add(T,d)),x=refl(f,T,add(T,d));return {x,sh:[L(f,x),right(h,d,sub(f,h)),P(h,footLabel,'aux',8,15),arcAt(h,x,22),P(x,label,'aux')]}};
const scaleSeg=(len,y,label,x=-320)=>[L([x,y],[x+len,y],'given'),P([x,y],'','given'),P([x+len,y],'','given'),txt([x+len/2-16,y+11],label,'given')];
const ea=112,eb=75,ec=Math.sqrt(ea*ea-eb*eb),ef=[-ec,0],eg=[ec,0];
{
 const z=tangent(ea,eb,deg(140)),p=z.p,d=z.d,rr=reflection(ef,p,d,'F*'),x=rr.x,sol=fromFoci(ef,eg,ea);
 lesson('tangentes','ejes-t-punto','Hallar ejes: tangente, contacto, un foco y eje mayor',6,'Recuperar el foco desconocido a partir del simétrico del conocido y la longitud 2a.',[tanLine(p,d,175,'given'),P(p,'T','given'),P(ef,'F','given'),...scaleSeg(2*ea,190,'2a')],[
 st('Refleja el foco en la tangente','Escuadra y compás',['Por F, levanta una perpendicular a t. Marca H en la tangente.','Pincha en H con abertura HF y lleva la distancia al lado opuesto. Obtén F*.'],'HF = HF* y FF* es perpendicular a t.',rr.sh),
 st('Localiza el foco F′','Regla y compás',['Une F* con T y prolonga esa recta más allá de T.','Abre el compás con la longitud dada 2a, pincha en F* y corta la semirrecta F*T en F′.'],'F*T + TF′ = 2a; como F*T = FT, se cumple la propiedad focal.',[L(x,eg),arcAt(x,eg),P(eg,'F′','res')]),
 st('Halla el eje mayor','Regla y compás',['Une F y F′. Construye la mediatriz con arcos iguales y marca O en la intersección.','Divide el segmento 2a por la mitad (mediatriz). Con abertura a y centro O corta la recta focal a ambos lados: A y B.'],'OF = OF′; OA = OB = a.',[...bisArcs(ef,eg),...sol.major,arcAt(sol.o,sol.A,15),arcAt(sol.o,sol.B,15)]),
 st('Halla el eje menor','Escuadra y compás',['Por O, dibuja la perpendicular a AB.','Con centro F y radio OA, corta esta perpendicular en C y D.'],'FC = FD = a y CD es perpendicular a AB.',sol.minor),
 st('Traza y comprueba','Compás y plantilla',['Dibuja la elipse por afinidad o por puntos con los ejes obtenidos.','Comprueba que T está en la elipse y que la tangente dada es perpendicular a FF*.'],'La tangencia se produce en el T dado.',[sol.curve])
 ],['¿Dónde se encuentra F′?',['En la prolongación de F*T más allá de T','En el eje menor','En la tangente'],0,'La reflexión convierte la suma de distancias focales en una longitud recta de valor 2a.'],'Dibuja una tangente, un contacto T y un foco F fuera de ella. Elige un 2a mayor que FT y construye los ejes.');
}
{
 const z=tangent(ea,eb,deg(138)),p=z.p,d=z.d,rr=reflection(ef,p,d,'F*'),x=rr.x,candidates=cc(ef,2*ec,x,2*ea),sols=candidates.map((f,i)=>fromFoci(ef,f,ea,i===0?'₁':'₂'));
 lesson('tangentes','ejes-t-distancia','Hallar ejes: tangente, foco, 2a y distancia focal',6,'Construir los posibles focos F′ con dos arcos y recuperar los ejes de cada elipse.',[tanLine(p,d,180,'given'),P(ef,'F','given'),...scaleSeg(2*ea,188,'2a'),...scaleSeg(2*ec,158,'2c')],[
 st('Refleja F respecto de t','Escuadra y compás',['Traza la perpendicular a t por F; marca H.','Con centro H y radio HF, obtén F* al otro lado de t.'],'FF* es perpendicular a t y H es el punto medio.',rr.sh),
 st('Cruza los dos arcos','Compás',['Desde F* abre 2a y describe un arco.','Desde F abre la distancia focal dada 2c y corta el primer arco.','Nombra las intersecciones F′₁ y F′₂ si existen.'],'Cada foco candidato dista 2a de F* y 2c de F.',candidates.flatMap((q,i)=>[arcAt(x,q,24),arcAt(ef,q,26),P(q,'F′'+(i+1),'res',8,9)])),
 st('Construye los ejes de una solución','Regla, compás y escuadra',['Une F con F′₁; traza la mediatriz para obtener O₁.','Con radio a (mitad de 2a), corta la recta focal a ambos lados de O₁.','Por O₁ traza la perpendicular a esa recta; con radio a y centro F, córtala en los extremos del eje menor.'],'La distancia focal debe ser menor que 2a.',[...sols[0].major,...sols[0].minor]),
 st('Repite con el segundo foco','Regla, compás y escuadra',['Si hay otro corte F′₂, repite: punto medio de FF′₂; eje mayor con radio a; eje menor perpendicular y arcos desde F.','Comprueba las dos soluciones dibujando sus elipses y localizando el contacto mediante F*F′ᵢ.'],'Puede haber dos soluciones, una o ninguna; descarta focos coincidentes y casos degenerados cuando se pide elipse no circular.',[...sols[1].major,...sols[1].minor,...sols.map(s=>s.curve),...candidates.map(f=>L(x,f))])
 ],['¿Qué radio corresponde al arco con centro F?',['2a','a','2c'],2,'El foco desconocido está a la distancia focal 2c del foco F.'],'Repite con dos distancias focales distintas. Comprueba qué ocurre si los dos arcos no se cortan.');
}
{
 const z=tangent(ea,eb,deg(30)),z2=tangent(ea,eb,deg(240)),r1=reflection(ef,z.p,z.d,'F₁*','H₁'),r2=reflection(ef,z2.p,z2.d,'F₂*','H₂'),xs=cc(r1.x,2*ea,r2.x,2*ea),valid=xs.filter(x=>dist(ef,x)<2*ea&&dist(ef,x)>1),sols=valid.map((x,i)=>fromFoci(ef,x,ea,i===0?'₁':'₂'));
 lesson('tangentes','ejes-dos-tangentes','Hallar ejes: dos tangentes, foco y eje mayor',6,'Encontrar el segundo foco mediante los simétricos del foco conocido respecto de ambas tangentes.',[tanLine(z.p,z.d,165,'given'),tanLine(z2.p,z2.d,165,'given'),P(ef,'F','given'),...scaleSeg(2*ea,195,'2a'),txt(add(z.p,mul(unit(z.d),105)),'t₁','given'),txt(add(z2.p,mul(unit(z2.d),105)),'t₂','given')],[
 st('Refleja el foco en t₁','Escuadra, compás',['Desde F, dibuja la perpendicular a t₁ hasta H₁.','Lleva HF al otro lado con el compás y marca F₁*.'],'La tangente t₁ es mediatriz del segmento FF₁*.',r1.sh),
 st('Refleja el foco en t₂','Escuadra, compás',['Repite la perpendicular y el transporte de la distancia respecto de t₂.','Marca F₂*.'],'La tangente t₂ es mediatriz del segmento FF₂*.',r2.sh),
 st('Cruza dos arcos de radio 2a','Compás',['Pincha en F₁* con abertura 2a y traza un arco.','Sin cambiar abertura, repite desde F₂*. Los cruces son candidatos a F′.','Verifica que FF′ es menor que 2a. Descarta los casos degenerados.'],'Para cada foco válido, las distancias a ambos simétricos son 2a.',xs.flatMap((x,i)=>[arcAt(r1.x,x,16),arcAt(r2.x,x,16),P(x,'F′'+(i+1),valid.includes(x)?'res':'aux',8,10)])),
 st('Recupera el eje mayor y menor','Regla, compás y escuadra',['Une F con cada candidato válido y marca su punto medio O.','Con centro O y abertura a, marca los dos extremos del eje mayor.','Traza la perpendicular por O; con centro F y radio a, marca los dos extremos del menor.'],'Cada elipse queda definida por sus focos y 2a.',sols.flatMap(s=>[...s.major,...s.minor])),
 st('Traza las elipses y verifica','Plantilla y regla',['Dibuja las elipses por puntos. Une cada F′ con F₁* y F₂* para localizar los contactos en t₁ y t₂.','Verifica los segmentos reflejados y que las dos rectas tocan sin cortar la curva.'],'Si hay dos focos válidos, hay dos elipses posibles.',sols.map(s=>s.curve))
 ],['¿Qué radios deben tener los dos arcos desde F₁* y F₂*?',['Ambos 2a','Uno a y otro 2c','Ambos 2c'],0,'Cada tangencia convierte la suma de distancias focales en 2a.'],'Cambia la orientación de las dos tangentes y repite; compara cuántas soluciones aparecen.');
}
// 2.4 Intersección recta–elipse mediante afinidad
const ia=174,ib=112,iA=[-ia,0],iB=[ia,0],iD=[0,ib],iC=[0,-ib],iD1=[0,ia];
const mapDown=q=>[q[0],q[1]*ib/ia], radial=q=>mul(q,ib/ia);
const returnPoints=qs=>qs.flatMap((q,i)=>{let p=mapDown(q),r=radial(q);return [L(O,q),P(r,''),L(r,p),L(q,p),P(p,String(i+1),'res',9,i===0?-10:15)]});
{
 const X=[-72,0],M=[25,ib],Mp=[25,ia],qs=lc(X,Mp,O,ia),q=qs[0],r=qs[1];
 lesson('interseccion','oblicua','Intersección con una recta oblicua',7,'Transformar una recta oblicua en la circunferencia principal y devolver sus cortes a la elipse.',[...axes(ia,ib),ecurve(ia,ib,'given'),infinite(X,M,205,'given'),txt([-140,-106],'r','given')],[
 st('Dibuja las dos circunferencias','Compás',['Con centro O y radio OA, dibuja la circunferencia principal.','Con centro O y radio OD, dibuja la circunferencia menor.'],'La afinidad de la elipse a la circunferencia mantiene fijo el eje mayor.',[C(O,ia),C(O,ib),P(iD1,'D′')]),
 st('Localiza X y transforma M','Regla y escuadras',['Marca X donde r corta el eje mayor. Es un punto doble.','Por D, dibuja una paralela a AB que corte r en M.','Por M, levanta una perpendicular a AB; por D′ (extremo superior del círculo grande), paralela a AB. El cruce es M′.'],'M y M′ tienen la misma abscisa; X no cambia.',[P(X,'X'),L(iD,M),P(M,'M'),L(M,Mp),L(iD1,Mp),P(Mp,'M′')]),
 st('Dibuja r′ y localiza los cortes','Regla',['Une X con M′ y prolonga: queda la recta afín r′.','Marca 1′ y 2′ donde r′ corta la circunferencia principal.'],'No uses directamente los cortes de r con la circunferencia.',[infinite(X,Mp,220),...qs.map((p,i)=>P(p,(i+1)+'′','aux',8,-8)),txt(add(X,mul(unit(sub(Mp,X)),200)),'r′')]),
 st('Devuelve los dos puntos a r','Regla y escuadra',['Por 1′ y 2′, dibuja paralelas al eje menor hasta cortar r. Nombra los cortes 1 y 2.','Para comprobar, une O con 1′ y 2′; en el corte con el círculo menor traza una paralela a AB. Esa paralela pasa por el punto correspondiente.'],'Los puntos 1 y 2 están simultáneamente sobre la elipse y r.',returnPoints(qs))
 ],['¿Qué punto permanece fijo al transformar r?',['El corte con la circunferencia','X, el corte con el eje mayor','M'],1,'El eje mayor es el eje de afinidad; todos sus puntos son dobles.'],'Dibuja una secante oblicua nueva que corte el eje mayor a la derecha de O; halla sus dos intersecciones.');
}
{
 const x=-73,qs=lc([x,0],[x,100],O,ia);
 lesson('interseccion','vertical','Intersección con recta perpendicular al eje mayor',7,'Cuando r es paralela al eje menor, r′ y r coinciden como rectas; se transforman los puntos y no la recta.',[...axes(ia,ib),ecurve(ia,ib,'given'),L([x,-210],[x,210],'given'),txt([x-18,201],'r','given')],[
 st('Construye las dos circunferencias','Compás',['Centro O, radio OA para la principal.','Mismo centro y radio OD para la menor.'],'Son concéntricas.',[C(O,ia),C(O,ib)]),
 st('Marca los cortes con la principal','Regla',['Prolonga la vertical r hasta cortar la circunferencia principal.','Marca 1′ y 2′.'],'Como la dirección de afinidad es vertical, r′ coincide con r.',qs.map((q,i)=>P(q,(i+1)+'′','aux',-24,-8))),
 st('Utiliza la circunferencia menor','Regla y escuadra',['Une O con 1′ y con 2′. Marca sus cortes del mismo lado con la circunferencia menor.','Desde esos cortes traza paralelas al eje mayor hasta r.'],'Las intersecciones 1 y 2 son simétricas respecto al eje mayor.',returnPoints(qs)),
 st('Comprueba la solución','Observación y compás',['Repasa 1 y 2. Mide su distancia perpendicular al eje mayor: debe ser igual.','Si la recta pasa por un extremo del eje mayor, hay un solo punto de tangencia; si queda fuera, ninguno.'],'Se resuelve sin medir coordenadas numéricas.',pointSet(qs.map(mapDown)))
 ],['¿Dónde está r′ en este caso?',['Sobre r','Es perpendicular a r','Sobre el eje mayor'],0,'Una recta que sigue la dirección de afinidad se transforma en sí misma.'],'Repite con r a la derecha del centro; después coloca r fuera del círculo principal.');
}
{
 const y=45,yp=y*ia/ib,H=[0,y],Hp=[0,yp],K=[ia,ib],R=[yp,y],qs=lc([0,yp],[100,yp],O,ia);
 lesson('interseccion','horizontal','Intersección con recta paralela al eje mayor',7,'Transformar la altura de r por semejanza para hallar una paralela r′ en la circunferencia.',[...axes(ia,ib),ecurve(ia,ib,'given'),L([-270,y],[270,y],'given'),txt([-265,y+8],'r','given')],[
 st('Construye la circunferencia principal','Compás',['Con centro O y radio OA, traza la circunferencia principal.','Marca H en el corte de r con el eje menor.'],'La dirección de afinidad es la del eje menor.',[C(O,ia),P(H,'H')]),
 st('Construye la altura afín por semejanza','Regla, escuadra y compás',['Por B, levanta una perpendicular a AB; por D, dibuja una paralela a AB. El cruce es K.','Une O con K. La horizontal por H corta OK en R.','Con compás abierto HR, pincha en O y transporta esa abertura al eje menor por el mismo lado de H; obtienes H′.'],'OH′ es la altura transformada. OH′/OH = OA/OD.',[L(iB,K),L(iD,K),P(K,'K'),L(O,K),L(H,R),P(R,'R'),arcAt(O,Hp,22),P(Hp,'H′')]),
 st('Traza r′ y localiza 1′ y 2′','Escuadra y regla',['Por H′, traza una paralela al eje mayor: r′.','Marca 1′ y 2′ donde cruza la circunferencia principal.'],'r y r′ son paralelas.',[L([-270,yp],[270,yp]),txt([-265,yp+7],'r′'),...qs.map((q,i)=>P(q,(i+1)+'′','aux',-3,-8))]),
 st('Devuelve los puntos a la elipse','Escuadra y regla',['Desde cada corte 1′ y 2′ baja una perpendicular al eje mayor hasta cortar r.','Marca 1 y 2 y comprueba que son simétricos respecto del eje menor.'],'Los puntos 1 y 2 quedan sobre r y sobre la elipse.',qs.flatMap((q,i)=>[L(q,mapDown(q)),P(mapDown(q),String(i+1),'res',8,15)]))
 ],['¿Qué cambia al transformar r?',['La dirección','Solo la altura respecto a AB','Los focos'],1,'El eje mayor permanece fijo y su dirección se conserva.'],'Elige otra horizontal por debajo de AB y resuelve. Prueba también con la horizontal por D: habrá un solo contacto.');
}

function bounds(d){
 let xmin=0,xmax=760,ymin=0,ymax=470;
 const take=(p,delta=0)=>{let x=380+p[0],y=235-p[1];xmin=Math.min(xmin,x-delta-22);xmax=Math.max(xmax,x+delta+40);ymin=Math.min(ymin,y-delta-20);ymax=Math.max(ymax,y+delta+24)};
 for(let s of [...d.base,...d.steps.flatMap(x=>x.shapes)]){
  if(s.type==='line'||s.type==='poly')s.p.forEach(x=>take(x));
  else if(s.type==='point'||s.type==='text')take(s.p);
  else if(s.type==='circle')take(s.p[0],s.p[1]);
  else if(s.type==='ellipse'){let [o,p,q]=s.p;for(let x of [0,pi/4,pi/2,pi*3/4,pi,pi*5/4,pi*3/2,pi*7/4])take(add(o,add(mul(p,Math.cos(x)),mul(q,Math.sin(x)))));}
 }
 return [Math.floor(xmin),Math.floor(ymin),Math.ceil(xmax-xmin),Math.ceil(ymax-ymin)]
}
for(let d of D)d.view=bounds(d);
window.ELLIPSE=D;
})();

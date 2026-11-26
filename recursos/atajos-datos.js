/* Alternativas geométricas exactas, con datos de las láminas existentes.
   Las coordenadas se usan solo para dibujar y verificar; nunca para pedir cálculos al alumno. */
(()=>{
'use strict';
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],len=a=>Math.hypot(...a),dist=(a,b)=>len(sub(a,b)),unit=a=>mul(a,1/len(a)),rot=a=>[-a[1],a[0]],mid=(a,b)=>mul(add(a,b),.5),foot=(p,a,b)=>add(a,mul(sub(b,a),dot(sub(p,a),sub(b,a))/dot(sub(b,a),sub(b,a)))),inter=(a,u,b,v)=>add(a,mul(u,cross(sub(b,a),v)/cross(u,v))),polar=(o,r,t)=>add(o,[r*Math.cos(t),r*Math.sin(t)]),arg=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const P=(p,label='',cls='aux',dx=7,dy=-7)=>({type:'point',p,label,cls,dx,dy}),L=(a,b,cls='aux')=>({type:'line',p:[a,b],cls}),C=(o,r,cls='aux')=>({type:'circle',p:[o,r],cls}),arc=(o,r,t0,t1,cls='aux')=>({type:'poly',p:Array.from({length:41},(_,i)=>polar(o,r,t0+(t1-t0)*i/40)),cls}),arcAt=(o,p,degrees=17,cls='aux')=>arc(o,dist(o,p),arg(o,p)-degrees*Math.PI/180,arg(o,p)+degrees*Math.PI/180,cls),ext=(a,b,t=.2,cls='aux')=>L(add(a,mul(sub(b,a),-t)),add(b,mul(sub(b,a),t)),cls),around=(p,d,h,cls='aux')=>L(add(p,mul(unit(d),-h)),add(p,mul(unit(d),h)),cls);
const cc=(o,r,p,s)=>{let d=dist(o,p),u=unit(sub(p,o)),x=(r*r-s*s+d*d)/(2*d),h=Math.sqrt(Math.max(0,r*r-x*x)),m=add(o,mul(u,x));return [add(m,mul(rot(u),h)),add(m,mul(rot(u),-h))]};
const inv=(o,k,x)=>add(o,mul(sub(x,o),k/dot(sub(x,o),sub(x,o))));
const near=(a,b,eps=1e-6)=>Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b));
const eqpt=(a,b)=>dist(a,b)<1e-5;
const assert=(b,msg)=>{if(!b)throw Error('Verificación geométrica: '+msg)};
const D=[],V=[];
function make(id,title,old,source,goal,base,proof,check){
 let steps=[],groups=[],verified=[];const d={id,title,old,source,goal,base,proof,check,steps,groups,verified};D.push(d);
 d.group=t=>{groups.push(t);return d};d.step=(title,tool,actions,shapes=[],checks='')=>{steps.push({group:groups.length-1,title,tool,actions:[].concat(actions),shapes,check:checks});return d};
 d.verify=(label,b)=>{assert(b,id+' '+label);verified.push(label);V.push({id,label,ok:b})};return d
}
function middle(d,A,B,an,bn,mn='M'){
 let r=dist(A,B)*.72,[U,V]=cc(A,r,B,r),M=mid(A,B);
 d.step('Arcos desde '+an,'Compás',['Abre el compás un poco más de la mitad de '+an+bn+' (sin llegar a la longitud completa si no cabe). Punta seca en '+an+'. Traza un arco a cada lado del segmento.'],[arcAt(A,U),arcAt(A,V)]);
 d.step('Arcos desde '+bn,'Compás',['Sin cambiar la abertura, pincha en '+bn+'. Traza dos arcos que corten los anteriores. Marca las dos intersecciones U y V.'],[arcAt(B,U),arcAt(B,V),P(U),P(V)]);
 d.step('Mediatriz y punto medio','Regla',['Apoya el canto exactamente en ambos cruces de los arcos; únelos. Señala '+mn+' donde esa recta corta '+an+bn+'.'],[ext(U,V,.06),P(M,mn)],mn+an+' = '+mn+bn+'.');return {M,U,V}
}
function reciprocal(d,O,A,Ap,X,xn,yn,shared=null){
 let a=dist(O,A),b=dist(O,Ap),sgn=dot(sub(A,O),sub(Ap,O))>0?1:-1,k=sgn*a*b,dr=unit(sub(X,O)),Y=inv(O,k,X);
 let U=A,un='A';if(Math.abs(cross(unit(sub(A,O)),dr))<.40){U=add(O,mul(rot(dr),a));un='J';d.step('Prepara una dirección auxiliar','Escuadra, cartabón y compás',['Regla por O y '+xn+': traza O'+xn+'. Apoya un cateto de la escuadra sobre esa recta. Por O, traza con el otro una perpendicular. Abre el compás a OA, pincha en O y corta esa perpendicular en J.'],[L(O,X),around(O,rot(dr),a*1.10),arcAt(O,U),P(U,'J')]);}
 let H=add(O,mul(dr,b)),K=add(O,mul(sub(U,O),b/dist(O,X)));
 if(!shared)d.step('Marca la distancia conocida','Regla y compás',['Canto de la regla por O y '+xn+'; traza la semirrecta y prolóngala lo necesario. Abre el compás de O a A′. Pincha en O y corta la semirrecta O'+xn+' en H, del mismo lado que '+xn+'.'],[ext(O,dist(O,H)>dist(O,X)?H:X,.045),arcAt(O,H),P(H,'H')]);
 else H=shared;
 d.step('Une '+xn+' con '+un,'Regla',['Apoya el canto en '+xn+' y '+un+'; dibuja el segmento que los une.'],[L(X,U)]);
 d.step('Paralela por H','Escuadra y cartabón',['Alinea un canto de la escuadra con '+xn+un+'. Sujeta el cartabón contra otro canto y desliza solo la escuadra hasta H. Traza por el mismo canto y marca K en el corte con O'+un+' (prolonga O'+un+' con regla si hace falta).'],[ext(O,dist(O,K)>dist(O,U)?K:U,.1),L(H,K),P(K,'K')],'Los triángulos O'+xn+un+' y OHK son semejantes.');
 d.step('Transfiere OK','Compás',['Abre exactamente de O a K. Levanta el compás sin mover su tornillo, pincha en O y marca '+yn+' sobre la recta O'+xn+', '+(sgn>0?'en el mismo lado de O que ':'en el lado opuesto a ')+xn+'.'],[ext(O,Y,.06),arcAt(O,Y),P(Y,yn,'res')],'O, '+xn+' y '+yn+' están alineados; '+(sgn>0?'mismo lado.':'lados opuestos.'));
 d.verify('Producto orientado conservado para '+xn,near(dot(sub(X,O),sub(Y,O)),k));d.verify('Triángulos semejantes para '+xn,near(dist(O,K)*dist(O,X),a*b));return Y
}
const src1='ejercicios/inversion-cinco.html';
const invData=[
 ['inv1','Punto inverso B′ → B',15,[96,295],[163,261.8],[294.8,200],[308,378.2],true],
 ['inv2','Punto inverso B → B′ (negativa)',15,[554.1,245.6],[514.6,264],[645.6,201],[514.8,323.3],false]
];
for(const [id,title,old,O,A,ApRaw,X,pos] of invData){
 const Ap=add(O,mul(unit(sub(A,O)),dist(O,ApRaw)*(pos?1:-1))),xn=pos?'B′':'B',yn=pos?'B':'B′';
 let d=make(id,title,old,src1,'Sustituye dos mediatrices y una circunferencia por una construcción de semejanza.',[P(O,'O','given'),P(A,'A','given'),P(Ap,'A′','given'),P(X,xn,'given'),ext(O,Ap,.06,'given')],
 'Por paralelismo, OH/OX = OK/OA. Como OH = OA′, OX · OK = OA · OA′. Transportar OK sobre la recta OX, con el signo correcto, da exactamente el inverso.',
 'La pareja nueva conserva el producto de distancias, no necesariamente la distancia ni el punto medio. Los datos de la fotografía se representan idealizados, con O, A y A′ exactamente alineados.');
 d.group('Construye el inverso por semejanza');reciprocal(d,O,A,Ap,X,xn,yn);
}
// Circunferencia que pasa por O: basta invertir el diámetro, no dos puntos.
{
 let O=[89.1,643],A=[151.3,612],raw=[337.8,519],Ap=add(O,mul(unit(sub(A,O)),dist(O,raw))),C0=[148.5,643],r=59.4,P0=add(O,mul(sub(C0,O),2)),k=dist(O,A)*dist(O,Ap);
 let d=make('inv3','Circunferencia por O → recta',30,src1,'Invertir solo un punto del diámetro; la perpendicular ya determina toda la recta.',[P(O,'O','given'),P(A,'A','given'),P(Ap,'A′','given'),C(C0,r,'given'),ext(O,Ap,.025,'given')],
 'Para cualquier X de una circunferencia que pasa por O, el producto escalar (X−O)·(P−O) = |X−O|² si P es el otro extremo del diámetro. Al invertir se obtiene una recta perpendicular a OP por P′.',
 'La recta inversa no pasa por O. Es perpendicular al diámetro OP y pasa por P′. El centro no está marcado en esta lámina: el ángulo recto inscrito permite obtener el diámetro sin construir el centro.');
 d.group('Obtén el diámetro sin construir el centro');let Q=polar(C0,r,-Math.PI/2);d.step('Elige Q en el borde','Regla',['Marca Q en un punto cómodo del borde, distinto de O (por ejemplo en la zona superior). Pon el canto de la regla en O y Q y traza OQ.'],[P(Q,'Q'),L(O,Q)]);d.step('Ángulo recto inscrito','Escuadra',['Apoya un cateto sobre OQ y haz coincidir el vértice de 90° con Q. Traza desde Q por el otro cateto hacia el interior del círculo. Marca P donde corta de nuevo la circunferencia. Por Tales, OP es un diámetro.'],[L(Q,P0),L(O,P0),P(P0,'P')]);d.verify('Ángulo OQP recto',near(dot(sub(O,Q),sub(P0,Q)),0));d.group('Invierte solo P');let Pi=reciprocal(d,O,A,Ap,P0,'P','P′');d.group('Perpendicular = imagen');d.step('Traza la recta inversa','Escuadra y cartabón',['Apoya un cateto sobre OP. Sujeta el cartabón contra la escuadra y deslízala hasta que el otro cateto pase exactamente por P′; traza por ese otro cateto en ambos sentidos.'],[around(Pi,rot(sub(P0,O)),r*1.8,'res')]);for(let t of [.3,1.2,2.2,4.6,5.4]){let X=polar(C0,r,t),Y=inv(O,k,X);d.verify('Punto de la circunferencia proyectado sobre la recta '+t,near(dot(sub(Y,Pi),unit(sub(P0,O))),0,1e-5))}
}
// Recta inversa: escuadra sustituye una construcción completa de mediatriz del pie.
{
 let O=[455,644.3],A=[553.6,609.3],raw=[708.2,555],Ap=add(O,mul(unit(sub(A,O)),dist(O,raw))),r1=[671.9,510],r2=[678.4,755.5],H=foot(O,r1,r2),k=dist(O,A)*dist(O,Ap);
 let d=make('inv4','Recta r → circunferencia',28,src1,'Perpendicular directa, una inversión y un punto medio: sin construir el pie con arcos.',[P(O,'O','given'),P(A,'A','given'),P(Ap,'A′','given'),L(r1,r2,'given'),ext(O,Ap,.03,'given')],
 'El pie P de la perpendicular es el punto de la recta más próximo a O. La imagen es la circunferencia de diámetro OP′. La semejanza proporciona P′ sin construir el círculo A–A′–P.',
 'La circunferencia debe pasar por O y P′, y su centro M está en OP′.');
 d.group('Encuentra P');d.step('Perpendicular de O a r','Escuadra y cartabón',['Apoya un cateto sobre r y fija el cartabón de guía. Desliza la escuadra hasta que su otro cateto pase por O. Traza y marca P justo donde cruza r.'],[L(O,H),P(H,'P')]);d.group('Invierte P');let Pi=reciprocal(d,O,A,Ap,H,'P','P′');d.group('Circunferencia de diámetro OP′');let {M}=middle(d,O,Pi,'O','P′');d.step('Dibuja la imagen','Compás',['Punta seca en M y mina sobre O. Gira 360° sin cambiar esa abertura.'],[C(M,dist(M,O),'res')]);for(let t of [-1,-.5,.2,.8,1.4]){let Y=inv(O,k,add(r1,mul(sub(r2,r1),t)));d.verify('Punto de la recta sobre la circunferencia '+t,near(dist(Y,M),dist(M,O)))}
}
// Circunferencia a circunferencia: reutiliza las marcas de las dos semejanzas.
{
 let O=[76,1014],A=[256,1016],raw=[483.2,1018],Ap=add(O,mul(unit(sub(A,O)),dist(O,raw))),C0=[285.6,985],r=60.3,u=unit(sub(C0,O)),P0=add(C0,mul(u,-r)),Q0=add(C0,mul(u,r)),k=dist(O,A)*dist(O,Ap),J=add(O,mul(rot(u),dist(O,A))),H=add(O,mul(u,dist(O,Ap)));
 let d=make('inv5','Circunferencia → circunferencia',36,src1,'Una sola preparación de Tales para invertir los dos extremos de un diámetro.',[P(O,'O','given'),P(A,'A','given'),P(Ap,'A′','given'),P(C0,'C','given'),C(C0,r,'given'),ext(O,Ap,.025,'given')],
 'Los extremos P y Q del diámetro por O se invierten con los mismos triángulos semejantes. P′ y Q′ son los extremos del diámetro de la imagen; su punto medio da el centro.',
 'La circunferencia final contiene P′ y Q′ y no pasa por O.');
 d.group('Un diámetro, una preparación');d.step('Traza OC','Regla',['Canto por O y la cruz del centro C; prolonga hasta cortar el círculo por ambos lados. Marca P (corte próximo) y Q (lejano).'],[ext(O,H,.09),P(P0,'P'),P(Q0,'Q')]);
 d.step('Dirección auxiliar','Escuadra y cartabón',['Coloca un cateto sobre OC, fija el cartabón y desliza hasta O. Traza por el otro cateto la perpendicular por O.'],[around(O,rot(u),dist(O,A)*1.2)]);
 d.step('Dos medidas, una vez','Compás',['Abre de O a A; pincha en O y corta la perpendicular en J. Después abre de O a A′; punta seca en O y corta la semirrecta OC en H. Conserva J y H para ambos puntos.'],[arcAt(O,J),P(J,'J'),arcAt(O,H),P(H,'H')]);
 d.group('Invierte P y Q reutilizando J y H');
 function one(X,n){let K=add(O,mul(sub(J,O),dist(O,H)/dist(O,X))),Y=inv(O,k,X);d.step('Une '+n+'J y lleva la paralela por H','Regla, escuadra y cartabón',['Regla por '+n+' y J: únelos. Alinea un canto de la escuadra con '+n+'J; fija el cartabón y desliza la escuadra hasta H. Dibuja la paralela hasta OJ, prolonga OJ si hace falta. Marca K'+n+' en el cruce.'],[L(X,J),ext(O,K,.08),L(H,K),P(K,'K'+n)]);d.step('Marca '+n+'′','Compás',['Abre de O a K'+n+'. Pincha en O sin cambiar la abertura y marca el corte sobre la semirrecta OC: '+n+'′.'],[ext(O,Y,.04),arcAt(O,Y),P(Y,n+'′','res')]);d.verify('Producto de inversión en '+n,near(dist(O,X)*dist(O,Y),k));return Y}
 let Pi=one(P0,'P'),Qi=one(Q0,'Q');d.group('Centro y radio');let {M}=middle(d,Pi,Qi,'P′','Q′');d.step('Traza la circunferencia inversa','Compás',['Pincha en M, abre hasta P′ y gira una vuelta completa sin variar el radio. La misma mina debe pasar por Q′.'],[C(M,dist(M,Pi),'res')]);for(let t of [.3,1.3,2.5,4.1,5.4])d.verify('Punto invertido sobre círculo '+t,near(dist(inv(O,k,polar(C0,r,t)),M),dist(M,Pi)))
}
// Inversión de un cuadrado circunscrito. Cuatro arcos con una única abertura.
{
 let O=[224,374],r=95,A=[129,469],B=[319,469],C0=[319,279],D0=[129,279],pts=[A,B,C0,D0],T=pts.map((x,i)=>mid(x,pts[(i+1)%4])),M=T.map(x=>mid(O,x)),pr=pts.map(x=>inv(O,r*r,x));
 let d=make('cuadrado','Cuadrado circunscrito: una abertura para cuatro arcos',52,'ejercicios/inversion-cuatro/index.html','No inviertas los vértices uno por uno. La simetría y los puntos de tangencia determinan todo.',[P(O,'O','given'),C(O,r,'given'),...pts.flatMap((x,i)=>[P(x,'ABCD'[i],'given'),L(x,pts[(i+1)%4],'given')])],
 'Cada lado dista r de O, por lo que su inversa es una circunferencia de diámetro OTᵢ, con radio r/2. Los cuatro centros distan lo mismo de O. Los vértices originales distan r√2, así que su inverso cae en el punto medio de OP. Los cruces exteriores de los cuatro círculos son precisamente esos puntos.',
 'Cada arco debe pasar por el contacto T del lado correspondiente. Los cuatro P′ quedan en los cruces exteriores, no en el cruce común O.');
 d.group('Obtén los cuatro diámetros de una vez');
 d.step('Dos rectas por O','Escuadra y cartabón',['Apoya un cateto de la escuadra sobre AB; sujeta el cartabón de guía y desplaza hasta que el otro cateto pase por O. Traza la perpendicular. Después alinea la escuadra con AB y desliza hasta O; traza su paralela. Marca T₁, T₂, T₃, T₄ en los cortes con el cuadrado.'],[L(T[0],T[2]),L(T[1],T[3]),...T.map((x,i)=>P(x,'T'+(i+1)))]);
 d.group('Calcula el radio una sola vez');middle(d,O,T[0],'O','T₁','M₁');
 d.step('Los otros tres centros sin medir otra vez','Compás',['Abre con O–M₁; punta seca en O. Traza la circunferencia pequeña. Sus otros tres cortes con las dos rectas centrales son M₂, M₃ y M₄. Mantén esta misma abertura hasta acabar.'],[C(O,r/2),...M.slice(1).map((x,i)=>P(x,'M'+(i+2)))]);
 d.group('Repite la misma abertura cuatro veces');
 for(let i=0;i<4;i++)d.step('Círculo auxiliar '+(i+1),'Compás',['Sin cambiar la abertura O–M₁, pincha en M'+(i+1)+'. Traza a lápiz fino la circunferencia completa. La mina pasa por O y T'+(i+1)+'.'],[C(M[i],r/2)]);
 d.group('Repasa solo los arcos exteriores');
 d.step('Selecciona los cuatro cruces exteriores','Lápiz',['Cada par de círculos vecinos se cruza dos veces: en O y en un cruce exterior. Marca solamente los exteriores como A′, B′, C′ y D′ según las esquinas originales.'],pr.map((x,i)=>P(x,'ABCD'[i]+'′','res')));
 d.step('Repasa el arco que pasa por cada contacto','Compás',['Con la misma abertura r/2, pincha sucesivamente en M₁, M₂, M₃ y M₄. En cada círculo repasa únicamente el semicírculo entre las dos esquinas inversas vecinas que pasa por su T (nunca el que pasa por O).'],M.map((m,i)=>{let t=arg(m,T[i]);return arc(m,r/2,t-Math.PI/2,t+Math.PI/2,'res')}));
 for(let i=0;i<4;i++){let a=pts[i],b=pts[(i+1)%4];d.verify('Vértice '+i+' en punto medio',eqpt(pr[i],mid(O,a)));for(let t of [0,.22,.5,.83,1])d.verify('Arco '+i+' conserva la inversión '+t,near(dist(inv(O,r*r,add(a,mul(sub(b,a),t))),M[i]),r/2))}
}
// Triángulo tangente con dos vértices fijos.
{
 let O=[219,382],r=94,A=[125,382],B=[125,476],C0=[219,476],Bp=mid(O,B),Ma=mid(O,A),Mc=mid(O,C0);
 let d=make('triangulo','Triángulo con A y C sobre la circunferencia',28,'ejercicios/inversion-cuatro/index.html','Encuentra B′ con el cruce de dos rectas y reutiliza las paralelas; no construyas mediatrices una por una.',[P(O,'O','given'),P(A,'A','given'),P(B,'B','given'),P(C0,'C','given'),C(O,r,'given'),L(A,B,'given'),L(B,C0,'given'),L(A,C0,'given')],
 'OA = OC = r y OA ⟂ OC. OB² = 2r², por eso B′ es el punto medio de OB (y el cruce de AC con OB). Las imágenes de AB y BC tienen diámetros OA y OC. La imagen de AC tiene diámetro OB porque el pie perpendicular de O hacia AC es B′ y su inverso es B.',
 'A′ = A y C′ = C. El arco inverso de AC pasa por B; los otros dos arcos pasan por A y C y por el nuevo vértice B′.');
 d.group('Un cruce determina B′');d.step('Une O con B','Regla',['Apoya el canto sobre O y B. Traza OB hasta cruzar AC. Marca el cruce B′; A y C no cambian.'],[L(O,B),P(Bp,'B′','res')]);
 d.group('Centros por dos paralelas');d.step('Centro del arco AB','Escuadra y cartabón',['Alinea un canto con AB, fija el cartabón y desliza hasta B′. Traza la paralela hasta OA y marca M₁.'],[L(Bp,Ma),P(Ma,'M₁')]);d.step('Centro del arco BC','Escuadra y cartabón',['Alinea con BC, fija la guía y desliza hasta B′. Traza por ese canto hasta OC; marca M₂.'],[L(Bp,Mc),P(Mc,'M₂')]);
 d.group('Dibuja los tres arcos');
 d.step('Arco A–B′','Compás',['Pincha en M₁ y abre hasta A. Traza el arco menor de A a B′ que corresponde al lado AB.'],[arc(Ma,r/2,Math.PI,Math.PI/2,'res')]);
 d.step('Arco B′–C','Compás',['Conserva la abertura. Cambia la punta seca a M₂. Traza el arco menor de B′ a C que corresponde al lado BC.'],[arc(Mc,r/2,Math.PI,Math.PI/2,'res')]);
 d.step('Arco C–A','Compás',['Punta seca en B′ y mina en A. Traza el arco desde A hasta C que pasa por B, no el que pasa por O.'],[arc(Bp,dist(Bp,A),-Math.PI*3/4,-Math.PI*7/4,'res')]);
 d.verify('B′ es el inverso de B',eqpt(Bp,inv(O,r*r,B)));for(let [a,b,m,rr] of [[A,B,Ma,r/2],[B,C0,Mc,r/2],[A,C0,Bp,dist(Bp,A)]])for(let t of [0,.25,.5,.75,1])d.verify('Arco triangular '+a+' '+t,near(dist(inv(O,r*r,add(a,mul(sub(b,a),t))),m),rr))
}
// CPP mediante inversión, pero se evita invertir los contactos y construir dos mediatrices adicionales.
for (let [id,O,A,B,R] of [['cpp2',[503,738],[810,559],[857,739],175],['cpp3',[503,1248],[756,1122],[873,1232],175]]){
 let AB=dist(A,B),axis=unit(sub(O,A)),D0=add(O,mul(axis,-R)),E0=add(O,mul(axis,R)),X=add(A,mul(axis,AB)),Dp=inv(A,AB*AB,D0),Ep=inv(A,AB*AB,E0),Op=mid(Dp,Ep),rp=dist(Op,Dp),d0=dist(B,Op),N=mid(B,Op),Ts=cc(Op,rp,N,dist(N,B));
 let d=make(id,'CPP · dos puntos exteriores '+(id==='cpp2'?'I':'II'),39,'ejercicios/apolonio-cpp.html','Obtén los centros directamente desde las normales de las tangentes en la figura invertida. Evita invertir W₁/W₂ y construir dos mediatrices adicionales.',[P(O,'O','given'),P(A,'A','given'),P(B,'B','given'),C(O,R,'given')],
 'La inversión de centro A y radio AB deja B fijo. La circunferencia dada se vuelve otra con diámetro D′E′. Una circunferencia solución que pasa por A se convierte en una recta por B tangente a la circunferencia transformada. Si T′ es el contacto, la normal a la recta es O′T′. El centro de la circunferencia inversa está en la paralela por A a esa normal, y además en la mediatriz de AB. Así se obtiene el centro directamente, sin calcular el punto de contacto original.',
 'Las dos circunferencias deben pasar por A y B. Una toca exteriormente y la otra interiormente a la dada. Si un centro queda fuera del papel, prolonga la lámina o usa el método original.');
 d.group('Una dirección y una abertura');d.step('Une A y O; marca D y E','Regla',['Coloca la regla por A y O. Traza la semirrecta hasta atravesar la circunferencia dada. Marca D en el primer corte y E en el segundo. Une también A con B.'],[ext(A,E0,.06),L(A,B),P(D0,'D'),P(E0,'E')]);
 d.step('Marca X','Compás',['Abre de A a B; punta seca en A. Marca X en la semirrecta AO cortándola con el arco, sin cambiar la abertura.'],[arcAt(A,X),P(X,'X')]);d.group('Invierte D y E con el mismo patrón');
 for(let [Z,Zp,n] of [[D0,Dp,'D'],[E0,Ep,'E']]){
  let Y=add(A,mul(unit(sub(B,A)),dist(A,Zp)));
  d.step('Une '+n+'B y traza la paralela por X','Regla, escuadra y cartabón',['Canto de regla por '+n+' y B: únelos. Apoya un canto de la escuadra en '+n+'B, sujeta el cartabón y desliza la escuadra hasta X. Traza por el mismo canto hasta AB (prolonga AB si hace falta); marca Y'+n+'.'],[L(Z,B),ext(A,Y,.06),L(X,Y),P(Y,'Y'+n)]);
  d.step('Transporta AY'+n,'Compás',['Abre de A a Y'+n+'. Pincha en A y corta la semirrecta AO con la mina. Marca '+n+'′.'],[ext(A,Zp,.03),arcAt(A,Zp),P(Zp,n+'′')]);d.verify('Inverso de '+n,near(dist(A,Z)*dist(A,Zp),AB*AB))
 }
 d.group('Circunferencia transformada');middle(d,Dp,Ep,'D′','E′','O′');d.step('Dibuja el círculo inverso','Compás',['Punta seca en O′ (punto medio) y mina en D′. Gira una vuelta; también debe pasar por E′.'],[C(Op,rp)]);
 d.group('Dos contactos por Tales');d.step('Une B con O′','Regla',['Apoya el canto en B y O′; traza el segmento.'],[L(B,Op)]);middle(d,B,Op,'B','O′','N');d.step('Circunferencia de diámetro BO′','Compás',['Pincha en N y abre hasta B. Gira el compás y marca T′₁ y T′₂ donde esta circunferencia corta la transformada.'],[C(N,dist(N,B)),...Ts.map((x,i)=>P(x,'T′'+(i+1)))]);
 d.group('Centros directos');let {U,V}=middle(d,A,B,'A','B','M');
 Ts.forEach((T,i)=>{let S=inter(A,sub(T,Op),U,sub(V,U)),rs=dist(S,A);
  d.step('Normal O′T′'+(i+1),'Regla',['Canto por O′ y T′'+(i+1)+': únelos. No necesitas dibujar la tangente B–T′'+(i+1)+'.'],[L(Op,T)]);
  d.step('Paralela por A → S'+(i+1),'Escuadra y cartabón',['Alinea el canto de la escuadra con O′T′'+(i+1)+'. Sujeta el cartabón como guía y desliza hasta que ese canto pase por A. Traza en la dirección indicada hasta cortar la mediatriz AB; marca S'+(i+1)+'.'],[ext(A,S,.1),ext(U,S,.05),P(S,'S'+(i+1),'res')]);
  d.step('Circunferencia solución '+(i+1),'Compás',['Pincha en S'+(i+1)+' y abre hasta A. Gira una vuelta completa sin mover la punta seca. Comprueba que pasa también por B.'],[C(S,rs,'res')]);
  d.verify('Centro equidistante de A y B '+i,near(dist(S,A),dist(S,B)));
  d.verify('Tangencia verdadera de solución '+i,near(dist(S,O),rs+R)||near(dist(S,O),Math.abs(rs-R)));
  d.verify('T′ es tangencia por Tales '+i,near(dot(sub(B,T),sub(Op,T)),0,1e-5))
 });
}

// La imagen de cualquier recta tiene centro sobre la normal por O;
// comparte la mediatriz OP′ con otras rectas que pasan por P.
function imageSide(d,O,k,X,Y,Xp,Yp,U,V,n,m,cn){
 let normal=rot(sub(Y,X)),K=inter(O,normal,U,sub(V,U)),r=dist(K,O),sample=inv(O,k,mid(X,Y)),
 t0=arg(K,Xp),t1=arg(K,Yp),tt=arg(K,sample),tau=2*Math.PI;
 const pos=t=>((t%tau)+tau)%tau;let delta=pos(t1-t0);if(pos(tt-t0)>delta+1e-6)delta-=tau;
 d.step('Normal por O al lado '+n+m,'Escuadra y cartabón',['Alinea un cateto con el lado original '+n+m+'. Sujeta el cartabón y desliza la escuadra hasta que el otro cateto pase por O. Dibuja por ese cateto, y marca '+cn+' en su cruce con la mediatriz común indicada.'],[ext(O,K,.12),ext(U,K,.06),P(K,cn)]);
 d.step('Arco inverso de '+n+m,'Compás',['Pincha en '+cn+' y abre hasta '+n+'′. Traza el arco que une '+n+'′ y '+m+'′ sin pasar por O. La abertura también debe alcanzar '+m+'′.'],[arc(K,r,t0,t0+delta,'res')]);
 for(let t of [0,.2,.5,.8,1])d.verify('Arco '+n+m+' exacto ('+t+')',near(dist(inv(O,k,add(X,mul(sub(Y,X),t))),K),r));
}
{
 let A=[255,189],Ap=[75,385],O=add(A,mul(sub(Ap,A),.47)),B=[439,372],C0=[255,372],k=-dist(O,A)*dist(O,Ap);
 let d=make('invneg','Triángulo: inversión negativa con una mediatriz compartida',41,'ejercicios/inversion-cuatro/index.html','En vez de construir dos mediatrices por cada uno de los tres lados, reutiliza la primera y traza normales directas.',[P(O,'O','given'),P(A,'A','given'),P(Ap,'A′','given'),P(B,'B','given'),P(C0,'C','given'),L(A,B,'given'),L(B,C0,'given'),L(C0,A,'given'),L(A,Ap,'given')],
 'El inverso de una recta que no pasa por O es una circunferencia que pasa por O. Su centro está en la perpendicular a la recta original por O. Como también pasa por el inverso P′ de un punto de esa recta, el centro es equidistante de O y P′. Reutilizamos la mediatriz OA′ para AB y AC, y la de OB′ para BC. El signo negativo no cambia esa condición de normalidad.',
 'A′ ya es dato. B′ y C′ quedan al lado opuesto de O. No repases los arcos que pasan por O.');
 d.group('Invierte B y C con semejanza');let Bp=reciprocal(d,O,A,Ap,B,'B','B′'),Cp=reciprocal(d,O,A,Ap,C0,'C','C′');
 d.group('Mediatriz OA′ una sola vez');d.step('Segmento OA′','Regla','El canto pasa por O y A′; si ya está trazado, no hace falta repetirlo.',[L(O,Ap)]);
 let g=middle(d,O,Ap,'O','A′','J');imageSide(d,O,k,A,B,Ap,Bp,g.U,g.V,'A','B','KAB');imageSide(d,O,k,A,C0,Ap,Cp,g.U,g.V,'A','C','KAC');
 d.group('Último lado BC');let h=middle(d,O,Bp,'O','B′','J₂');imageSide(d,O,k,B,C0,Bp,Cp,h.U,h.V,'B','C','KBC')
}
{
 let O=[205,357],A=[113,426],R=94,outer=146,B=[O[0]+Math.sqrt(outer*outer-(A[1]-O[1])**2),A[1]],C0=[A[0],O[1]-Math.sqrt(outer*outer-(A[0]-O[0])**2)],k=R*R,J=add(O,[R,0]),Bp=inv(O,k,B),Ap=inv(O,k,A),Cp=inv(O,k,C0);
 let d=make('invarco','Figura con arco concéntrico: invierte el radio una sola vez',44,'ejercicios/inversion-cuatro/index.html','B y C están a idéntica distancia de O. Basta invertir uno; luego copia la abertura. Los otros dos arcos comparten una mediatriz.',[P(O,'O','given'),C(O,R,'given'),P(A,'A','given'),P(B,'B','given'),P(C0,'C','given'),L(A,B,'given'),L(A,C0,'given'),arc(O,outer,arg(O,C0),arg(O,B),'given')],
 'En inversión positiva con radio R, OP·OP′ = R². B y C están en el círculo de radio exterior, luego OB′ = OC′; la imagen del arco es concéntrica. Para los dos segmentos, basta construir la mediatriz OA′ y cruzarla con las normales a AB y AC por O.',
 'El arco B′C′ pasa por la zona superior y derecha del círculo menor. Los arcos A′B′ y A′C′ no pasan por O.');
 d.group('Un punto fijo de referencia');
 d.step('Elige J en la circunferencia de inversión','Regla',['Elige J en la zona derecha del círculo punteado, de modo que OJ no coincida con OA ni OB. Regla por O y J; traza esa semirrecta. J es fijo, OJ = R.'],[L(O,J),P(J,'J')]); 
 function pointInv(X,n){let H=add(O,mul(unit(sub(X,O)),R)),Y=add(O,mul(unit(sub(J,O)),k/dist(O,X))),Xp=inv(O,k,X);
  d.step('Marca H'+n+' en el círculo punteado','Regla',['Regla por O y '+n+'; prolonga hasta cruzar el círculo punteado. Marca H'+n+' en la semirrecta O'+n+'.'],[L(O,X),P(H,'H'+n)]);
  d.step('Construye la semejanza de '+n,'Regla, escuadra y cartabón',['Canto por '+n+' y J: dibuja '+n+'J. Alinea la escuadra con ese segmento, fija el cartabón, desliza hasta H'+n+' y traza por el mismo canto hasta OJ. Marca Y'+n+' en el cruce.'],[L(X,J),L(H,Y),P(Y,'Y'+n)]);
  d.step('Copia OY'+n,'Compás',['Abre de O a Y'+n+'. Punta seca en O; conserva la abertura y gira hasta la semirrecta O'+n+'. Marca '+n+'′.'],[arcAt(O,Xp),P(Xp,n+'′','res')]);d.verify('Producto de '+n,near(dist(O,X)*dist(O,Xp),k))
 }
 d.group('Invierte A y B por el mismo patrón');pointInv(A,'A');pointInv(B,'B');
 d.group('C′ con la abertura ya obtenida');d.step('Igual radio','Regla y compás',['Apoya la regla en O y C; dibuja OC. Abre el compás de O a B′, pincha en O y corta OC en C′. Deja el compás abierto.'],[L(O,C0),arcAt(O,Cp),P(Cp,'C′','res')]);d.step('Arco concéntrico','Compás',['Sin cambiar esa abertura, mantén la punta seca en O y traza el arco de C′ a B′ por arriba y a la derecha, siguiendo las direcciones del arco original.'],[arc(O,dist(O,Bp),arg(O,C0),arg(O,B),'res')]);d.verify('Radios inversos idénticos',near(dist(O,Bp),dist(O,Cp)));
 d.group('Una mediatriz, dos centros');let g=middle(d,O,Ap,'O','A′','J₂');imageSide(d,O,k,A,B,Ap,Bp,g.U,g.V,'A','B','KAB');imageSide(d,O,k,A,C0,Ap,Cp,g.U,g.V,'A','C','KAC');
}

// Las dos láminas de dilatación comparten exactamente el mismo algoritmo.
// No es necesario dibujar el segmento entre el punto trasladado y el otro centro:
// las propias puntas del compás lo miden, y los cortes de arcos dan la mediatriz.
for(let [id,C1,C2,R1,R2,T0,qn,orig] of [
 ['dilatacion',[479,502],[910,566],176.7,111.4,[611.342,619.083],'Q','ejercicios/dilatacion-lugar-de-centros.html'],
 ['ccp',[359,505],[716,558],146,92,null,'A','ejercicios/apolonio-ccp-dilatacion.html']
]){
 let u=unit(sub(T0||C2,C1)),T=add(C1,mul(u,R1)),Q=add(T,mul(u,-R2)),r=dist(Q,C2),[U,V]=cc(Q,r,C2,r),O=inter(C1,u,U,sub(V,U)),R=dist(O,T),S=add(C2,mul(unit(sub(O,C2)),R2));
 let d=make(id,id==='dilatacion'?'Dilatación: del radio a la mediatriz directamente':'CCP: centro por una sola mediatriz',19,orig,'No dibujes el segmento '+qn+'C₂ ni busques una abertura de prueba. Usa su longitud directamente con el compás y conserva la abertura para los cuatro arcos.',[C(C1,R1,'given'),C(C2,R2,'given'),P(C1,'C₁','given'),P(C2,'C₂','given'),P(T,'T','given')],
 'Para la solución de estas láminas el centro O está en la prolongación de C₁T más allá de T. Al llevar R₂ desde T hacia C₁ se obtiene '+qn+'. Como O'+qn+' = OT + R₂ y debe cumplirse OC₂ = OT + R₂, O está exactamente en la mediatriz de '+qn+'C₂. La abertura '+qn+'C₂ supera la mitad y garantiza dos intersecciones; no hace falta dibujar ese segmento.',
 'OC₁ = OT + R₁ y OC₂ = OT + R₂. Los puntos T y S son los contactos; la nueva circunferencia no corta las dadas.');
 d.group('La recta y la distancia trasladada');
 d.step('Recta de centros','Regla',['Apoya el canto exactamente en C₁ y T. Traza y prolonga más allá de T por el lado exterior de la primera circunferencia.'],[ext(C1,add(T,mul(u,R*1.28)),.05)]);
 d.step('Copia R₂ desde T','Compás',['Punta seca en C₂ y mina sobre su circunferencia dada: copia R₂. Levanta el compás sin modificar la abertura. Pincha en T y gira hacia C₁ sobre la recta que acabas de trazar; marca '+qn+'.'],[arcAt(T,Q),P(Q,qn)]);
 d.group('Mediatriz directa sin segmento auxiliar');
 d.step('Una abertura: dos arcos desde '+qn,'Compás',['Abre directamente de '+qn+' a C₂, sin trazar el segmento. Con la punta seca en '+qn+' dibuja dos arcos, uno a cada lado de la línea imaginaria '+qn+'C₂.'],[arcAt(Q,U,11),arcAt(Q,V,11)]);
 d.step('Cruza los arcos desde C₂','Compás',['Sin variar la abertura '+qn+'C₂, mueve la punta seca hasta C₂. Gira hasta cortar los dos arcos anteriores. Marca U y V.'],[arcAt(C2,U,11),arcAt(C2,V,11),P(U,'U'),P(V,'V')]);
 d.step('Mediatriz y centro O','Regla',['Pon la regla sobre U y V. Traza UV y marca O justo donde corta la prolongación de C₁T más allá de T.'],[ext(U,V,.06),P(O,'O','res')],'O'+qn+' = OC₂.');
 d.group('Circunferencia y contactos');
 d.step('Dibuja la solución','Compás',['Punta seca en O, mina en T. Gira el compás sin cambiar la abertura OT; completa la circunferencia.'],[C(O,R,'res')]);
 d.step('Señala el segundo contacto','Regla',['Canto por O y C₂. Traza un segmento fino; marca S en el punto donde se encuentran las dos circunferencias.'],[L(O,C2),P(S,'S','res')]);
 d.verify('Tangencia exterior primera',near(dist(O,C1),R+R1));d.verify('Tangencia exterior segunda',near(dist(O,C2),R+R2));d.verify('S pertenece a ambas circunferencias',near(dist(S,O),R)&&near(dist(S,C2),R2))
}
window.TXShortcuts=D;window.TXVerification=V;
})();

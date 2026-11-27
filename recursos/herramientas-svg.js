/* Capa de instrumentos: su dibujo no forma parte de la construcción geométrica. */
(()=>{'use strict';
const color='#9b176b',dark='#68114b',light='#eac4e1',white='#fff',metal='#eee4ed';
const P=p=>Array.isArray(p)?p:[p.x,p.y], A=(p,q)=>p.map((x,i)=>x+q[i]), M=(p,k)=>p.map(x=>x*k), S=(p,q)=>A(p,M(q,-1)), L=p=>Math.hypot(...p), U=p=>M(p,1/(L(p)||1)), N=p=>[-p[1],p[0]], fmt=x=>Number(x.toFixed(3)), xy=p=>P(p).map(fmt).join(' '), pts=ps=>ps.map(p=>P(p).map(fmt).join(',')).join(' '), between=(a,b,t)=>A(a,M(S(b,a),t));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const path=(d,stroke,w,fill='none',extra='')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+fmt(w)+'" fill="'+fill+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const line=(a,b,stroke,w,extra='')=>path('M '+xy(a)+' L '+xy(b),stroke,w,'none',extra);
const circ=(p,r,fill,stroke=dark,w=1)=>'<circle cx="'+fmt(p[0])+'" cy="'+fmt(p[1])+'" r="'+fmt(r)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+fmt(w)+'"/>';
const poly=(ps,fill,stroke,w,extra='')=>'<polygon points="'+pts(ps)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+fmt(w)+'" stroke-linejoin="round" '+extra+'/>';
const group=(name,inside)=>'<g class="tx-instrument-shape" data-tx-instrument="'+esc(name)+'" role="img" aria-label="Instrumento: '+esc(name)+' (no es un trazo)" pointer-events="none"><title>Instrumento: '+esc(name)+' · No dibujar su silueta</title>'+inside+'</g>';
// Labels are outlined in white to stay legible over existing construction lines.
const label=(p,t,k=1,anchor='middle')=>'<text x="'+fmt(p[0])+'" y="'+fmt(p[1])+'" text-anchor="'+anchor+'" font-family="system-ui, sans-serif" font-size="'+fmt(11*k)+'" font-weight="800" fill="'+dark+'" stroke="white" stroke-width="'+fmt(3*k)+'" stroke-linejoin="round" paint-order="stroke" style="paint-order:stroke;letter-spacing:0">'+esc(t)+'</text>';
function compass(pin,lead,k=1,options={}){
 const a=P(pin),b=P(lead),d=S(b,a),r=L(d);if(!Number.isFinite(r)||r<.001)return '';
 // Both tips remain at exactly the original construction coordinates.
 const axis=U(d),n=N(axis),mid=between(a,b,.5),rise=Math.max(29*k,Math.min(116*k,r*.52));let side=options.side||-1;
 if(options.view&&!options.hinge){const [x,y,w,h]=options.view,score=p=>Math.min(p[0]-x-32*k,x+w-p[0]-32*k,p[1]-y-25*k,y+h-p[1]-25*k);if(score(A(mid,M(n,-side*rise)))>score(A(mid,M(n,side*rise))))side=-side}
 const h=options.hinge?P(options.hinge):A(mid,M(n,side*rise));
 // A short enough physical leg for a small opening, without moving either tip.
 const size=Math.min(k,Math.max(k*.60,Math.min(L(S(a,h)),L(S(b,h)))/30));
 const up=U(S(h,mid)),top=A(h,M(up,15*size)),grip=A(h,M(up,7*size));
 let out='';
 for(const [tip,isLead] of [[a,false],[b,true]]){
  const v=U(S(tip,h)),leg=L(S(tip,h)),end=A(tip,M(v,-Math.min(9*size,leg*.24))),start=A(h,M(v,Math.min(5*size,leg*.16)));
  // White isolation outline and a solid, thick coloured mechanical leg.
  out+=line(start,end,white,12*size)+line(start,end,dark,9*size)+line(start,end,color,6.7*size)+line(start,end,light,2.2*size);
  // The narrow steel needle and black graphite taper to the real contact points.
  const w=N(v),base=A(tip,M(v,-Math.min(10*size,leg*.27)));
  if(isLead){
   const cap=A(tip,M(v,-Math.min(18*size,leg*.44)));
   out+=line(cap,base,white,10*size)+line(cap,base,dark,7*size)+line(cap,base,'#efbd54',4.5*size);
   out+=poly([A(base,M(w,2.6*size)),A(base,M(w,-2.6*size)),tip],'#302033',white,.7*size);
  }else out+=poly([A(base,M(w,2.4*size)),A(base,M(w,-2.4*size)),tip],metal,dark,.9*size);
 }
 out+=line(grip,top,white,11*size)+line(grip,top,dark,8*size)+line(grip,top,light,4*size);
 out+=circ(h,7.4*size,white,white,1.8*size)+circ(h,6.4*size,color,dark,1.4*size)+circ(h,2.6*size,metal,dark,.9*size);
 // Central screw slot makes the hinge visually recognizable.
 out+=line(A(h,[-1.4*size,0]),A(h,[1.4*size,0]),dark,.8*size);
 if(options.text!==false)out+=label(A(top,M(up,8*k)),'COMPÁS',k);
 if(options.tips){out+=label(A(a,M(n,10*k)),'PUNTA SECA',k*.8,'end')+label(A(b,M(n,10*k)),'MINA',k*.8,'start')}
 return group('compás',out);
}
function ruler(p,q,k=1,opts={}){
 const a=P(p),b=P(q),d=S(b,a),r=L(d);if(r<.001)return '';
 const u=U(d),n=M(N(u),opts.side||1),w=opts.width||17*k,pad=opts.pad||0,start=A(a,M(u,-pad)),end=A(b,M(u,pad)),offset=opts.centered?-w/2:0;
 const corners=[A(start,M(n,offset)),A(end,M(n,offset)),A(end,M(n,offset+w)),A(start,M(n,offset+w))];
 let out=poly(corners,'#fff',white,3*k,'fill-opacity=".10"')+poly(corners,light,dark,1.5*k,'fill-opacity=".30"');
 // graduations run along the ruler's physical edge, not along a construction line.
 const len=r+2*pad,step=Math.max(5*k,len/35);
 for(let i=step/2,j=0;i<len-step/3;i+=step,j++){
  const o=A(A(start,M(u,i)),M(n,offset+w));out+=line(o,A(o,M(n,-w*(j%5===0?.42:.24))),color,.85*k);
 }
 out+=label(A(between(start,end,.5),M(n,offset+w*.65)),'REGLA',k);
 return group('regla',out);
}
function triangle(a,b,c,k=1,name='ESCUADRA'){
 a=P(a);b=P(b);c=P(c);const center=M(A(A(a,b),c),1/3);
 let out=poly([a,b,c],white,white,3*k,'fill-opacity=".06"')+poly([a,b,c],light,dark,1.7*k,'fill-opacity=".32"');
 out+=poly([between(center,a,.52),between(center,b,.52),between(center,c,.52)],'none',color,1*k,'stroke-opacity=".65"');
 out+=label(center,name,k);
 return group(name.toLowerCase(),out);
}
function node(markup){let g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=markup;return g.firstElementChild||g}
function points(el){return el.getAttribute('points').trim().split(/\s+/).map(p=>p.split(',').map(Number))}
function planeTools(root,k=.9){
 for(const g of [...root.querySelectorAll('g.instrument')]){
  const legs=[...g.querySelectorAll(':scope > line')];if(legs.length!==2)continue;
  const tip=l=>[+l.getAttribute('x2'),+l.getAttribute('y2')];
  // Keep the existing circular indication of the aperture.
  const arc=g.querySelector('circle[stroke-dasharray]');const replacement=node(compass(tip(legs[0]),tip(legs[1]),k));
  g.replaceWith(replacement);if(arc)replacement.before(arc);
 }
 for(const el of [...root.querySelectorAll(':scope > polygon')]){
  const p=points(el);if(p.length===3)el.replaceWith(node(triangle(...p,k*.85)));
  if(p.length===4){const w=L(S(p[2],p[1]));el.replaceWith(node(ruler(p[0],p[1],k,{width:w,side:Math.sign(S(p[2],p[1])[0]*N(U(S(p[1],p[0])))[0]+S(p[2],p[1])[1]*N(U(S(p[1],p[0])))[1])||1})))}
 }
}
function staticTools(){
 // Static equivalence layers already separate instruments using data-only.
 for(const g of document.querySelectorAll('svg g[data-only]')){
  const hinge=g.querySelector('.compass-hinge'),foot=g.querySelector('.compass-foot'),pencil=g.querySelector('.compass-pencil');
  if(hinge&&foot&&pencil){
    const cp=e=>[+e.getAttribute('cx'),+e.getAttribute('cy')];
    g.querySelectorAll('.compass-tool,.compass-hinge,.compass-foot,.compass-pencil').forEach(e=>e.remove());
    g.append(node(compass(cp(foot),cp(pencil),1)));
  }
  for(const el of [...g.querySelectorAll('.setsquare-body')]){
    if(el.hasAttribute('points')){const p=points(el);if(p.length===3)el.replaceWith(node(triangle(...p,1)))}
  }
 }
}
document.addEventListener('DOMContentLoaded',staticTools);
window.TXInstrument={compass,ruler,triangle,node,label,planeTools};
})();

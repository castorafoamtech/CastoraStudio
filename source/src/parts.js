import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const mm=.001;
export const clean=g=>{let q=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(q.attributes))if(!['position','normal','uv'].includes(k))q.deleteAttribute(k);if(!q.attributes.uv)q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count*2),2));return q};
export const merge=a=>mergeGeometries(a.map(clean));
export const box=(w,h,d,x=0,y=0,z=0,r=0)=>{const g=r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d);g.translate(x,y,z);return g};
export const cyl=(r1,r2,h,x=0,y=0,z=0,s=24,open=false)=>{const g=new T.CylinderGeometry(r1,r2,h,s,1,open);g.translate(x,y,z);return g};
export const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2-1e-5,h/2-1e-5);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const slot=(w,h,cx=0,cy=0)=>{const p=new T.Path(),r=Math.min(w,h)/2-1e-5;const x=cx-w/2,y=cy-h/2;p.moveTo(x+r,y);p.absarc(x+r,y+h-r,r,Math.PI,Math.PI/2,true);if(w>h){p.curves=[];p.currentPoint.set(0,0);p.moveTo(x+r,y);p.absarc(x+r,cy,r,Math.PI*1.5,Math.PI/2,true);p.lineTo(x+w-r,y+h);p.absarc(x+w-r,cy,r,Math.PI/2,-Math.PI/2,true)}else{p.curves=[];p.moveTo(x,y+r);p.lineTo(x,y+h-r);p.absarc(cx,y+h-r,r,Math.PI,0,true);p.lineTo(x+w,y+r);p.absarc(cx,y+r,r,0,-Math.PI,true)}return p};
const hole=(x,y,r)=>{const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);return p};
const poly=pts=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();return s};
export const ex=(s,d,b=0,cs=10)=>{const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:cs});g.translate(0,0,-d/2+b);return g};
const rx=(g,a)=>(g.rotateX(a),g),ry=(g,a)=>(g.rotateY(a),g),rz=(g,a)=>(g.rotateZ(a),g),tr=(g,x,y,z)=>(g.translate(x,y,z),g);
const BAR=17*mm; // lock-bar radius

// Corner casting. sx,sy,sz = which corner. x along length, z along width.
export function cornerGeo(d,sx=1,sy=1,sz=1){
 const L=d.length*mm,W=d.width*mm,H=d.height*mm,w=d.wall*mm,a=[];const b=3*mm;
 const top=rr(L,W,10*mm);top.holes.push(slot(d['top slot length']*mm,d['top slot width']*mm));a.push(tr(rx(ex(top,w,b,14),-Math.PI/2),0,sy*(H/2-w/2),0));
 const side=rr(L,H,10*mm);side.holes.push(slot(d['side slot height']*mm,d['side slot width']*mm));a.push(tr(ex(side,w,b,14),0,0,sz*(W/2-w/2)));
 const e=rr(W,H,10*mm);e.holes.push(slot(d['side slot height']*mm,d['side slot width']*mm));a.push(tr(ry(ex(e,w,b,14),Math.PI/2),sx*(L/2-w/2),0,0));
 const t=9*mm;a.push(box(L-w,H-w,t,-sx*w/2,-sy*w/2,-sz*(W/2-t/2)));a.push(box(t,H-w,W-w,-sx*(L/2-t/2),-sy*w/2,-sz*w/2));
 return merge(a)}
const cam=(d,s)=>{const H=d.height*mm,W=d.width*mm,t=d.thickness*mm,r=d['shank diameter']*mm/2,h=H*.56,u=W/2;
 const p=[[-.13,0],[-.2,.14],[-.95,.06],[-1,.16],[-.9,.26],[-.22,.44],[-.22,.62],[-.96,.72],[-1,.83],[-.9,.93],[-.2,1],[.5,.98],[.66,.93],[.66,.8],[.52,.76],[.2,.72],[.2,.4],[.52,.36],[.72,.3],[.72,.16],[.56,.1],[.18,.12],[.13,0]].map(q=>[q[0]*u,q[1]*h]);
 const head=tr(ex(poly(p),t,3*mm),0,18*mm,0);const g=merge([head,cyl(BAR*1.1,BAR*1.55,18*mm,0,10*mm,0),cyl(BAR*1.6,BAR*1.6,5*mm,0,0,0),cyl(r,r,H*.42,0,-H*.21,0)]);if(s<0)g.rotateZ(Math.PI);return g};
const keeper=(d,s)=>{const H=d.height*mm,W=d.width*mm,t=d.thickness*mm;const p=[[-.5,.5],[.5,.5],[.5,-.05],[.42,-.42],[.33,-.5],[.24,-.3],[.2,.12],[-.14,.12],[-.17,-.5],[-.46,-.5],[-.46,-.3],[-.5,-.2]].map(q=>[q[0]*W,q[1]*H]);
 const g=merge([ex(poly(p),t,4*mm),box(W*.22,H*.2,t*1.3,-W*.33,-H*.32,0,3*mm),box(W*.96,H*.16,t*1.18,0,H*.4,0,3*mm)]);if(s<0)g.rotateZ(Math.PI);return g};
const bracket=(d,n)=>{const H=d.height*mm,W=d.width*mm,t=d.thickness*mm,ro=26*mm;const s=new T.Shape();s.absarc(0,0,ro,Math.PI,0,true);s.lineTo(ro,-14*mm);s.lineTo(ro-t,-14*mm);s.lineTo(ro-t,0);s.absarc(0,0,ro-t,0,Math.PI,false);s.lineTo(-ro+t,-14*mm);s.lineTo(-ro,-14*mm);s.closePath();
 const a=[rx(ex(s,H,.8*mm,14),Math.PI/2)];
 const fw=W/2-ro+t;for(const q of[-1,1]){const f=rr(fw,H,8*mm);(n===4?[-H*.32,H*.32]:[0]).forEach(y=>f.holes.push(hole(0,y,5.5*mm)));a.push(tr(ex(f,t,.6*mm),q*(ro-t+fw/2),0,-13*mm))}
 (n===4?[-H*.3,H*.3]:[0]).forEach(y=>a.push(tr(rx(cyl(6*mm,6*mm,3*mm,0,0,0,14),Math.PI/2),0,y,ro+.4*mm)));return merge(a)};
const liner=d=>{const s=new T.Shape();const t=d.thickness*mm;s.absarc(0,0,BAR+t,Math.PI*.96,.04*Math.PI,true);s.absarc(0,0,BAR+.4*mm,.04*Math.PI,Math.PI*.96,false);s.closePath();const H=d.height*mm;const a=[rx(ex(s,H,0,14),Math.PI/2)];const n=Math.max(3,Math.round(H/(17*mm)));for(let i=0;i<n;i++)a.push(box(5*mm,7*mm,3*mm,BAR+t*.8,-H/2+(i+.5)*H/n,-1*mm));return merge(a)};
export const BUILD={
 corner:d=>cornerGeo(d),camL:d=>cam(d,1),camR:d=>cam(d,-1),keepL:d=>keeper(d,1),keepR:d=>keeper(d,-1),
 handle:d=>{const L=d.length*mm,w=d.width*mm,t=d.thickness*mm;const s=poly([[-.045,-.36],[.02,-.5],[.22,-.5],[.34,-.42],[.62,-.3],[1,-.22],[1,.22],[.62,.36],[.34,.5],[.22,.5],[.02,.5],[-.045,.36],[-.06,0]].map(q=>[q[0]*L,q[1]*w]));s.holes.push(hole(0,0,6*mm),hole(L*.24,0,8*mm),hole(L*.2,0,3*mm),hole(L*.28,0,3*mm));const g=ex(s,t,2*mm);
  const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/L;p.setZ(i,p.getZ(i)+14*mm*T.MathUtils.smoothstep(x,.3,.5))}g.computeVertexNormals();return merge([g,box(L*.36,w*.16,t*.7,L*.8,0,14*mm+t*.6,2*mm)])},
 hub:d=>{const H=d.height*mm,W=d.width*mm,t=d.thickness*mm;const f=rr(W,H,14*mm);f.holes.push(hole(4*mm,0,6*mm));return merge([tr(ex(f,t,1*mm),0,0,BAR+t/2+16*mm),tr(ex(f,t,1*mm),0,0,-BAR-t/2+4*mm),box(t,H*.94,2*BAR+18*mm,-W/2+t/2,0,10*mm,1.5*mm)])},
 catch:d=>{const H=d.height*mm,W=d.width*mm,t=d.thickness*mm;const a=rr(W*.72,H*.5,9*mm);a.holes.push(hole(0,-H*.06,9*mm));const b=rr(W,H*.42,11*mm);b.holes.push(hole(0,0,9*mm),hole(-W*.3,0,3*mm),hole(W*.3,0,3*mm));return merge([tr(ex(a,t,1*mm),0,-H*.27,0),tr(ex(b,t,1*mm),0,H*.24,14*mm),tr(rx(box(W*.7,H*.2,t),.8),0,-H*.005,7*mm),tr(rx(box(W*.96,H*.16,t),.7),0,H*.47,20*mm)])},
 plate:d=>{const H=d.height*mm,W=d.width*mm,t=d.thickness*mm;const s=rr(W,H,W/2);s.holes.push(hole(0,H*.4,6*mm),hole(0,-H*.4,6*mm),slot(W*.34,H*.16,W*.02,-H*.08));return merge([ex(s,t,1*mm),box(W*.16,H*.12,26*mm,-W*.36,H*.06,12*mm,2*mm),box(W*.62,t,20*mm,0,-H*.2,10*mm,1.5*mm)])},
 bush:d=>{const s=new T.Shape();s.absarc(0,0,d['outer diameter']*mm/2,0,Math.PI*2);s.holes.push(hole(0,0,d['inner diameter']*mm/2));return ex(s,d.height*mm,.8*mm,20)},
 brL:d=>bracket(d,4),brS:d=>bracket(d,2),spL:liner,spS:liner,
 rivet:d=>{const r=d['shank diameter']*mm/2,L=d.length*mm;const h=new T.SphereGeometry(r*2,18,8,0,Math.PI*2,0,Math.PI/2);h.scale(1,.6,1);h.translate(0,L/2,0);return rx(merge([h,cyl(r*2,r*2,2*mm,0,L/2-1*mm,0),cyl(r,r,L,0,0,0)]),Math.PI/2)},
 ring:d=>{const s=new T.Shape();s.absarc(0,0,d['outer diameter']*mm/2,0,Math.PI*2);s.holes.push(hole(0,0,BAR+.4*mm));return rx(ex(s,d.height*mm,1*mm,24),Math.PI/2)},
 hinge:d=>{const L=d.length*mm,H=d.height*mm,t=d.thickness*mm,r=d['pin diameter']*mm/2+8*mm;const p=poly([[.06,-.42],[.3,-.3],[.55,-.42],[1,-.34],[1,.34],[.55,.42],[.3,.3],[.06,.42]].map(q=>[q[0]*L,q[1]*H]));return merge([ex(p,t,2.5*mm),cyl(r,r,H,0,0,0),cyl(r-8*mm,r-8*mm,H*1.32,0,0,0,16),box(L*.4,H*.09,t*1.5,L*.72,H*.24,0,2*mm),box(L*.4,H*.09,t*1.5,L*.72,-H*.24,0,2*mm),box(L*.07,H*.5,t*1.5,L*.52,0,0,2*mm)])},
 gasket:(d,o={w:1.1,h:2.2})=>{const w=d.width*mm,t=d.thickness*mm;const s=rr(o.w,o.h,w*.6),i=rr(o.w-2*w,o.h-2*w,w*.4);s.holes.push(new T.Path(i.getPoints(6)));const s2=rr(o.w-w*.5,o.h-w*.5,w*.5),i2=rr(o.w-w*1.3,o.h-w*1.3,w*.4);s2.holes.push(new T.Path(i2.getPoints(6)));return merge([ex(s,t,2*mm,6),tr(ex(s2,t*.6,1*mm,6),0,0,t*.7)])},
 vent:d=>{const L=d.length*mm,H=d.height*mm,t=d.thickness*mm;const a=[box(L,H,4*mm,0,0,2*mm,1.5*mm),box(L*.78,H*.8,t,0,0,t/2,7*mm)];for(let i=0;i<9;i++)a.push(box(L*.05,H*.05,t*.06,-L*.32+i*L*.08,-H*.28,t));return merge(a)}
};
export function weight(k,d,p){if(!p.kg)return null;const a=p.d;return p.kg*(d.length*d.width*d.height)/(a.length*a.width*a.height)*Math.sqrt(d.wall/a.wall)}
function noise(size,fn){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),im=x.createImageData(size,size);for(let i=0;i<size*size;i++){const v=fn(i%size,i/size|0);im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
export function materials(){let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const g=noise(128,()=>150+rnd()*105);g.repeat.set(9,9);
 const spC=document.createElement('canvas');spC.width=spC.height=256;const x=spC.getContext('2d');x.fillStyle='#9a9a9a';x.fillRect(0,0,256,256);for(let i=0;i<420;i++){const v=140+rnd()*62|0;x.fillStyle=`rgb(${v},${v},${v})`;x.beginPath();const a=rnd()*256,b=rnd()*256,r=6+rnd()*16;for(let k=0;k<6;k++)x.lineTo(a+Math.cos(k+rnd())*r,b+Math.sin(k+rnd())*r);x.fill()}
 const sp=new T.CanvasTexture(spC);sp.wrapS=sp.wrapT=T.RepeatWrapping;sp.repeat.set(5,5);
 const M=(o)=>new T.MeshStandardMaterial(o);
 return{cast:M({color:0xa3adb5,metalness:.55,roughness:.62,roughnessMap:g,bumpMap:g,bumpScale:.35}),raw:M({color:0x8d9297,metalness:.9,roughness:.42,roughnessMap:g}),eg:M({color:0xc9d2d6,metalness:.88,roughness:.42,roughnessMap:g}),hdg:M({color:0xbcc6cb,metalness:.8,roughness:.6,roughnessMap:sp}),ss:M({color:0xdadcdd,metalness:1,roughness:.24}),poly:M({color:0x23272b,metalness:0,roughness:.6}),epdm:M({color:0x1c1f22,metalness:0,roughness:.85}),abs:M({color:0xdfe4e6,metalness:0,roughness:.5})}}

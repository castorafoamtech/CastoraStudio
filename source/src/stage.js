import * as T from 'three';
import {C} from './theme.js';
import horizURL from './horizontal.webp';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Photoreal yard: a container terminal at sunset. Everything is drawn in code, sizes are real metres.
export const MOODS={
 sunset:{name:'Sunset harbour',top:'#2B47A6',mid:'#DA5C95',low:'#FF9440',low2:'#FF9E7A',cl:'#FFB56A',cd:'#5E3F85',ground:'#E6E0DC',fog:'#E9A38E',sun:'#FFC489',sunI:3.6,sky:.7,dir:[-6,1.55,5],set:'port',clouds:1,water:'#1A3A63'},
 harbour:{name:'Harbour day',top:'#1C62C6',mid:'#6AB2EA',low:'#D9EEF9',low2:'#CBE4F4',cl:'#FFFFFF',cd:'#A9BFD4',ground:'#CFCBC4',fog:'#C8DDEB',sun:'#FFF1DA',sunI:3.2,sky:1,dir:[5.4,6.6,9],set:'port',clouds:.75,water:'#0E4E80'},
 studio:{name:'Clean studio',top:'#8FA3B1',mid:'#C3CDD2',low:'#D9DFE1',low2:'#D9DFE1',cl:'#FFFFFF',cd:'#DDDDDD',ground:'#B9C2C6',fog:'#CAD3D7',sun:'#FFF6EA',sunI:2.9,sky:1.2,dir:[4,9,7],set:'show',clouds:0}};
export const MOOD_ALIAS={golden:'sunset',energy:'sunset'};
// real-world liveries, a little brighter than life
const BOX=['#D7262B','#1E5BB8','#0E8F5A','#F2A516','#E8641B','#0A9DB8','#C51E79','#3FA0D6','#E6E4DD','#8E9AA3','#B5221F','#F4C21B','#176B4A','#24408E'];
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function rnd(seed){let s=seed;return()=>(s=s*16807%2147483647)/2147483647}
// height canvas to tangent-space normal map
function toNormal(c,str){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,o=cv(w,h),x=o.getContext('2d'),im=x.createImageData(w,h),H=(i,j)=>d[(((j+h)%h)*w+((i+w)%w))*4]/255;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const nx=-(H(i+1,j)-H(i-1,j))*str,ny=(H(i,j+1)-H(i,j-1))*str,l=Math.hypot(nx,ny,1),k=(j*w+i)*4;im.data[k]=(nx/l*.5+.5)*255;im.data[k+1]=(ny/l*.5+.5)*255;im.data[k+2]=(1/l*.5+.5)*255;im.data[k+3]=255}x.putImageData(im,0,0);return o}
const tex=(c,srgb=true,rep=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
// ---------- surfaces ----------
function concrete(){const r=rnd(5),S=1024,c=cv(S,S),x=c.getContext('2d'),hc=cv(S,S),h=hc.getContext('2d');x.fillStyle='#b4b2ae';x.fillRect(0,0,S,S);h.fillStyle='#808080';h.fillRect(0,0,S,S);
 for(let i=0;i<380;i++){const a=r()*S,b=r()*S,s=20+r()*160;const g=x.createRadialGradient(a,b,0,a,b,s);const v=r()>.5?'255,255,255':'70,62,55';g.addColorStop(0,`rgba(${v},${.05+r()*.05})`);g.addColorStop(1,`rgba(${v},0)`);x.fillStyle=g;x.fillRect(a-s,b-s,s*2,s*2)}
 for(let i=0;i<60000;i++){const a=r()*S,b=r()*S,v=r();x.fillStyle=v>.5?`rgba(255,255,255,${v*.18})`:`rgba(40,36,32,${(1-v)*.2})`;x.fillRect(a,b,1+r()*1.6,1+r()*1.6);if(i%3===0){h.fillStyle=v>.5?'#8a8a8a':'#747474';h.fillRect(a,b,2,2)}}
 for(let i=0;i<7;i++){const a=r()*S,b=r()*S,s=30+r()*90;const g=x.createRadialGradient(a,b,0,a,b,s);g.addColorStop(0,'rgba(30,26,22,.26)');g.addColorStop(.6,'rgba(30,26,22,.1)');g.addColorStop(1,'rgba(30,26,22,0)');x.fillStyle=g;x.beginPath();x.ellipse(a,b,s,s*(.5+r()*.5),r()*3,0,7);x.fill()}
 x.lineCap='round';for(let i=0;i<5;i++){x.strokeStyle='rgba(25,22,20,.07)';x.lineWidth=14+r()*10;x.beginPath();const y=r()*S;x.moveTo(-20,y);x.bezierCurveTo(S*.3,y+(r()-.5)*300,S*.7,y+(r()-.5)*300,S+20,y+(r()-.5)*200);x.stroke()}
 for(const q of[0,512]){for(const[ctx,col,w]of[[x,'rgba(60,55,50,.55)',3],[h,'#3a3a3a',5]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(q,0);ctx.lineTo(q,S);ctx.moveTo(0,q);ctx.lineTo(S,q);ctx.stroke()}}
 for(let i=0;i<16;i++){let a=r()*S,b=r()*S;x.strokeStyle='rgba(35,30,26,.45)';h.strokeStyle='#505050';x.lineWidth=1.1;h.lineWidth=2;x.beginPath();h.beginPath();x.moveTo(a,b);h.moveTo(a,b);let d=r()*6;for(let k=0;k<20;k++){d+=(r()-.5)*1.2;a+=Math.cos(d)*9;b+=Math.sin(d)*9;x.lineTo(a,b);h.lineTo(a,b)}x.stroke();h.stroke()}
 return{map:tex(c),nrm:tex(toNormal(hc,3.2),false)}}
// container side: grime map for the whole wall, corrugation as a repeating normal map
function boxTex(){const r=rnd(9),W=1024,Hh=256,c=cv(W,Hh),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,Hh);
 {const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'rgba(255,255,255,.0)');g.addColorStop(.75,'rgba(90,70,55,.0)');g.addColorStop(1,'rgba(90,70,55,.28)');x.fillStyle=g;x.fillRect(0,0,W,Hh)}
 for(let i=0;i<150;i++){const a=r()*W,len=Hh*(.2+r()*.8),w=2+r()*9;const g=x.createLinearGradient(0,0,0,len);g.addColorStop(0,`rgba(70,55,45,${.06+r()*.12})`);g.addColorStop(1,'rgba(70,55,45,0)');x.fillStyle=g;x.fillRect(a,0,w,len)}
 for(let i=0;i<260;i++){const a=r()*W,b=Hh-Math.pow(r(),2.5)*Hh,s=1+r()*4;x.fillStyle=`rgba(${110+r()*40|0},${55+r()*25|0},30,${.25+r()*.4})`;x.beginPath();x.ellipse(a,b,s,s*(.5+r()),r()*3,0,7);x.fill();if(r()>.75){const g=x.createLinearGradient(0,b,0,b+18);g.addColorStop(0,'rgba(120,60,30,.25)');g.addColorStop(1,'rgba(120,60,30,0)');x.fillStyle=g;x.fillRect(a-1,b,2+s,18)}}
 for(let i=0;i<22;i++){const a=r()*W,b=r()*Hh,s=10+r()*40;const g=x.createRadialGradient(a,b,0,a,b,s);g.addColorStop(0,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(a-s,b-s,s*2,s*2)}
 x.fillStyle='rgba(255,255,255,.55)';x.fillRect(W*.06,Hh*.12,W*.11,Hh*.045);x.fillRect(W*.06,Hh*.19,W*.07,Hh*.03);
 const hc=cv(512,8),h=hc.getContext('2d');for(let i=0;i<512;i++){const p=(i%64)/64;let v=p<.26?1:p<.5?1-(p-.26)/.24:p<.76?0:(p-.76)/.24;h.fillStyle=`rgb(${v*255|0},${v*255|0},${v*255|0})`;h.fillRect(i,0,1,8)}
 // door end
 const D=512,dc=cv(D,D),d=dc.getContext('2d'),dh=cv(D,D),e=dh.getContext('2d');d.fillStyle='#fff';d.fillRect(0,0,D,D);e.fillStyle='#808080';e.fillRect(0,0,D,D);
 for(let k=0;k<5;k++){const y=D*(.08+k*.19);for(const[ctx,a,b]of[[d,'rgba(0,0,0,.07)','rgba(255,255,255,.18)'],[e,'#5a5a5a','#a8a8a8']]){ctx.fillStyle=a;ctx.fillRect(0,y,D,D*.025);ctx.fillStyle=b;ctx.fillRect(0,y+D*.025,D,D*.05)}}
 d.fillStyle='rgba(20,15,10,.75)';d.fillRect(D/2-2,0,4,D);e.fillStyle='#202020';e.fillRect(D/2-3,0,6,D);
 for(const z of[-1,1])for(let k=0;k<4;k++){const y=D*(.08+k*.27);d.fillStyle='rgba(0,0,0,.22)';d.fillRect(z<0?2:D-22,y,20,26);e.fillStyle='#d0d0d0';e.fillRect(z<0?2:D-22,y,20,26)}
 {const g=d.createLinearGradient(0,D*.7,0,D);g.addColorStop(0,'rgba(80,62,48,0)');g.addColorStop(1,'rgba(80,62,48,.32)');d.fillStyle=g;d.fillRect(0,0,D,D)}
 for(let i=0;i<60;i++){const a=r()*D,len=D*(.1+r()*.5);const g=d.createLinearGradient(0,0,0,len);g.addColorStop(0,`rgba(70,55,45,${.05+r()*.1})`);g.addColorStop(1,'rgba(70,55,45,0)');d.fillStyle=g;d.fillRect(a,0,2+r()*6,len)}
 d.fillStyle='rgba(255,255,255,.7)';d.fillRect(D*.08,D*.42,D*.12,D*.07);d.fillStyle='rgba(255,255,255,.6)';d.fillRect(D*.6,D*.1,D*.3,D*.05);d.fillRect(D*.6,D*.17,D*.22,D*.03);
 return{side:tex(c,true,false),corr:tex(toNormal(hc,9),false),door:tex(dc,true,false),doorN:tex(toNormal(dh,4),false,false)}}
// geometry for one container size: body with grime and corrugation, painted frame, galvanised door gear
function boxGeo(L,H,W){const b=new T.BoxGeometry(L-.03,H-.07,W-.05),p=b.attributes.position,n=b.attributes.normal,uv1=new Float32Array(p.count*2),P=2.224;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);if(Math.abs(n.getZ(i))>.5){uv1[i*2]=(X+L/2)/P;uv1[i*2+1]=(Y+H/2)/H}else if(Math.abs(n.getX(i))>.5){uv1[i*2]=(Z+W/2)/P;uv1[i*2+1]=(Y+H/2)/H}else{uv1[i*2]=(X+L/2)/P*1.3;uv1[i*2+1]=(Z+W/2)/W}}b.setAttribute('uv1',new T.BufferAttribute(uv1,2));
 const parts=[],add=(g,v)=>{const c=new Float32Array(g.attributes.position.count*3).fill(v);g.setAttribute('color',new T.BufferAttribute(c,3));g.deleteAttribute('uv');parts.push(g)},bx=(w,h,d,x,y,z,v)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);add(g,v)};
 for(const sx of[-1,1])for(const sz of[-1,1]){bx(.17,H-.2,.17,sx*(L/2-.085),0,sz*(W/2-.085),.9);for(const sy of[-1,1])bx(.178,.118,.162,sx*(L/2-.089),sy*(H/2-.059),sz*(W/2-.081),.62)}
 for(const sz of[-1,1]){bx(L-.36,.11,.1,0,H/2-.055,sz*(W/2-.05),.92);bx(L-.36,.16,.1,0,-H/2+.08,sz*(W/2-.05),.7)}for(const sx of[-1,1]){bx(.1,.17,W-.33,sx*(L/2-.05),H/2-.085,0,.9);bx(.1,.18,W-.33,sx*(L/2-.05),-H/2+.09,0,.7)}
 const f=mergeGeometries(parts);const hw=[];const cy=(r,h,x,y,z)=>{const g=new T.CylinderGeometry(r,r,h,8);g.deleteAttribute('uv');g.translate(x,y,z);hw.push(g)},hb=(w,h,d,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);g.deleteAttribute('uv');g.translate(x,y,z);hw.push(g)};
 for(const z of[-.95,-.33,.33,.95]){cy(.019,H-.32,L/2+.03,0,z);hb(.05,.06,.12,L/2+.03,H/2-.2,z);hb(.05,.06,.12,L/2+.03,-H/2+.2,z);for(const y of[-.95,.95])hb(.03,.05,.16,L/2+.02,y,z);hb(.03,.04,.42,L/2+.055,-.12,z+(z>0?-.18:.18))}
 return{body:b,frame:f,hw:mergeGeometries(hw)}}
export function createStage(){
 const scene=new T.Scene(),far=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.05,1600);
 const skyU={top:{value:new T.Color()},mid:{value:new T.Color()},low:{value:new T.Color()},low2:{value:new T.Color()},cl:{value:new T.Color()},cd:{value:new T.Color()},sun:{value:new T.Vector3()},sc:{value:new T.Color()},t:{value:0},clouds:{value:1},fogc:{value:new T.Color()},water:{value:new T.Color()}};
 const NOISE='float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.03+3.1)*.26+n(p*4.07+7.3)*.13+n(p*8.1+1.7)*.07+n(p*16.3)*.04;}';
 const SKY=`uniform vec3 top,mid,low,low2,cl,cd,sun,sc,fogc,water;uniform float t,clouds;${NOISE}
 float azf(vec3 v){vec2 a=normalize(v.xz+vec2(1e-5)),b=normalize(sun.xz+vec2(1e-5));return clamp(dot(a,b)*.5+.5,0.,1.);}
 vec3 grad(vec3 v){float y=max(v.y,0.),k=pow(azf(v),2.2);vec3 hor=mix(low2,low,k);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.1,.55,y));float s=max(dot(v,sun),0.);c+=sc*(pow(s,6.)*.28+pow(s,64.)*.55);return c;}`;
 const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;${SKY}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.),az=azf(v);vec3 c=grad(v);
   vec2 p=v.xz/(y+.09);vec2 q=p*.32+vec2(t*.004,0.);
   float w=sin(q.x*2.1+q.y*.7+fb(q*.6)*4.2)*.5+.5;float f=fb(vec2(q.x*.75,q.y*3.4+w*1.7));
   float band=smoothstep(.34,.58,f)*smoothstep(.01,.06,y)*(1.-smoothstep(.55,.95,y))*clouds;
   float f2=fb(vec2(q.x*1.6,q.y*7.+w*2.6)+5.);float high=smoothstep(.44,.7,f2)*smoothstep(.1,.25,y)*(1.-smoothstep(.6,.95,y))*clouds*.55;
   float lit=clamp(pow(az,1.2)*.7+(1.-smoothstep(0.,.35,y))*.45,0.,1.);float core=smoothstep(.48,.85,f);
   vec3 cc=mix(cl,cd,core*(1.-lit*.45));cc=mix(cc,cl*1.25,(1.-core)*lit*.5);c=mix(c,cc,band*.95);c=mix(c,mix(cd,cl,lit*1.1),high);
   float s=max(dot(v,sun),0.);c+=sc*smoothstep(.99965,.99985,s)*5.*clouds;
   c=mix(c,fogc,(1.-smoothstep(0.,.045,y))*.55);gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`});
 const sky=new T.Mesh(new T.SphereGeometry(1200,40,24),skyM);sky.frustumCulled=false;far.add(sky);
 const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.018;sun.shadow.radius=4;scene.add(sun,sun.target);
 const hemi=new T.HemisphereLight(0xffffff,0xa09a90,.9);scene.add(hemi);const sun2=new T.DirectionalLight(),hemi2=new T.HemisphereLight();far.add(sun2,sun2.target,hemi2);
 const r=rnd(11);
 // ground
 const cr=concrete();const gMap=cr.map.clone(),gN=cr.nrm.clone();gMap.repeat.set(100,34);gN.repeat.set(100,34);const gm=new T.MeshStandardMaterial({map:gMap,normalMap:gN,normalScale:new T.Vector2(.6,.6),roughness:.88});const ground=new T.Mesh(new T.PlaneGeometry(800,272),gm);ground.rotation.x=-Math.PI/2;ground.position.z=52;ground.receiveShadow=true;far.add(ground);
 const ac=cv(256,256);{const g=ac.getContext('2d'),q=g.createRadialGradient(128,128,40,128,128,127);q.addColorStop(0,'#fff');q.addColorStop(.55,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,256,256)}const nt=cr.map.clone(),nn=cr.nrm.clone(),near=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({map:nt,normalMap:nn,normalScale:new T.Vector2(.6,.6),alphaMap:new T.CanvasTexture(ac),transparent:true,roughness:.85,depthWrite:false}));near.rotation.x=-Math.PI/2;near.receiveShadow=true;near.renderOrder=-2;scene.add(near);
 // yard bay markings painted on the concrete, worn
 const pc=cv(2048,1024),pt=tex(pc,true,false);const pad=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({map:pt,transparent:true,depthWrite:false,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2}));pad.rotation.x=-Math.PI/2;pad.position.y=.004;pad.receiveShadow=true;scene.add(pad);
 function setPad(L,W,H,k,mm){const PW=L+6,PD=W+5,q=Math.min(2048/PW,150);pc.width=Math.round(PW*q);pc.height=Math.round(PD*q);pt.dispose();const g=pc.getContext('2d'),X=v=>(v+PW/2)*q,Y=v=>(v+PD/2)*q;g.clearRect(0,0,pc.width,pc.height);const yl='#F2B417',wh='#F4F1EA',lw=q*.14;
  g.fillStyle=yl;const ex=.6,ez=.6;for(const a of[-1,1])for(const b of[-1,1]){const cx=X(a*(L/2+ex)),cz=Y(b*(W/2+ez));g.fillRect(Math.min(cx,cx-a*q*1.6),cz-lw/2,q*1.6,lw);g.fillRect(cx-lw/2,Math.min(cz,cz-b*q*1.1),lw,q*1.1)}
  g.fillStyle=wh;g.fillRect(X(-L/2-ex),Y(W/2+1.55),(L+2*ex)*q,q*.12);g.fillRect(X(-L/2-ex),Y(-W/2-1.55)-q*.12,(L+2*ex)*q,q*.12);
  g.font=`700 ${q*.62}px "Archivo Wide", Archivo, sans-serif`;g.textAlign='left';g.fillStyle=wh;g.fillText('B 14',X(-L/2-ex+.15),Y(W/2+1.32));g.save();g.translate(X(L/2+ex-.15),Y(-W/2-1.32));g.rotate(Math.PI);g.fillText('B 14',0,0);g.restore();g.globalAlpha=.75;g.font=`600 ${q*.32}px "IBM Plex Sans", sans-serif`;g.textAlign='right';g.fillText(`${mm.L} × ${mm.W} MM`,X(L/2+ex-.15),Y(W/2+1.3));g.globalAlpha=1;
  g.globalCompositeOperation='destination-out';const rr=rnd(3);for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,0,0,${.2+rr()*.6})`;const s=1+rr()*q*.07;g.fillRect(rr()*pc.width,rr()*pc.height,s,s*(.4+rr()))}g.globalCompositeOperation='source-over';pad.scale.set(PW,PD,1);pt.needsUpdate=true}
 const port=new T.Group(),show=new T.Group();far.add(port,show);const anim=[];
 const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.25,...o});
 const tx=boxTex(),G20=boxGeo(6.058,2.591,2.438),G40=boxGeo(12.192,2.591,2.438);
 const side=new T.MeshStandardMaterial({map:tx.side,normalMap:tx.corr,normalScale:new T.Vector2(1.1,1.1),roughness:.62,metalness:.18});tx.corr.channel=1;
 const end=new T.MeshStandardMaterial({map:tx.door,normalMap:tx.doorN,roughness:.6,metalness:.18});const back=side;
 const bodyM=[end,back,side,side,side,side],frameM=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:.22}),hwM=M('#C7CDD1',{metalness:.75,roughness:.42});
 // ---------- harbour ----------
 const slots=[],col=(x,z,n,len,rot=r()>.5?Math.PI:0)=>{for(let k=0;k<n;k++){const c0=new T.Color(BOX[r()*BOX.length|0]);c0.offsetHSL(0,(r()-.5)*.06,(r()-.5)*.06);slots.push({x,y:1.2955+k*2.596,z,len,rot,c:c0})}return n};
 const foot=[];const block=(x0,x1,z0,rows,hmax,seed=0)=>{let x=x0;while(x+12.2<=x1){const bay40=r()>.3;for(let w=0;w<rows;w++){const z=z0-w*2.56,hh=1+(r()*hmax|0);if(r()<.08)continue;if(bay40){col(x+6.1,z,hh,12.192)}else{const a=1+(r()*hmax|0);col(x+3.05,z,hh,6.058);col(x+9.15,z,a,6.058);foot.push([x+3.05,z,6.06,hh]);foot.push([x+9.15,z,6.06,a]);continue}foot.push([x+6.1,z,12.2,hh])}x+=12.6;if(((x-x0)/12.6|0)%4===0)x+=7}};
 block(-96,96,-30,4,2);block(-96,96,-42,3,3);block(-96,96,47,6,4);block(-110,-40,12,5,3);block(40,110,12,5,3);
 // ship at the berth, containers on deck
 const ship=new T.Group();{const h=new T.Shape();h.moveTo(-118,-6);h.lineTo(104,-6);h.quadraticCurveTo(116,-4,121,9);h.lineTo(-114,9);h.quadraticCurveTo(-120,4,-118,-6);const hg=new T.ExtrudeGeometry(h,{depth:32,bevelEnabled:false,curveSegments:10});hg.translate(0,0,-16);const hull=new T.Mesh(hg,M('#1F3D78',{metalness:.35,roughness:.48}));ship.add(hull);
  const red=new T.Mesh(new T.BoxGeometry(224,.9,32.2),M('#A8201C',{roughness:.6}));red.position.set(0,-1.75,0);ship.add(red);const wl=new T.Mesh(new T.BoxGeometry(234,.35,32.3),M('#F2F2F0'));wl.position.set(1,8.8,0);ship.add(wl);
  const ac2=cv(256,512),a=ac2.getContext('2d');a.fillStyle='#F3F3F1';a.fillRect(0,0,256,512);for(let i=0;i<9;i++){a.fillStyle='#253446';a.fillRect(10,30+i*52,236,14);a.fillStyle='rgba(255,190,120,.6)';for(let k=0;k<12;k++)if((i*7+k*3)%5===0)a.fillRect(14+k*19,32+i*52,10,10)}const accT=tex(ac2,true,false);const acc=new T.Mesh(new T.BoxGeometry(12,26,26),[M('#F3F3F1',{map:accT}),M('#F3F3F1',{map:accT}),M('#F3F3F1'),M('#F3F3F1'),M('#F3F3F1',{map:accT}),M('#F3F3F1',{map:accT})]);acc.position.set(-96,22,0);ship.add(acc);const br=new T.Mesh(new T.BoxGeometry(6,2.4,38),M('#F3F3F1'));br.position.set(-94,34.6,0);ship.add(br);
  const fun=new T.Mesh(new T.BoxGeometry(7,12,6),M('#1F3D78'));fun.position.set(-106,30,0);ship.add(fun);const fb2=new T.Mesh(new T.BoxGeometry(7.1,2.2,6.1),M('#E8641B'));fb2.position.set(-106,32,0);ship.add(fb2);
  for(let i=0;i<14;i++){const bx=-78+i*13.4;for(let w=0;w<12;w++){const z=-14+w*2.56,n=2+((i*5+w*3)%3);for(let k=0;k<n;k++){const c0=new T.Color(BOX[(i*3+w*5+k*7+(i*k))%BOX.length]);slots.push({x:bx,y:9.2+1.2955+k*2.596,z,len:12.192,rot:0,c:c0,ship:1})}}}
  ship.position.set(80,-1.2,-104)}port.add(ship);slots.filter(s=>s.ship).forEach(s=>{s.x+=80;s.y+=-1.2;s.z+=-104});
 const inst=(G,list)=>{const m4=new T.Matrix4(),q=new T.Quaternion(),one=new T.Vector3(1,1,1),body=new T.InstancedMesh(G.body,bodyM,list.length),fr=new T.InstancedMesh(G.frame,frameM,list.length),hw=new T.InstancedMesh(G.hw,hwM,list.length);list.forEach((s,i)=>{m4.compose(new T.Vector3(s.x,s.y,s.z),q.setFromAxisAngle(new T.Vector3(0,1,0),s.rot),one);for(const m of[body,fr,hw])m.setMatrixAt(i,m4);body.setColorAt(i,s.c);fr.setColorAt(i,s.c)});for(const m of[body,fr,hw]){m.frustumCulled=false;m.receiveShadow=true;port.add(m)}};
 inst(G20,slots.filter(s=>s.len<7));inst(G40,slots.filter(s=>s.len>7));
 // Castora branding on both long sides of every yard and ship container; navy lettering on pale boxes
 {const lc=cv(1200,400),dc=cv(1200,400),lt=tex(lc,true,false),dt=tex(dc,true,false),im=new Image();im.onload=()=>{lc.getContext('2d').drawImage(im,0,0,1200,400);const g=dc.getContext('2d');g.drawImage(im,0,0,1200,400);g.globalCompositeOperation='source-atop';g.fillStyle='#14284F';g.fillRect(392,0,808,400);lt.needsUpdate=dt.needsUpdate=true};im.src=horizURL;
  const lm=o=>new T.MeshStandardMaterial({map:o,transparent:true,alphaTest:.04,roughness:.6,metalness:.1,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});const pale=c=>.3*c.r+.59*c.g+.11*c.b>.5;
  for(const[dark,mat]of[[false,lm(lt)],[true,lm(dt)]]){const list=slots.filter(s=>pale(s.c)===dark),pg=new T.PlaneGeometry(1,1),m=new T.InstancedMesh(pg,mat,list.length*2),m4=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0);list.forEach((s,i)=>{const w=s.len>7?4.6:3.3,h=w/3;for(const sd of[0,1]){const a=s.rot+sd*Math.PI,o=new T.Vector3(s.len>7?-2.4:-.9,.08,1.205).applyAxisAngle(Y,a);m4.compose(new T.Vector3(s.x+o.x,s.y+o.y,s.z+o.z),q.setFromAxisAngle(Y,a),new T.Vector3(w,h,1));m.setMatrixAt(i*2+sd,m4)}});m.frustumCulled=false;m.renderOrder=1;port.add(m)}}
 // soft ground shadows under the stacks
 const sc0=cv(128,128);{const g=sc0.getContext('2d');g.filter='blur(10px)';g.fillStyle='#fff';g.fillRect(22,22,84,84)}const shM=new T.MeshBasicMaterial({color:'#1a1210',alphaMap:new T.CanvasTexture(sc0),transparent:true,opacity:.34,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),shadows=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),shM,foot.length);shadows.frustumCulled=false;shadows.renderOrder=-1;port.add(shadows);
 function castShadows(dir){const d=new T.Vector3(-dir.x,0,-dir.z).normalize(),k=Math.min(3.2,Math.hypot(dir.x,dir.z)/Math.max(.2,dir.y)),m4=new T.Matrix4(),q=new T.Quaternion();foot.forEach((f,i)=>{const s=f[3]*2.6*k*.75,cx=f[0]+d.x*s/2,cz=f[1]+d.z*s/2;m4.compose(new T.Vector3(cx,.012,cz),q,new T.Vector3((f[2]+.6+Math.abs(d.x)*s)*1.25,1,(3.0+Math.abs(d.z)*s)*1.25));shadows.setMatrixAt(i,m4)});shadows.instanceMatrix.needsUpdate=true}
 // quay, fenders, bollards, painted lanes
 {const qw=new T.Mesh(new T.BoxGeometry(900,6,4),M('#8B8680',{metalness:0,roughness:.95}));qw.position.set(0,-3,-82);port.add(qw);const g=[];const bb=(w,h,d,x,y,z)=>{const q=new T.BoxGeometry(w,h,d);q.translate(x,y,z);g.push(q)};for(let i=-26;i<=26;i++){bb(1.6,1.8,.7,i*15,-1.6,-84.3)}port.add(new T.Mesh(mergeGeometries(g),M('#1C1C1E',{metalness:0,roughness:.9})));const bo=[];for(let i=-26;i<=26;i++){const c=new T.CylinderGeometry(.32,.4,.7,14);c.translate(i*15+7,.35,-82.8);bo.push(c)}port.add(new T.Mesh(mergeGeometries(bo),M('#2A2C30',{metalness:.5,roughness:.5})));
  const ln=[];const ls=(w,d,x,z)=>{const q=new T.PlaneGeometry(w,d).rotateX(-Math.PI/2);q.translate(x,.008,z);ln.push(q)};for(const z of[-24,-50,-79,28,49])ls(400,.18,0,z);for(let i=-40;i<40;i++)ls(3,.16,i*6,-64);port.add(new T.Mesh(mergeGeometries(ln),new T.MeshStandardMaterial({color:'#E9B21A',roughness:.7,polygonOffset:true,polygonOffsetFactor:-1})));
  for(const z of[-53.4,-80.4]){const rl=new T.Mesh(new T.BoxGeometry(800,.12,.16),M('#6E6A66',{metalness:.8,roughness:.35}));rl.position.set(0,.06,z);port.add(rl)}}
 // sea
 const seaU={...skyU};const sea=new T.Mesh(new T.PlaneGeometry(2400,1600),new T.ShaderMaterial({uniforms:seaU,vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`varying vec3 w;${SKY}
  void main(){vec2 p=w.xz;float d=distance(cameraPosition,w);float fade=1.-smoothstep(80.,700.,d);
   vec2 g1=vec2(fb(p*vec2(.09,.22)+vec2(t*.05,t*.03)),fb(p*vec2(.09,.22)+vec2(4.,t*.04)))-.5,g2=vec2(fb(p*vec2(.35,.8)-vec2(t*.09,0.)),fb(p*vec2(.35,.8)+vec2(9.,t*.07)))-.5;
   vec3 nn=normalize(vec3((g1.x*.6+g2.x*.35)*fade,1.,(g1.y*.6+g2.y*.35)*fade));vec3 v=normalize(cameraPosition-w),rr=reflect(-v,nn);rr.y=abs(rr.y)+.02;
   float fr=.03+.97*pow(1.-max(dot(nn,v),0.),5.);vec3 c=mix(water,grad(normalize(rr))*.92,clamp(fr*1.15,0.,1.));c+=sc*pow(max(dot(normalize(rr),sun),0.),260.)*4.*clouds;
   c=mix(c,fogc,smoothstep(120.,1100.,d)*.85);gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   }`}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-2.2,-882);port.add(sea);
 // far shore with a second terminal and hills
 {const g=[],bb=(w,h,d,x,y,z)=>{const q=new T.BoxGeometry(w,h,d);q.translate(x,y,z);g.push(q)};bb(2400,6,60,0,0,-760);for(let i=0;i<40;i++)bb(20+r()*40,6+r()*26,14,-1000+i*52+r()*20,6,-745);for(let i=0;i<9;i++){const x=-380+i*90;bb(2,46,2,x-8,23,-728);bb(2,46,2,x+8,23,-728);bb(2,3,80,x,46,-735)}const m=new T.Mesh(mergeGeometries(g),M('#6E6A80',{metalness:0,roughness:1}));port.add(m);
  const hl=new T.Mesh(new T.SphereGeometry(1,40,16),M('#6A6880',{metalness:0,roughness:1}));hl.scale.set(600,70,80);hl.position.set(-300,-20,-860);port.add(hl);const h2=hl.clone();h2.scale.set(500,95,80);h2.position.set(420,-30,-900);port.add(h2)}
 // ship-to-shore cranes, real proportions, with a trolley that works
 const craneM=M('#D9342B',{roughness:.5,metalness:.35}),whiteM=M('#EDEDEA',{roughness:.5,metalness:.2}),darkM=M('#2A2E34',{roughness:.6,metalness:.4}),cableM=M('#3A3A3A',{metalness:.8,roughness:.4});
 [34,88,142].forEach((cx,n)=>{const g=new T.Group(),red=[],wht=[],drk=[],bb=(a,w,h,d,x,y,z,rx=0,ry=0,rz=0)=>{const q=new T.BoxGeometry(w,h,d);q.rotateX(rx);q.rotateY(ry);q.rotateZ(rz);q.translate(x,y,z);a.push(q)},beam=(a,p,q,t=.7)=>{const v=q.clone().sub(p),l=v.length(),b=new T.BoxGeometry(t,l,t);b.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));b.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2);a.push(b)},V=(x,y,z)=>new T.Vector3(x,y,z);
  const zs=-80.4,zl=-53.4;for(const x of[-9,9])for(const z of[zs,zl]){bb(red,1.6,40,1.6,x,20,z);bb(drk,3.2,1.6,4.5,x,.9,z)}for(const z of[zs,zl]){bb(red,19.6,2.4,2,0,40,z);bb(red,19.6,1.6,1.6,0,13,z)}for(const x of[-9,9]){bb(red,1.6,2,28.6,x,40,(zs+zl)/2);bb(red,1.2,1.2,28.6,x,13,(zs+zl)/2);beam(red,V(x,13,zl),V(x,40,zs),.8);beam(red,V(x,13,zs),V(x,40,zl),.8)}
  for(const x of[-4.5,4.5])bb(red,1.4,2.6,170,x,44,-104);for(let i=0;i<26;i++)beam(red,V(-4.5,43,-30-i*6.6),V(4.5,45,-33.3-i*6.6),.32);bb(red,10.4,.5,170,0,45.5,-104);
  for(const x of[-5,5]){beam(red,V(x,46,zl+1),V(0,74,(zs+zl)/2),1.3);beam(red,V(x,46,zs-1),V(0,74,(zs+zl)/2),1.3)}bb(red,2,3,2,0,75,(zs+zl)/2);beam(cableM===0?red:drk,V(0,75,-67),V(0,45.6,-186),.16);beam(drk,V(0,75,-67),V(0,45.6,-130),.16);beam(drk,V(0,75,-67),V(0,45.6,-22),.16);
  bb(wht,9,6,14,0,49,-40);bb(wht,9.4,.6,14.4,0,52.2,-40);bb(drk,9.1,1,14.1,0,47,-40);for(let i=0;i<6;i++)bb(drk,9.2,.9,.3,0,49.5,-34.5-i*2.1);
  g.add(new T.Mesh(mergeGeometries(red),craneM),new T.Mesh(mergeGeometries(wht),whiteM),new T.Mesh(mergeGeometries(drk),darkM));
  const tr=new T.Group(),tq=[];bb(tq,7,2.4,5,0,0,0);bb(tq,2.6,2.4,2.6,0,-2.8,1.6);const tm=new T.Mesh(mergeGeometries(tq),whiteM);tr.add(tm);const glass=new T.Mesh(new T.BoxGeometry(2.7,1.2,2.7),M('#3B5068',{metalness:.9,roughness:.1}));glass.position.set(0,-2.6,1.6);tr.add(glass);tr.position.y=42;g.add(tr);
  const sp=new T.Group(),sq=[];bb(sq,12.2,.7,2.5,0,0,0);const spr=new T.Mesh(mergeGeometries(sq),M('#E6A51A',{metalness:.4,roughness:.5}));sp.add(spr);const box=new T.Mesh(G40.body,bodyM);box.position.y=-1.65;const bf=new T.Mesh(G40.frame,frameM);bf.position.y=-1.65;const bc=new T.Color(BOX[(n*5+3)%BOX.length]);box.material=bodyM.map(m=>{const c=m.clone();c.color.copy(bc);return c});bf.material=frameM.clone();bf.material.color.copy(bc);sp.add(box,bf);g.add(sp);const cab=[];for(const x of[-5,5])for(const z of[-1,1])cab.push(new T.Mesh(new T.CylinderGeometry(.05,.05,1,5),cableM));cab.forEach(c=>g.add(c));
  g.position.set(cx,0,0);g.rotation.y=0;port.add(g);
  anim.push(['port',t=>{const u=(t*.012+n*.27)%1,mv=a=>a*a*(3-2*a),z=u<.35?-60-48*mv(u/.35):u<.5?-108:u<.85?-108+48*mv((u-.5)/.35):-60;const hoist=u<.35?25:u<.5?25-14*Math.sin((u-.35)/.15*Math.PI):u<.85?25:25-14*Math.sin((u-.85)/.15*Math.PI);tr.position.z=z;sp.position.set(0,hoist+6,z);box.visible=bf.visible=u<.42||u>.93;cab.forEach((c,i)=>{const x=i<2?-5:5,l=42-hoist-6;c.scale.y=l;c.position.set(x*.45,hoist+6+l/2,z+(i%2?1:-1))})}])});
 // gantry cranes over the stacks and lighting masts
 {const y=[],gr=[],L=[];const bb=(a,w,h,d,x,yy,z)=>{const q=new T.BoxGeometry(w,h,d);q.translate(x,yy,z);a.push(q)};for(const[x,z0,z1]of[[62,-27.5,-39.5],[100,-27.5,-39.5],[-120,-34.5,-47]]){for(const xx of[-3.5,3.5])for(const z of[z0,z1]){bb(y,1,19,1,x+xx,9.5,z);bb(gr,1.6,1.4,2.2,x+xx,.7,z)}for(const z of[z0,z1])bb(y,8,1.4,1.2,x,19,z);for(const xx of[-3.5,3.5])bb(y,1.2,1.6,Math.abs(z1-z0)+1.2,x+xx,19.4,(z0+z1)/2);bb(y,4,2.6,3,x,17.2,(z0+z1)/2+2)}
  port.add(new T.Mesh(mergeGeometries(y),M('#F2B01E',{metalness:.35,roughness:.5})),new T.Mesh(mergeGeometries(gr),M('#1E1E20',{metalness:0,roughness:.9})));
  const pl=[],hd=[];for(const[x,z]of[[-110,-50],[-60,-50],[-10,-50],[40,-50],[95,-50],[-70,52],[0,52],[70,52],[-50,4],[50,4]]){const c=new T.CylinderGeometry(.35,.6,34,10);c.translate(x,17,z);pl.push(c);const h=new T.BoxGeometry(5,.8,2.2);h.translate(x,34.2,z);hd.push(h)}port.add(new T.Mesh(mergeGeometries(pl),M('#9AA2A8',{metalness:.7,roughness:.4})));const lamp=new T.Mesh(mergeGeometries(hd),new T.MeshStandardMaterial({color:'#333',emissive:'#FFD7A0',emissiveIntensity:0}));port.add(lamp);port.userData.lamp=lamp}
 // clean studio
 {const fl=new T.Mesh(new T.CircleGeometry(60,64),M('#B9C2C6',{metalness:0,roughness:.85}));fl.rotation.x=-Math.PI/2;show.add(fl)}
 // foreground boxes used while filming
 const fore=new T.Group();fore.visible=false;scene.add(fore);const fm=[];for(let i=0;i<6;i++){const g=new T.Group(),c0=new T.Color(BOX[[0,3,1,4,6,2][i]]),bm=bodyM.map(m=>{const c=m.clone();c.color.copy(c0);return c}),f=frameM.clone();f.color.copy(c0);g.add(new T.Mesh(G20.body,bm),new T.Mesh(G20.frame,f),new T.Mesh(G20.hw,hwM));g.children.forEach(m=>{m.castShadow=true;m.receiveShadow=true});fore.add(g);fm.push(g)}
 // extruded lettering for the film
 const sc=cv(16,16),stx=new T.CanvasTexture(sc);stx.colorSpace=T.SRGBColorSpace;stx.anisotropy=8;const sign=new T.Group(),sg=new T.PlaneGeometry(1,1),sF=new T.MeshStandardMaterial({map:stx,alphaTest:.5,roughness:.3,metalness:.15,side:T.DoubleSide}),sB=new T.MeshStandardMaterial({map:stx,alphaTest:.5,roughness:.45,metalness:.3,side:T.DoubleSide});for(let i=0;i<14;i++){const m=new T.Mesh(sg,i===13?sF:sB);m.position.z=(i-13)*.035;m.castShadow=i===13||i===0;m.receiveShadow=true;sign.add(m)}sign.visible=false;scene.add(sign);
 const F=(w,s)=>`${w} expanded ${s}px "Archivo Wide", Archivo, sans-serif`;
 function setSign(txt,front,side2,maxW,maxH){const g=sc.getContext('2d');const words=txt.toUpperCase().split(/\s+/);let lines=[words.join(' ')];if(lines[0].length>9&&words.length>1){let best=1,bd=1e9;for(let i=1;i<words.length;i++){const d=Math.abs(words.slice(0,i).join(' ').length-words.slice(i).join(' ').length);if(d<bd){bd=d;best=i}}lines=[words.slice(0,best).join(' '),words.slice(best).join(' ')]}g.font=F(900,240);const w=Math.max(...lines.map(l=>g.measureText(l).width))+30,h=lines.length*215+20;const k=Math.min(1,2048/w);sc.width=w*k;sc.height=h*k;stx.dispose();g.scale(k,k);g.font=F(900,240);g.fillStyle='#fff';lines.forEach((l,i)=>g.fillText(l,14,190+i*215));stx.needsUpdate=true;sF.color.set(front);sB.color.set(side2);const hh=Math.min(maxH*lines.length,maxW*h/w);sign.children.forEach(m=>m.scale.set(hh*w/h,hh,1));sign.userData.h=hh}
 let env=null;const world=[pad,near];const st={scene,far,cam,sun,fore,fm,skyU,pad,sign,setSign,setPad,world,mood:'harbour',
  hide(v){for(const o of world){if(v){o.userData.was=o.visible;o.visible=false}else o.visible=o.userData.was}},
  animate(t){skyU.t.value=t;const k=MOODS[st.mood].set;for(const[a,f]of anim)if(a===k)f(t)},
  apply(name,renderer){name=MOOD_ALIAS[name]||name;const k=MOODS[name]||MOODS.harbour;st.mood=MOODS[name]?name:'harbour';for(const q of['top','mid','low','low2','cl','cd','water'])skyU[q].value.set(k[q]);skyU.sc.value.set(k.sun);skyU.sun.value.set(...k.dir).normalize();skyU.clouds.value=k.clouds;skyU.fogc.value.set(k.fog);
   const show2=k.set==='show';far.fog=new T.Fog(new T.Color(k.fog),show2?18:60,show2?70:900);gm.color.set(k.ground);near.material.color.set(k.ground);sun.color.set(k.sun);sun.intensity=k.sunI;st.dir=new T.Vector3(...k.dir);sun2.color.set(k.sun);sun2.intensity=k.sunI;sun2.position.set(...k.dir);
   hemi.intensity=.9*k.sky;hemi.color.set(k.mid).lerp(new T.Color('#fff'),.6);hemi.groundColor.set(k.ground).lerp(new T.Color('#8a8580'),.5);hemi2.copy(hemi);hemi2.intensity=.8*k.sky;port.visible=!show2;show.visible=show2;ground.visible=!show2;pad.visible=!show2;port.userData.lamp.material.emissiveIntensity=name==='sunset'?2.2:0;castShadows(st.dir.clone().normalize());
   const p=new T.PMREMGenerator(renderer),es=new T.Scene();es.add(new T.Mesh(sky.geometry,skyM));const card=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};card('#ffffff',3.4,70,16,10,45,50);card(k.sun,3,30,20,k.dir[0]*8,18,k.dir[2]*8);card('#dfe8ee',1.8,14,60,70,20,-20);const fl=new T.Mesh(new T.CircleGeometry(300,32),new T.MeshBasicMaterial({color:new T.Color(k.ground).multiplyScalar(.6)}));fl.rotation.x=-Math.PI/2;fl.position.y=-3;es.add(fl);
   if(env)env.dispose();env=p.fromScene(es,.02,.1,1300);scene.environment=env.texture;scene.environmentIntensity=.72;far.environment=env.texture;far.environmentIntensity=.6;p.dispose();st.animate(skyU.t.value)},
  frame(L,H){const D=L+20;near.scale.set(D,22,1);for(const t of[nt,nn]){t.repeat.set(D/8,22/8);t.offset.set(((-D/2+400)/8)%1,.3)}const R=Math.max(L*.62,3.2)+1.2;const s=sun.shadow.camera;s.left=-R*1.6;s.right=R*1.6;s.top=R*1.6;s.bottom=-R*1.6;s.near=.5;s.far=80;s.updateProjectionMatrix();sun.position.copy(st.dir).normalize().multiplyScalar(30).add(new T.Vector3(0,H/2,0));sun.target.position.set(0,H/2,0);sun.target.updateMatrixWorld()}};
 return st}

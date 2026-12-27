import * as T from 'three';
import {PARTS} from './data.js';
import {BUILD,cornerGeo,merge,box,cyl,rr,ex} from './parts.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const FACE={rear:Math.PI/2,front:-Math.PI/2,right:0,left:Math.PI};

// Folded sheet: profile runs along x (axis 'x') or along y (axis 'y'). Crest at z=0, valley at z=-depth.
function profile(len,pitch,depth){const f=pitch*.26,s=pitch*.24,n=Math.max(1,Math.round((len-.06)/pitch)),p=(len-.06)/n,k=p/pitch;const o=[[0,0],[.03,0]];let u=.03;for(let i=0;i<n;i++){o.push([u+f*k,0],[u+(f+s)*k,-depth],[u+(2*f+s)*k,-depth],[u+p,0]);u+=p}o.push([len,0]);return o}
function sheet(w,h,{pitch=.278,depth=.036,axis='x',clip=null,off=0}={}){
 const len=axis==='x'?w:h,P=depth>0?profile(len,pitch,depth):[[0,0],[len,0]];const zAt=u=>{for(let i=1;i<P.length;i++)if(u<=P[i][0]+1e-9){const a=P[i-1],b=P[i];return b[0]-a[0]<1e-9?b[1]:a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}return 0};
 const c=clip||{x0:0,x1:w,y0:0,y1:h,u0:0,u1:1,v0:0,v1:1};const a0=axis==='x'?c.x0:c.y0,a1=axis==='x'?c.x1:c.y1;const us=[a0,...P.map(p=>p[0]).filter(u=>u>a0+1e-6&&u<a1-1e-6),a1];
 const pos=[],nor=[],uv=[];
 for(let i=1;i<us.length;i++){const ua=us[i-1],ub=us[i],za=zAt(ua)+off,zb=zAt(ub)+off,L=Math.hypot(ub-ua,zb-za)||1,na=-(zb-za)/L,nz=(ub-ua)/L;const q=[];
  if(axis==='x')q.push([ua,c.y0,za],[ub,c.y0,zb],[ub,c.y1,zb],[ua,c.y1,za]);else q.push([c.x0,ua,za],[c.x1,ua,za],[c.x1,ub,zb],[c.x0,ub,zb]);
  for(const k of[0,1,2,0,2,3]){const[x,y,z]=q[k];pos.push(x-w/2,y,z);axis==='x'?nor.push(na,0,nz):nor.push(0,na,nz);uv.push(c.u0+(x-c.x0)/(c.x1-c.x0)*(c.u1-c.u0),c.v0+(y-c.y0)/(c.y1-c.y0)*(c.v1-c.v0))}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return g}

export function buildContainer(c,D,mats,opt){
 const L=c.L/1000,W=c.W/1000,H=c.H/1000,root=new T.Group(),parts=[],leaves=[],struct=[],bars=[],anchors={};
 const paint=opt.paint,dark=opt.dark,wood=opt.wood,logo=opt.logo; // logo:{mat,aspect,scale}
 const geoC={};const G=(k,...a)=>geoC[k+JSON.stringify(a)]||(geoC[k+JSON.stringify(a)]=k==='corner'?cornerGeo(D.corner,...a):BUILD[k](D[k],...a));
 const st=(g,m,parent,ph,from,exv)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;parent.add(o);o.userData.asm={ph,from:from||V(0,3,0),ex:exv||V()};o.userData.home=o.position.clone();struct.push(o);return o};
 const add=(type,parent,p,o={})=>{const m=new T.Mesh(o.geo||G(type,...(o.args||[])),mats[PARTS[type].mat]);m.position.copy(p);if(o.rz)m.rotation.z=o.rz;if(o.ry)m.rotation.y=o.ry;if(o.sx)m.scale.x=o.sx;m.castShadow=true;m.receiveShadow=true;m.userData={part:type,home:p.clone(),dir:o.dir||V(0,0,.3),off:V(),vel:V(),goal:null,on:true,order:o.order||0,id:parts.length};parent.add(m);parts.push(m);return m};
 const cc=D.corner,cl=cc.length/1000,cw=cc.width/1000,ch=cc.height/1000,E=.004;
 // --- corner castings
 const corner=(x,sx,sy,sz)=>add('corner',root,V(x,sy>0?H-ch/2+E:ch/2-E,sz*(W/2-cw/2+E)),{args:[sx,sy,sz],dir:V(sx*.42,sy>0?.42:.02,sz*.42),order:sy>0?1:0});
 for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1])corner(sx*(L/2-cl/2+E),sx,sy,sz);
 if(c.mid)for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1]){corner(sx*(6.096-cl/2),sx,sy,sz)}
 const cT=H-ch,py0=ch-E*2,pw=.1,pd=.13;
 const postAt=(sx,sz,x=sx*(L/2-pd/2-.005))=>{const h=cT-py0+E*2;const g=merge([box(pd,h,.022,x,py0+h/2,sz*(W/2-.012),.004),box(.022,h,pw,sx*(L/2-.017),py0+h/2,sz*(W/2-pw/2-.002),.004),box(pd*.8,h,.02,x-sx*.01,py0+h/2,sz*(W/2-pw),.002)]);return st(g,paint,root,.06,V(0,4,0),V(sx*.25,0,sz*.25))};
 const rail=(g,ph,from,exv)=>st(g,paint,root,ph,from,exv);
 const sillH=.15,headH=.17,railB=.155,railT=.07;
 for(const sx of[-1,1])for(const sz of[-1,1])postAt(sx,sz);
 if(c.mid)for(const sx of[-1,1])for(const sz of[-1,1])st(box(.12,cT-py0,.04,sx*(6.096-cl/2),(cT+py0)/2,sz*(W/2-.028),.004),paint,root,.06,V(0,4,0));
 // --- long rails, cross members, floor
 const cr=c.doors.right&&c.doors.right.leaves?.09:0,cL=c.doors.left&&c.doors.left.leaves?.09:0,cmw=W-cr-cL,cmz=(cL-cr)/2,inL=L-.2,dr=f=>c.doors[f]&&c.doors[f].leaves?.074:0;
 for(const sz of[-1,1]){const e=dr(sz>0?'right':'left');rail(merge([box(inL,railB,.012,0,.05+railB/2,sz*(W/2-.012-e)),box(inL,.012,.09,0,.055,sz*(W/2-.055))]),.02,V(-sz*3,0,0),V(0,0,sz*.2));if(c.kind!=='flat')rail(box(inL,railT,railT,0,H-railT/2-.012,sz*(W/2-railT/2-.006),.004),.1,V(sz*3,2,0),V(0,.1,sz*.2))}
 for(const sx of[-1,1]){const e=dr(sx>0?'rear':'front');rail(merge([box(.02,sillH,W-2*cw+.02,sx*(L/2-.02-e),.03+sillH/2,0,.004),box(.1,.02,W-2*cw+.02,sx*(L/2-.06),.03+sillH,0)]),.02,V(0,3,0),V(sx*.2,0,0));if(c.kind!=='flat')rail(merge([box(.02,headH,W-2*cw+.02,sx*(L/2-.02-e),H-.03-headH/2,0,.004),box(.1,.02,W-2*cw+.02,sx*(L/2-.06),H-.03,0)]),.1,V(0,3,0),V(sx*.2,.1,0))}
 if(c.kind==='tank'){const a=[];for(const q of[-.3,.3])a.push(box(.16,.42,W*.62,q*L,.24,0,.01),box(.2,.05,W-.06,q*L,.09,0));st(merge(a),paint,root,.1,V(0,-1,0),V())}else{const a=[],n=Math.round(L/.31);for(let i=1;i<n;i++)a.push(box(.045,.12,cmw-.06,-L/2+i*L/n,.11,cmz));if(L<7)for(const q of[-1,1])a.push(box(.36,.115,cmw-.02,q*1.03,.1,cmz));st(merge(a),dark,root,.03,V(0,-1,0),V(0,-.08,0))}
 if(c.kind!=='tank')st(box(L-.2,.03,W-.17,0,.19,0),c.bess||c.reefer?opt.steel:wood,root,.05,V(0,2,0));
 // --- branding area on the long sides
 let lw=Math.min(L*.6,6.2)*logo.scale,lh=lw/logo.aspect;const mh=(c.kind==='tank'?1.15:c.kind==='flat'?.4:(H-.5)*.66);if(lh>mh){lh=mh;lw=lh*logo.aspect}if(lw>L*.86){lw=L*.86;lh=lw/logo.aspect}
 const ly=c.kind==='flat'?.36:H*.53,lyD=H*.7;
 const smooth=c.smooth||c.bess,PR=smooth?{pitch:.12,depth:c.bess?0:.004}:{pitch:.278,depth:.036};
 const yB=.05+railB-.01,yT=H-railT-.006,wallH=yT-yB;
 const decal=(parent,w,h,pr,x,y,z,cx,cy)=>{ // rect of the logo relative to a sheet whose local origin is centre-bottom
  const x0=Math.max(0,cx-lw/2+w/2),x1=Math.min(w,cx+lw/2+w/2),y0=Math.max(0,cy-lh/2),y1=Math.min(h,cy+lh/2);if(x1-x0<.01||y1-y0<.01)return;
  const g=sheet(w,h,{...pr,clip:{x0,x1,y0,y1,u0:(x0-(cx-lw/2+w/2))/lw,u1:(x1-(cx-lw/2+w/2))/lw,v0:(y0-(cy-lh/2))/lh,v1:(y1-(cy-lh/2))/lh},off:.0022});const m=new T.Mesh(g,logo.mat);m.position.set(x,y,z);m.receiveShadow=true;m.renderOrder=2;parent.add(m);m.userData.logo=true;return m};
 const faceGroup=f=>{const g=new T.Group();g.rotation.y=FACE[f];const isEnd=f==='rear'||f==='front';g.position.set(isEnd?(f==='rear'?L/2:-L/2):0,0,isEnd?0:(f==='right'?W/2:-W/2));root.add(g);return g};
 // --- doors with locking gear
 function doorSet(f,d){
  const g=faceGroup(f),isEnd=f==='rear'||f==='front',span=isEnd?W-2*pw-.012:L-2*(cl+.02),y0=isEnd?.03+sillH+.012:.05+railB+.012,y1=isEnd?H-.03-headH-.006:H-.03-headH-.006,hh=y1-y0,n=d.leaves,rec=-.082;
  if(!isEnd){const s=new T.Mesh(merge([box(L-2*cl+.06,headH,.02,0,H-.03-headH/2,-.094,.004),box(L-2*cl+.06,.02,.1,0,H-.045,-.055)]),paint);s.castShadow=true;g.add(s);s.userData.asm={ph:.1,from:V(0,3,0),ex:V()};s.userData.home=s.position.clone();struct.push(s)}
  const bi=!isEnd&&!c.fold,bays=bi?Math.ceil(n/2):1,mull=bi?.09:0,bayW=(span-(bays-1)*mull)/bays;
  if(bi)for(let b=1;b<bays;b++){const s=new T.Mesh(box(mull,hh+.06,.06,-span/2+b*bayW+(b-.5)*mull,(y0+y1)/2,-.05,.004),paint);s.castShadow=true;g.add(s);const mx=-span/2+b*bayW+(b-.5)*mull;decal(g,mull,hh,{axis:'y',pitch:1,depth:0},mx,y0,-.0198,-mx,lyD-y0);s.userData.asm={ph:.08,from:V(0,3,0),ex:V()};s.userData.home=s.position.clone();struct.push(s)}
  const lwid=(bi?bayW/2:span/n)-.006;let made=0;
  for(let i=0;i<n;i++){
   let s,ux,par=g,py=y0,pz=-.05,mode='out',host=null;
   if(bi){const b=Math.floor(i/2),x0=-span/2+b*(bayW+mull);s=i%2?-1:1;ux=i%2?x0+bayW:x0}
   else if(!isEnd&&n===4){s=i<2?1:-1;if(i===0)ux=-span/2;else if(i===3)ux=span/2;else{mode='fold';host=i===1?0:3}}
   else{s=i<n/2?1:-1;ux=i<n/2?-span/2+i*span/n:span/2-(n-1-i)*span/n}
   leaves.push(null);made++;leaves[leaves.length-1]={i,s,ux,mode,host,f};
  }
  const base=leaves.length-n,seq=n===4&&!bi&&!isEnd?[0,3,1,2]:[...Array(n).keys()];
  for(const i of seq){const o=leaves[base+i],s=o.s,pv=new T.Group();
   if(o.mode==='fold'){const h=leaves[base+o.host];pv.position.set(s*(lwid+.006),0,0);h.pv.add(pv)}else{pv.position.set(o.ux,y0,-.05);g.add(pv)}
   o.pv=pv;o.w=lwid;o.h=hh;const body=new T.Group();pv.add(body);o.body=body;const cx=s*lwid/2,z=rec+.05;
   const fr=merge([box(lwid,.09,.045,cx,.045,z-.024,.004),box(lwid,.09,.045,cx,hh-.045,z-.024,.004),box(.09,hh-.1,.045,s*.045,hh/2,z-.024,.004),box(.09,hh-.1,.045,s*(lwid-.045),hh/2,z-.024,.004)]);
   const q=st(fr,paint,body,.3,V(0,0,2.4),V());const pr=c.bess?{axis:'y',pitch:.5,depth:0}:{axis:'y',pitch:hh/5.2,depth:.03};
   const pg=sheet(lwid-.16,hh-.16,pr);pg.translate(cx,.08,z-.006);st(pg,opt.paint2,body,.3,V(0,0,2.4),V());
   if(c.bess&&hh>1.5){const a=[];for(let k=0;k<7;k++)a.push(box(lwid*.4,.018,.02,cx,hh*.13+k*.04,z,.003));st(merge(a),paint,body,.3,V(0,0,2.4),V())}
   if(!isEnd){const gx=o.mode==='fold'?(i===1?-span/2+1.5*span/n:span/2-1.5*span/n):o.ux+cx;c.bess?decal(body,lwid,hh,pr,cx,0,z-.0014,-gx,lyD-y0):decal(body,lwid-.16,hh-.16,pr,cx,.08,z-.006,-gx,lyD-y0-.08)}
   if(isEnd&&f==='rear'&&s<0&&opt.mark){const m=new T.Mesh(new T.PlaneGeometry(.5,.5),opt.mark);m.position.set(cx-.02,hh*.86,z+.002);body.add(m);m.userData.logo=true}
   // gasket
   add('gasket',body,V(cx,hh/2,z-.024-D.gasket.thickness/2000),{geo:BUILD.gasket(D.gasket,{w:lwid+.026,h:hh+.026}),dir:V(0,0,.34),order:2}).userData.anchor=V(-s*(lwid/2-.02),hh*.22,0);
   // hinges
   for(let k=0;k<d.hinges;k++){const y=hh*(.09+.82*(d.hinges>1?k/(d.hinges-1):.5));add('hinge',body,V(s*.004,y,z+.03),{sx:s,dir:V(-s*.22,0,.16),order:1})}
   // lock bars
   const nb=d.bars,xs=nb===1?[.62]:nb===2?[.26,.8]:nb===3?[.14,.5,.86]:[...Array(nb).keys()].map(k=>.12+.76*k/(nb-1));
   const HL=D.handle.length/1000,hy0=Math.min(1.18-y0,hh*.5);
   xs.forEach((fx,k)=>{const x=s*fx*lwid,b=new T.Group();b.position.set(x,0,z+.035);body.add(b);
    const bt=hh-.012,bb=.012;const tube=new T.Mesh(cyl(.017,.017,bt-bb,0,(bt+bb)/2,0,18,true),opt.tube);tube.castShadow=true;b.add(tube);tube.userData={bar:true,asm:{ph:.42,from:V(0,0,1.5),ex:V()},home:V()};struct.push(tube);
    const dirH=(lwid*fx>HL+.09&&(k%2===1||lwid*(1-fx)<HL+.09))?-s:s;const hy=hy0+(k%2?.0:.13)*(nb>1?1:0);
    const o4=(q)=>q+k*.1;
    add('camL',b,V(0,bt,0),{dir:V(0,.26,.2),order:o4(5)});add('camR',b,V(0,bb,0),{dir:V(0,-.0,.42),order:o4(5)});
    const pl=[bb+.16,bt-.16],sm=[hy-.13,hy+.13+(hh>2?.12:0)];
    pl.forEach((y,j)=>{const t=j?1:-1;add('brL',body,V(x,y,z+.035),{dir:V(0,0,.36),order:o4(3)});add('spL',body,V(x,y,z+.035),{dir:V(0,0,.24),order:o4(3.2)});const gap=D.brL.height/2000+.009;for(const e of[-1,1])add('ring',b,V(0,y+e*gap,0),{dir:V(0,e*.035,.16),order:o4(4)})});
    sm.forEach(y=>{add('brS',body,V(x,y,z+.035),{dir:V(0,0,.36),order:o4(3)});add('spS',body,V(x,y,z+.035),{dir:V(0,0,.24),order:o4(3.2)})});
    add('hub',b,V(0,hy,0),{sx:-dirH,dir:V(0,0,.42),order:o4(6)});
    add('handle',b,V(dirH*.004,hy,.026),{sx:dirH,dir:V(dirH*.02,0,.62),order:o4(7)});
    add('rivet',b,V(0,hy,.022),{dir:V(0,0,.84),order:o4(7.3)});
    const rxp=x+dirH*HL*.84;add('plate',body,V(rxp,hy-.01,z+.006),{dir:V(0,0,.26),order:o4(8)});add('catch',body,V(rxp,hy+.045,z+.05),{dir:V(0,0,.62),order:o4(8.3)});add('bush',body,V(rxp,hy+.05+.022,z+.03),{dir:V(0,0,.46),order:o4(8.2)});
    // keepers sit on the frame, not on the door
    const kx=(o.mode==='fold'?(i===1?-span/2+span/n:span/2-span/n):o.ux)+x;
    add('keepL',g,V(kx,y1+.052,-.047),{dir:V(0,.18,.3),order:o4(2.5)});add('keepR',g,V(kx,y0-.052,-.047),{dir:V(0,-.0,.46),order:o4(2.5)});
    bars.push({g:b,s:dirH,f});if(!anchors.bar)anchors.bar={b,hy}});
  }
  return g}
 // --- walls
 const F=c.doors||{};
 if(c.kind==='box'){
  for(const f of['right','left']){if(F[f]&&F[f].leaves){doorSet(f,F[f]);continue}const g=faceGroup(f),w=L-2*(pd+.0);const m=st(sheet(w,wallH,PR),paint,g,.2,V(0,0,2.6),V(0,0,.45));m.position.set(0,yB,-.014);m.userData.home.copy(m.position);if(opt.flat&&PR.depth>.01){const p=new T.Mesh(box(Math.min(w-.1,lw+.3),Math.min(wallH-.04,lh+.24),.004,0,ly-yB,.001,.0015),paint);p.castShadow=p.receiveShadow=true;m.add(p);decal(m,w,wallH,{pitch:1,depth:0},0,0,.0014,0,ly-yB)}else decal(m,w,wallH,PR,0,0,0,0,ly-yB)}
  for(const f of['front','rear']){if(F[f]&&F[f].leaves){doorSet(f,F[f]);continue}const g=faceGroup(f),w=W-2*pw+.02,h=H-.03-headH-(.03+sillH)+.02;const m=st(sheet(w,h,PR),paint,g,.2,V(0,0,2.6),V(0,0,.45));m.position.set(0,.03+sillH-.01,-.03);m.userData.home.copy(m.position);
   if(c.reefer&&f==='front'){const a=[box(w,h,.05,0,h/2,-.02)];const m2=st(merge([box(w*.92,h*.36,.03,0,h*.24,.01,.01),box(w*.9,h*.05,.03,0,h*.5,.01,.005),cyl(.01,.01,.01)]),opt.steel,g,.24,V(0,0,2),V(0,0,.6));m2.position.y=.2;m2.userData.home.copy(m2.position);const fan=[];for(let k=0;k<6;k++)fan.push(new T.TorusGeometry(.07+k*.075,.006,6,40));for(let k=0;k<8;k++){const q=box(.9,.012,.01);q.rotateZ(k*Math.PI/8);fan.push(q)}const m3=st(merge(fan),dark,g,.24,V(0,0,2),V(0,0,.6));m3.position.set(0,h*.78,.0);m3.userData.home.copy(m3.position)}
   if(c.bess){const a=[];for(const q of[-1,1]){a.push(box(w*.42,h*.52,.028,q*w*.235,h*.62,0,.01));}const m2=st(merge(a),opt.steel,g,.24,V(0,0,2),V(0,0,.6));m2.position.set(0,.18,-.018);m2.userData.home.copy(m2.position);const lv=[];for(const q of[-1,1])for(let k=0;k<16;k++)lv.push(box(w*.37,.02,.014,q*w*.235,h*.4+k*h*.029,0));const m3=st(merge(lv),dark,g,.24,V(0,0,2),V(0,0,.6));m3.position.set(0,.18,.001);m3.userData.home.copy(m3.position)}}
  if(c.top!=='open'){const g=sheet(L-2*pd,W-.06,c.top==='tarp'?{pitch:.6,depth:.012}:{pitch:.209,depth:smooth?.002:.02});g.rotateX(-Math.PI/2);g.translate(0,0,(W-.06)/2);const m=st(g,c.top==='tarp'?opt.tarp:paint,root,.26,V(0,2.6,0),V(0,.5,0));m.position.y=H-.014;m.userData.home.copy(m.position);
   for(const sx of[-1,1]){const p=st(box(pd-.02,.006,W-2*cw,sx*(L/2-pd/2-.01),H-.016,0),paint,root,.26,V(0,2.6,0),V(0,.3,0))}
   if(c.top==='tarp'){const a=[];const n=Math.round(L/1.2);for(let i=1;i<n;i++)a.push(cyl(.016,.016,W-.1,0,0,0,10).rotateX(Math.PI/2).translate(-L/2+i*L/n,H-.045,0));for(const sz of[-1,1])a.push(cyl(.008,.008,L-.5,0,0,0,8).rotateZ(Math.PI/2).translate(0,H-.11,sz*(W/2+.004)));st(merge(a),opt.steel,root,.24,V(0,2,0))}
   if(c.hatches){const a=[];for(let i=0;i<c.hatches;i++){const x=(i-(c.hatches-1)/2)*L/(c.hatches+.4);a.push(cyl(.25,.27,.05,x,H+.0,0,36),cyl(.225,.225,.03,x,H+.035,0,36),box(.05,.02,.2,x,H+.055,0,.006));for(let k=0;k<6;k++)a.push(cyl(.014,.014,.05,x+Math.cos(k*Math.PI/3)*.24,H+.035,Math.sin(k*Math.PI/3)*.24,8))}st(merge(a),opt.steel,root,.32,V(0,2.4,0),V(0,.75,0))}}
  if(c.bess){ // battery racks behind the doors
   const a=[],b2=[];const n=Math.max(2,Math.floor((L-.7)/.98)),rows=F.left&&F.left.leaves?[1,-1]:[1];const rh=H-.62;for(const r of rows)for(let i=0;i<n;i++){const x=-((n-1)/2-i)*.98,zz=r*(W/2-.62);a.push(box(.92,rh,.86,x,.22+rh/2,zz,.01));for(let k=0;k<8;k++){b2.push(box(.82,rh/8-.03,.02,x,.24+(k+.5)*rh/8,zz+r*.44,.006));}}st(merge(a),dark,root,.14,V(0,3,0));st(merge(b2),opt.pack,root,.16,V(0,3,0));const led=[];for(const r of rows)for(let i=0;i<n;i++)for(let k=0;k<8;k++)led.push(box(.05,.012,.006,-((n-1)/2-i)*.98+.33,.24+(k+.74)*rh/8,r*(W/2-.62)+r*.452));st(merge(led),opt.led,root,.16,V(0,3,0))}
  const nv=c.vents||0;for(let i=0;i<nv;i++){const right=i%2===0,sx=(i<2?1:-1)*(right?1:-1);const f=right?1:-1;add('vent',root,V(sx*(L/2-.55),H-.32,f*(W/2-.016)),{ry:right?0:Math.PI,dir:V(0,0,f*.35),order:9})}
 }
 if(c.kind==='flat'){for(const sx of[-1,1]){const h=cT-.2;const m=st(merge([box(.05,h,W-2*pw,sx*(L/2-.06),.2+h/2,0),...[-.3,0,.3].map(q=>box(.09,h,.09,sx*(L/2-.06),.2+h/2,q*W,.004)),box(.12,.12,W-2*pw,sx*(L/2-.065),cT-.02,0,.004)]),paint,root,.18,V(sx*2,0,0),V(sx*.4,0,0))}
  for(const f of['right','left']){const g=faceGroup(f);const m=st(box(inL,.42,.03,0,.3,-.02,.004),paint,g,.12,V(0,0,2),V());m.userData.home.copy(m.position);decal(g,inL,.42,{pitch:1,depth:0},0,.09,-.004,0,ly-.09)}}
 if(c.kind==='tank'){const r=Math.min(W/2-.1,(H-.5)/2),cy=.2+(H-.24)/2,TL=L-.62;const P=[[0,-TL/2-.17],[r*.42,-TL/2-.14],[r*.74,-TL/2-.08],[r*.93,-TL/2],[r,-TL/2+.1],[r,TL/2-.1],[r*.93,TL/2],[r*.74,TL/2+.08],[r*.42,TL/2+.14],[0,TL/2+.17]].map(p=>new T.Vector2(p[0],p[1]));const tg=new T.LatheGeometry(P,56);tg.rotateZ(Math.PI/2);tg.translate(0,cy,0);st(tg,opt.paint2,root,.22,V(0,3.4,0),V(0,0,0));
  const bands=[];for(const q of[-.36,-.12,.12,.36]){const t=new T.TorusGeometry(r+.004,.012,8,56);t.rotateY(Math.PI/2);t.translate(q*TL,cy,0);bands.push(t)}st(merge(bands),opt.steel,root,.26,V(0,3.4,0));
  const fr=[];const beam=(a,b,t=.07)=>{const v=b.clone().sub(a),l=v.length();const g=box(t,l,t,0,0,0,.005);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);fr.push(g)};
  for(const sx of[-1,1]){const x=sx*(L/2-.06),z=W/2-.1;beam(V(x,.2,-z),V(x,.2+(H-.4)*.36,z*.15));beam(V(x,.2,z),V(x,.2+(H-.4)*.36,-z*.15));beam(V(x,H-.14,-z),V(x-sx*.0,H*.62,-z*.5));beam(V(x,H-.14,z),V(x,H*.62,z*.5));for(const sz of[-1,1])beam(V(x-sx*.05,.2,sz*(W/2-.05)),V(sx*L*.22,.12,sz*(W/2-.05)),.06),beam(V(x-sx*.05,H-.2,sz*(W/2-.05)),V(sx*L*.3,H-.06,sz*(W/2-.05)),.06)}
  st(merge(fr),paint,root,.14,V(0,3,0));
  const top=[box(L-.7,.02,.42,0,H-.05,-W/2+.36)];for(let k=0;k<10;k++)top.push(box(.03,.02,.38,L/2-.02,.35+k*.21,-W/2+.36));top.push(box(.03,H-.4,.03,L/2-.02,H/2,-W/2+.17),box(.03,H-.4,.03,L/2-.02,H/2,-W/2+.55));const n=c.cement?3:1;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*TL/3.1;top.push(cyl(.25,.27,.09,x,cy+r+.02,0,36),cyl(.23,.23,.03,x,cy+r+.08,0,36));for(let k=0;k<6;k++)top.push(cyl(.016,.016,.07,x+Math.cos(k*Math.PI/3)*.24,cy+r+.07,Math.sin(k*Math.PI/3)*.24,8))}
  if(c.cement){for(let i=0;i<3;i++){const x=(i-1)*TL/3.1;top.push(cyl(.36,.06,.2,x,.24,0,28))}top.push(cyl(.05,.05,TL*.95,0,.13,.0,16).rotateZ(0));const pipe=cyl(.05,.05,L-.2,0,0,0,16);pipe.rotateZ(Math.PI/2);pipe.translate(.05,.15,.5);top.pop();top.push(pipe);const fl=cyl(.09,.09,.03,0,0,0,20);fl.rotateZ(Math.PI/2);fl.translate(L/2-.06,.15,.5);top.push(fl)}else{const v=cyl(.07,.07,.22,0,0,0,20);v.rotateZ(Math.PI/2);v.translate(L/2-.2,.34,0);top.push(v)}
  st(merge(top),opt.steel,root,.32,V(0,2.4,0));
  for(const sz of[1,-1]){const nx=24,ny=16,pos=[],nor=[],uv=[],id=[];const th=lh/r/2;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,t=(v-.5)*2*th;pos.push(sz*(u-.5)*lw,cy+Math.sin(t)*(r+.004),sz*Math.cos(t)*(r+.004));nor.push(0,Math.sin(t),sz*Math.cos(t));uv.push(u,v)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;id.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);const m=new T.Mesh(g,logo.mat);m.userData.logo=true;m.renderOrder=2;root.add(m)}}
 // --- rest position of every painted point, so liveries run straight across walls and doors
 root.updateMatrixWorld(true);root.traverse(o=>{if(!o.isMesh||(o.material!==paint&&o.material!==opt.paint2))return;const p=o.geometry.attributes.position,a=new Float32Array(p.count*3),v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);a[i*3]=v.x;a[i*3+1]=v.y;a[i*3+2]=v.z}o.geometry.setAttribute('aR',new T.BufferAttribute(a,3))});
 // --- motion
 const api={brandHalf:lw/2,root,parts,leaves,struct,bars,L,W,H,c,open:0,ex:0,build:1,
  setDoors(t){api.open=t;const a=Math.min(1,t/.22),b=Math.max(0,(t-.16)/.84),e=b*b*(3-2*b);for(const q of bars)q.g.rotation.y=-q.s*a*1.45;for(const o of leaves){if(!o)continue;const end=o.f==='rear'||o.f==='front';o.pv.rotation.y=o.mode==='fold'?o.s*e*2.75:-o.s*e*(end?1.95:c.fold?1.7:1.75)}},
  setExplode(t){api.ex=t;const p=Math.min(1,t/.62),w=Math.max(0,(t-.55)/.45);const e=p*p*(3-2*p),e2=w*w*(3-2*w);for(const m of parts){const u=m.userData;u.exv=e;}for(const m of struct){const u=m.userData;if(!u.asm)continue;m.position.copy(u.home).addScaledVector(u.asm.ex,e2)}api.place()},
  place(){for(const m of parts){const u=m.userData;m.position.copy(u.home).addScaledVector(u.dir,(u.exv||0)*(u.k===undefined?1:u.k)).add(u.off)}},
  setBuild(t){api.build=t;for(const m of struct){const u=m.userData;if(!u.asm)continue;const s=u.asm.ph*1.55,q=Math.max(0,Math.min(1,(t-s)/.34)),e=1-Math.pow(1-q,4);m.visible=q>0.001;m.position.copy(u.home).addScaledVector(u.asm.from,1-e)}},
  dispose(){root.traverse(o=>{if(o.geometry)o.geometry.dispose()})}};
 return api}

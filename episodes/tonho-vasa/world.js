import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
let seed=7;export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const ramp=new THREE.DataTexture(new Uint8Array([95,150,215,255].flatMap(v=>[v,v,v,255])),4,1);ramp.minFilter=ramp.magFilter=THREE.LinearFilter;ramp.needsUpdate=true;
export const mat=(o)=>new THREE.MeshToonMaterial({gradientMap:ramp,side:THREE.DoubleSide,...o});
export function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(...rep);return t}
export function brush(g,x,y,w,h,n,a=.1,len=90){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=0;i<n;i++){const l=rnd()>.5;g.fillStyle=l?`rgba(255,236,190,${a*rnd()})`:`rgba(60,10,70,${a*rnd()})`;const px=x+rnd()*w,py=y+rnd()*h,L=len*(.4+rnd());g.beginPath();g.ellipse(px,py,L,3+rnd()*9,(rnd()-.5)*.1,0,7);g.fill()}g.restore()}
const INK='#1c1020';
function planks(g,w,h,base,rows,cw=300){g.fillStyle=base;g.fillRect(0,0,w,h);const rh=h/rows;for(let r=0;r<rows;r++){g.fillStyle=`rgba(${rnd()>.5?'255,220,150':'70,20,50'},${.05+rnd()*.13})`;g.fillRect(0,r*rh,w,rh)}brush(g,0,0,w,h,w*h/1800,.13);g.strokeStyle=INK;g.lineWidth=Math.max(2.5,rh*.055);for(let r=0;r<=rows;r++){g.beginPath();g.moveTo(0,r*rh);g.lineTo(w,r*rh);g.stroke();let x=rnd()*cw;while(x<w){g.beginPath();g.moveTo(x,r*rh);g.lineTo(x,r*rh+rh);g.stroke();g.fillStyle=INK;g.fillRect(x+7,r*rh+rh*.25,4,4);g.fillRect(x+7,r*rh+rh*.65,4,4);x+=cw*(.7+rnd()*.8)}}}
const plankT=(base,rows,rep,cw)=>tex(1024,512,(g,w,h)=>planks(g,w,h,base,rows,cw),rep);
const mesh=(g,m,p,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;p&&p.add(o);return o};
const at=(g,x,y,z,rx=0,ry=0,rz=0)=>{g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);return g};
const rod=(a,b,r,n=5)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),g=new THREE.CylinderGeometry(r,r,d.length(),n,1);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));g.translate(...A.add(B).multiplyScalar(.5).toArray());return g};
export function makeShip(){
 const S=new THREE.Group(),L=36,N=150,Mv=18,ms=[];
 const M=o=>{const m=mat(o);ms.push(m);m.userData.base=m.color.clone();return m};
 const rail=u=>5+2.3*(1-ss(.31,.325,u))+2.2*(1-ss(.13,.145,u))+1.5*ss(.79,.805,u)+.9*ss(.6,1,u)+1.2*(1-ss(0,.5,u));
 const keel=u=>-3+2.2*Math.pow(1-u,7)+3.2*Math.pow(u,10);
 const wT=u=>4.7*(.66+.34*ss(0,.4,u))*Math.pow(Math.max(0,1-Math.pow(u,4.2)),.62)+.06;
 const f=s=>s<.5?Math.pow(s/.5,.42):1-.2*Math.pow((s-.5)/.5,1.4);
 const px=(u,s)=>-L/2+L*u+3.4*Math.pow(u,7)*(s-.5)-1.2*(1-ss(0,.1,u))*s;
 const pt=(u,y,side)=>{const s=(y-keel(u))/(rail(u)-keel(u));return [px(u,s),y,side*wT(u)*f(s)]};
 // hull
 const ht=tex(4096,1024,(g,w,h)=>{ // v: y from -3 (bottom) to 12 (top)
  const Y=y=>h-(y+3)/15*h;planks(g,w,h,'#b5652d',44,420);
  g.save();g.globalAlpha=.9;g.fillStyle='#3b2233';g.fillRect(0,Y(-.1),w,h);g.restore();brush(g,0,Y(-.1),w,h,500,.16);
  const g1=g.createLinearGradient(0,Y(12),0,Y(4.3));g1.addColorStop(0,'#e23c34');g1.addColorStop(1,'#c9262e');g.fillStyle=g1;g.fillRect(0,0,w,Y(4.3));brush(g,0,0,w,Y(4.3),1500,.2);
  g.strokeStyle=INK;g.lineWidth=4;for(let y=4.7;y<12;y+=.55){g.beginPath();g.moveTo(0,Y(y));g.lineTo(w,Y(y));g.stroke()}
  const trim=(y,t)=>{g.fillStyle='#ffc22e';g.fillRect(0,Y(y+t),w,t/15*h);brush(g,0,Y(y+t),w,t/15*h,300,.2,60);g.strokeRect(-9,Y(y+t),w+18,t/15*h)};g.lineWidth=5;
  trim(4.15,.3);trim(2.35,.2);trim(.25,.22);
  // ornaments on the red band
  for(let x=40;x<w;x+=150){for(const y of [6.15,8.3,10]){g.fillStyle='#ffc22e';g.beginPath();g.moveTo(x,Y(y)-26);g.lineTo(x+22,Y(y));g.lineTo(x,Y(y)+26);g.lineTo(x-22,Y(y));g.closePath();g.fill();g.stroke();g.beginPath();g.arc(x+75,Y(y),13,0,7);g.fillStyle='#2fa8a0';g.fill();g.stroke()}}
  // painted light: brighter top, purple near the water
  const g2=g.createLinearGradient(0,Y(5),0,Y(-.5));g2.addColorStop(0,'rgba(255,220,140,.12)');g2.addColorStop(1,'rgba(50,10,90,.38)');g.fillStyle=g2;g.fillRect(0,Y(5),w,h)});
 const hm=M({map:ht}),dm=M({map:plankT('#d99a52',14,[1,1],260)}),gold=M({color:'#ffc22e'}),dark=M({color:'#2a1626'}),red=M({color:'#e23c34'}),wood=M({map:plankT('#9a5a2c',3,[1,1],900)}),bronze=M({color:'#d08a3a'}),rope=M({color:'#3a2430'});
 for(const sd of [1,-1]){const p=[],uv=[],ix=[];for(let i=0;i<=N;i++)for(let j=0;j<=Mv;j++){const u=i/N,s=j/Mv,y=keel(u)+(rail(u)-keel(u))*s;p.push(px(u,s),y,sd*wT(u)*f(s));uv.push(u*1.0,(y+3)/15)}
  for(let i=0;i<N;i++)for(let j=0;j<Mv;j++){const a=i*(Mv+1)+j,b=a+Mv+1;sd>0?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();mesh(g,hm,S);
  // gold rail cap
  const caps=[];for(let i=0;i<N;i+=1){const a=pt(i/N,rail(i/N),sd),b=pt((i+1)/N,rail((i+1)/N),sd);caps.push(rod(a,b,.15,5))}mesh(mergeGeometries(caps),gold,S)}
 // deck
 const deckY=u=>rail(u)-1.15;{const p=[],uv=[],ix=[];for(let i=0;i<=N;i++){const u=i/N,y=deckY(u);for(const sd of [-1,1]){const q=pt(u,y,sd);p.push(q[0],y,q[2]*.98);uv.push(q[0]/12,q[2]/9+.5)}}for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();mesh(g,dm,S)}
 // stern gallery
 {const st=tex(1024,1400,(g,w,h)=>{g.fillStyle='#d62f31';g.fillRect(0,0,w,h);brush(g,0,0,w,h,900,.2);g.strokeStyle=INK;g.lineWidth=9;
  const row=(y,hh,n)=>{for(let i=0;i<n;i++){const ww=w/n,x=i*ww+ww*.2,W=ww*.6;g.fillStyle='#ffe58a';g.beginPath();g.moveTo(x,y+hh);g.lineTo(x,y+W/2);g.arc(x+W/2,y+W/2,W/2,Math.PI,0);g.lineTo(x+W,y+hh);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x+W/2,y);g.lineTo(x+W/2,y+hh);g.moveTo(x,y+hh*.6);g.lineTo(x+W,y+hh*.6);g.stroke()}};
  const bar=y=>{g.fillStyle='#ffc22e';g.fillRect(0,y,w,46);g.strokeRect(-10,y,w+20,46);for(let x=30;x<w;x+=64){g.fillStyle='#2fa8a0';g.beginPath();g.arc(x,y+23,12,0,7);g.fill();g.stroke()}};
  bar(560);row(640,220,5);bar(900);row(980,220,5);bar(1240);
  g.fillStyle='#2452b8';g.beginPath();g.moveTo(w/2-150,200);g.lineTo(w/2+150,200);g.lineTo(w/2+140,400);g.lineTo(w/2,520);g.lineTo(w/2-140,400);g.closePath();g.fill();g.stroke();g.fillStyle='#ffc22e';for(const [x,y] of [[-60,270],[60,270],[0,380]]){g.beginPath();g.moveTo(w/2+x-42,y+32);g.lineTo(w/2+x-50,y-30);g.lineTo(w/2+x-20,y-4);g.lineTo(w/2+x,y-42);g.lineTo(w/2+x+20,y-4);g.lineTo(w/2+x+50,y-30);g.lineTo(w/2+x+42,y+32);g.closePath();g.fill();g.stroke()}
  for(const x of [150,w-150]){g.beginPath();g.ellipse(x,360,64,120,0,0,7);g.fill();g.stroke()}});
  const sh=new THREE.Shape();sh.moveTo(-2.7,1);sh.lineTo(-2.75,10.4);sh.quadraticCurveTo(0,13.6,2.75,10.4);sh.lineTo(2.7,1);sh.closePath();const g=new THREE.ShapeGeometry(sh,20);const a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,(a.getX(i)+2.8)/5.6,(a.getY(i)-1)/11.3);at(g,-19.15,0,0,0,-Math.PI/2);mesh(g,M({map:st}),S);
  mesh(mergeGeometries([2.85,-2.85].map(z=>rod([-19.2,1,z],[-19.2,10.5,z],.24,8)).concat([at(new THREE.SphereGeometry(.5,12,10),-19.2,12.6,0)])),gold,S)}
 // guns
 const guns=[];for(const row of [0,1]){const G=new THREE.Group(),A=[],B=[],Cc=[],D=[];for(const sd of [1,-1])for(let i=0;i<9;i++){const u=.17+i*.072+row*.02,y=[1.35,3.25][row],q=pt(u,y,sd),z=q[2];
   const g=(w,h,d,dy,dz,rx=0)=>at(new THREE.BoxGeometry(w,h,d),q[0],y+dy,z+sd*dz,0);A.push(g(1.15,1.0,.16,0,.05));D.push(g(.84,.7,.2,0,.07));const l=new THREE.BoxGeometry(1.0,.1,.85);l.translate(0,0,sd*.42);l.rotateX(-sd*.5);l.translate(q[0],y+.55,z+sd*.12);B.push(l);
   const c=new THREE.CylinderGeometry(.17,.22,1.3,10);c.rotateX(Math.PI/2);c.translate(q[0],y-.05,z+sd*.6);Cc.push(c);const c2=new THREE.CylinderGeometry(.25,.25,.18,10);c2.rotateX(Math.PI/2);c2.translate(q[0],y-.05,z+sd*1.2);Cc.push(c2)}
  mesh(mergeGeometries(A),gold,G);mesh(mergeGeometries(B),red,G);mesh(mergeGeometries(Cc),bronze,G);mesh(mergeGeometries(D),dark,G);S.add(G);guns.push(G)}
 // rigging
 const rig=new THREE.Group();S.add(rig);const sails=[];
 const sT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#fff3d4';g.fillRect(0,0,w,h);for(let i=0;i<7;i+=2){g.fillStyle='#2f74d8';g.fillRect(i*w/7,0,w/7,h)}brush(g,0,0,w,h,700,.14,120);g.strokeStyle='rgba(28,16,32,.75)';g.lineWidth=4;for(let i=1;i<7;i++){g.beginPath();g.moveTo(i*w/7,0);g.lineTo(i*w/7,h);g.stroke()}
  g.lineWidth=13;g.strokeStyle=INK;g.fillStyle='#ffc22e';g.beginPath();g.moveTo(w*.3,h*.68);g.lineTo(w*.24,h*.34);g.lineTo(w*.39,h*.48);g.lineTo(w*.5,h*.26);g.lineTo(w*.61,h*.48);g.lineTo(w*.76,h*.34);g.lineTo(w*.7,h*.68);g.closePath();g.fill();g.stroke();for(const x of [.24,.5,.76]){g.beginPath();g.arc(w*x,h*(x==.5?.24:.32),26,0,7);g.fillStyle='#e23c34';g.fill();g.stroke()}});
 const sm=M({map:sT});const wd=[],ro=[],gd=[];
 for(const [x,h,k] of [[-9.5,19,.72],[1,26,1],[10.5,22.5,.9]]){const y0=3.6;wd.push(at(new THREE.CylinderGeometry(.2,.42,h-y0,10),x,(h+y0)/2,0));
  wd.push(at(new THREE.CylinderGeometry(1.15*k,.8*k,.5,12),x,h*.66,0));gd.push(at(new THREE.SphereGeometry(.32,10,8),x,h+.2,0));
  for(const [ya,yb,w1,w2] of [[h*.63,h*.34,5.4*k,6.2*k],[h*.93,h*.69,3.4*k,4.8*k]]){wd.push(rod([x+.35,ya,-w1-.5],[x+.35,ya,w1+.5],.16,7));
   const g=new THREE.PlaneGeometry(1,1,16,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)*2,b=p.getY(i)+.5,w=w2+(w1-w2)*b;p.setXYZ(i,(1-a*a*.75)*Math.sin(Math.PI*Math.min(1,(1-b)*.85+.04))*2.5*k,(b-1)*(ya-yb),a*w*(1-.1*Math.sin(Math.PI*b)))}g.computeVertexNormals();const s=mesh(g,sm,rig);s.position.set(x+.5,ya,0);sails.push(s)}
  const u=(x+18)/36;for(const sd of [1,-1])for(let j=-2;j<=2;j++){const q=pt(u+j*.02-.02,rail(u),sd);ro.push(rod([x,h*.65,0],q,.045,4))}
  for(const sd of [1,-1])for(let r=1;r<9;r++){const t=r/9,a=pt(u-.06,rail(u),sd),b=pt(u+.02,rail(u),sd),m=(q)=>[q[0]+(x-q[0])*t,q[1]+(h*.65-q[1])*t,q[2]*(1-t)];ro.push(rod(m(a),m(b),.03,3))}}
 wd.push(rod([16,6.6,0],[25,10.5,0],.28,8));ro.push(rod([25,10.5,0],[10.5,21,0],.05,4),rod([22,9.2,0],[10.5,14,0],.05,4),rod([10.5,22,0],[1,17,0],.05,4),rod([1,25,0],[-9.5,13,0],.05,4),rod([-9.5,18,0],[-18,9,0],.05,4));
 mesh(mergeGeometries(wd),wood,rig);mesh(mergeGeometries(ro),rope,rig);mesh(mergeGeometries(gd),gold,rig);
 // figurehead
 mesh(mergeGeometries([at(new THREE.ConeGeometry(.5,3.4,8),19.6,5.4,0,0,0,-1.2),at(new THREE.SphereGeometry(.62,12,10),21,6.0,0),at(new THREE.ConeGeometry(.9,.9,9),20.5,5.8,0,0,0,1.3)]),gold,S);
 const fT=tex(512,320,(g,w,h)=>{g.fillStyle='#2f74d8';g.fillRect(0,0,w,h);g.fillStyle='#ffc22e';g.fillRect(w*.3,0,w*.16,h);g.fillRect(0,h*.4,w,h*.2);brush(g,0,0,w,h,150,.15)});const fm=M({map:fT}),flags=[];
 for(const [x,y,s] of [[1,26.4,1],[10.5,22.9,.8],[-9.5,19.4,.8],[-19.3,13,1.25]]){const g=new THREE.PlaneGeometry(4.4*s,2.6*s,14,4);g.translate(2.2*s,1.3*s,0);const m=mesh(g,fm,rig);m.position.set(x,y,0);m.userData.p0=g.attributes.position.array.slice();flags.push(m);if(x<-15){mesh(rod([x,11,0],[x,16.6,0],.1,6),wood,rig)}}
 const wave=(t,dir=1)=>{for(const m of flags){const p=m.geometry.attributes.position,a=m.userData.p0;for(let i=0;i<p.count;i++){const x=a[i*3];p.setZ(i,Math.sin(x*1.9-t*9)*.32*Math.min(1,x*.5));p.setX(i,x*dir)}p.needsUpdate=true;m.geometry.computeVertexNormals()}};
 const old=(v)=>{for(const m of ms){m.color.copy(m.userData.base);if(v)m.color.multiply(new THREE.Color(v))}};
 // hatch, barrels and stairs on deck
 const bar=[],hp=[];for(const [x,z] of [[-4.5,3.1],[-5.4,2.9],[6,-3.1],[6.8,-2.9]]){bar.push(at(new THREE.CylinderGeometry(.42,.42,1.05,12),x,4.4,z));for(const y of [4.1,4.75])hp.push(at(new THREE.CylinderGeometry(.47,.47,.1,12),x,y,z))}mesh(mergeGeometries(bar),wood,S);mesh(mergeGeometries(hp),dark,S);
 return {S,rig,sails,guns,wave,old,deckY,pt};
}
export function makeTown(){const G=new THREE.Group();
 const stone=tex(1024,256,(g,w,h)=>{g.fillStyle='#9a8fa8';g.fillRect(0,0,w,h);g.strokeStyle=INK;g.lineWidth=4;for(let r=0;r<4;r++)for(let x=-60+(r%2)*50;x<w;x+=105){g.fillStyle=`hsl(${260+rnd()*30},${10+rnd()*10}%,${52+rnd()*20}%)`;g.fillRect(x,r*64,105,64);g.strokeRect(x,r*64,105,64)}brush(g,0,0,w,h,500,.14)},[14,1]);
 const top=tex(512,512,(g,w,h)=>{g.fillStyle='#d9b98a';g.fillRect(0,0,w,h);brush(g,0,0,w,h,500,.16);g.strokeStyle='rgba(28,16,32,.5)';g.lineWidth=3;for(let i=0;i<60;i++){g.beginPath();g.ellipse(rnd()*w,rnd()*h,20+rnd()*18,12+rnd()*9,0,0,7);g.stroke()}},[24,4]);
 const q=mesh(new THREE.BoxGeometry(300,4,26),[mat({map:stone}),mat({map:stone}),mat({map:top}),mat({map:top}),mat({map:stone}),mat({map:stone})],G);q.position.set(0,.1,-41);
 const cols=['#f0764a','#ffd27a','#5cc0b0','#e0607e','#fff0cf','#e8a13c','#8fb6e8','#c9443a'];
 const walls=cols.map((c,i)=>tex(512,640,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);brush(g,0,0,w,h,500,.16);g.strokeStyle=INK;g.lineWidth=6;
  for(let r=0;r<3;r++)for(let k=0;k<3;k++){const x=52+k*150,y=40+r*175;if(r==2&&k==1){g.fillStyle='#6b3a26';g.beginPath();g.moveTo(x-8,h);g.lineTo(x-8,y+50);g.arc(x+54,y+50,62,Math.PI,0);g.lineTo(x+116,h);g.fill();g.stroke();continue}g.fillStyle='#fff';g.fillRect(x-8,y-8,124,136);g.strokeRect(x-8,y-8,124,136);g.fillStyle=rnd()>.35?'#5b7fc0':'#ffe58a';g.fillRect(x+6,y+6,96,108);g.strokeRect(x+6,y+6,96,108);g.beginPath();g.moveTo(x+54,y+6);g.lineTo(x+54,y+114);g.moveTo(x+6,y+52);g.lineTo(x+102,y+52);g.stroke()}}));
 const roofT=tex(512,256,(g,w,h)=>{g.fillStyle='#b8452f';g.fillRect(0,0,w,h);g.strokeStyle=INK;g.lineWidth=3;for(let r=0;r<8;r++)for(let x=(r%2)*16;x<w+20;x+=32){g.fillStyle=`hsl(${8+rnd()*12},60%,${38+rnd()*16}%)`;g.beginPath();g.arc(x,r*32+10,18,0,Math.PI);g.fill();g.stroke()}},[2,1]);
 const rm=mat({map:roofT}),wm=walls.map(w=>mat({map:w}));
 for(let row=0;row<2;row++){let x=-92+row*4;let i=row*3;while(x<92){const w=7+rnd()*3.5,h=9+rnd()*6+row*5,z=-44-row*10;const m=mesh(new THREE.BoxGeometry(w,h,8),wm[i++%8],G);m.position.set(x+w/2,2+h/2,z);
  const s=new THREE.Shape();s.moveTo(-w/2-.5,0);s.lineTo(0,w*.6);s.lineTo(w/2+.5,0);s.closePath();const r=new THREE.ExtrudeGeometry(s,{depth:9,bevelEnabled:false});const o=mesh(r,rm,G);o.position.set(x+w/2,2+h,z-4.5);const c=mesh(new THREE.BoxGeometry(1,3,1),mat({color:'#8a4636'}),G);c.position.set(x+w*.75,2+h+w*.4,z);x+=w+.3}}
 const green=mat({color:'#4fb59a'}),br=wm[4];for(const [x,h] of [[-34,26],[26,34],[62,22]]){const b=mesh(new THREE.BoxGeometry(7,h,7),br,G);b.position.set(x,h/2+2,-66);const c=mesh(new THREE.ConeGeometry(5.4,h*.75,4),green,G);c.rotation.y=Math.PI/4;c.position.set(x,h+2+h*.37,-66);const s=mesh(new THREE.SphereGeometry(.8,10,8),mat({color:'#ffc22e'}),G);s.position.set(x,h*1.77+2,-66)}
 const hill=mat({map:tex(512,512,(g,w,h)=>{g.fillStyle='#57a84a';g.fillRect(0,0,w,h);brush(g,0,0,w,h,900,.2)},[5,3])});for(const [x,z,r,h] of [[-90,-100,46,24],[-20,-115,60,30],[70,-108,54,26],[150,-80,40,22],[-160,-70,46,20]]){const m=mesh(new THREE.SphereGeometry(r,24,14),hill,G,false);m.scale.y=h/r;m.position.set(x,0,z)}
 return G}
export function makeSea(){const g=new THREE.PlaneGeometry(1,1,190,190);g.rotateX(-Math.PI/2);const a=g.attributes.position;for(let i=0;i<a.count;i++){const f=v=>Math.sign(v)*(Math.abs(v)*130+Math.pow(Math.abs(v)*2,4)*420);a.setX(i,f(a.getX(i)));a.setZ(i,f(a.getZ(i)))}
 const base=a.array.slice();
 const u={t:{value:0},ship:{value:new THREE.Vector4(0,0,18,1)},deep:{value:new THREE.Color('#0b4fb4')},mid:{value:new THREE.Color('#1583e0')},lite:{value:new THREE.Color('#58cdf5')},fog:{value:new THREE.Color('#bfe6ff')}};
 const m=new THREE.ShaderMaterial({uniforms:u,side:THREE.DoubleSide,vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 w;uniform float t;uniform vec4 ship;uniform vec3 deep,mid,lite,fog;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3+9.)*.15;}
 void main(){vec2 p=w.xz;float d=distance(cameraPosition,w);vec2 q=p*vec2(.16,.34)+vec2(t*.22,t*.1);q+=(vec2(fb(p*.2+t*.1),fb(p*.2+7.-t*.12))-.5)*1.6;
 float a=fb(q),k=smoothstep(-.5,.7,w.y*.9+(a-.5)*1.5);vec3 c=mix(deep,mid,smoothstep(.1,.6,k));c=mix(c,lite,smoothstep(.66,.74,k)*.75);
 float r=abs(fb(q*1.7+4.)-.5);float line=(1.-smoothstep(.006,.022,r))*smoothstep(.42,.62,a);c=mix(c,vec3(.93,.99,1.),line*.85*smoothstep(110.,30.,d));float r2=fb(q*vec2(3.6,5.)+t*.15);c=mix(c,lite,smoothstep(.6,.64,r2)*.5*smoothstep(90.,15.,d));c=mix(c,deep*.75,smoothstep(.37,.33,r2)*.45*smoothstep(90.,15.,d));
 if(ship.w>0.){vec2 s=(p-ship.xy)/vec2(ship.z+1.2,ship.z*.27);s.y*=1.+.5*max(0.,s.x);float e=length(s)+(.16*(fb(p*.9+t*.7)-.5));c=mix(c,deep*.6,.55*smoothstep(1.5,.9,e));c=mix(c,vec3(.95,1.,1.),smoothstep(1.12,1.07,e)*smoothstep(.9,1.,e)*ship.w);c=mix(c,vec3(.8,.96,1.),smoothstep(1.3,1.28,e)*smoothstep(1.235,1.25,e)*.8*ship.w);}
 c=mix(c,fog,smoothstep(50.,330.,d)*.7);gl_FragColor=vec4(c,1.);}`});
 const M=new THREE.Mesh(g,m);M.frustumCulled=false;
 const H=(x,z,t,A)=>A*(.5*Math.sin(x*.19+t*1.3)+.4*Math.sin(z*.27-t*1.1+x*.07)+.25*Math.sin(x*.43+z*.31+t*1.9));
 return {M,u,H,step(t,A){for(let i=0;i<a.count;i++){const x=base[i*3],z=base[i*3+2];a.setY(i,H(x,z,t,A)*Math.exp(-Math.hypot(x,z)/140))}a.needsUpdate=true;u.t.value=t}}}
export function makeSky(){const u={a:{value:new THREE.Color('#1468d8')},b:{value:new THREE.Color('#8fd8ff')},c:{value:new THREE.Color('#fff0c8')}};return {u,M:new THREE.Mesh(new THREE.SphereGeometry(900,32,20),new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;uniform vec3 a,b,c;void main(){float h=normalize(d).y;vec3 k=mix(c,b,smoothstep(-.02,.13,h));k=mix(k,a,smoothstep(.08,.6,h));gl_FragColor=vec4(k,1.);}`}))}}
export function makeCanoe(){const G=new THREE.Group();const g=new THREE.SphereGeometry(1,28,12,0,Math.PI*2,Math.PI/2,Math.PI/2);g.scale(3.6,.9,.85);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setY(i,p.getY(i)+Math.pow(Math.abs(x)/3.6,3)*.75)}g.computeVertexNormals();const wm=mat({map:plankT('#c9772f',7,[2,1],300)});mesh(g,wm,G).position.y=.6;const e=new THREE.EllipseCurve(0,0,3.6,.85);const rp=e.getPoints(40).map(v=>new THREE.Vector3(v.x,.62+Math.pow(Math.abs(v.x)/3.6,3)*.75,v.y));mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp,true),60,.09,6,true),mat({color:'#ffc22e'}),G);
 const F=new THREE.Group();const fm=mat({map:tex(512,1024,(g,w,h)=>{g.fillStyle='#f6f3ea';g.fillRect(0,0,w,h);brush(g,0,0,w,h,200,.1);g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(0,330);g.lineTo(w,330);g.stroke();g.fillStyle='#aab4c8';for(const y of [200,380]){g.fillRect(60,y,34,110);g.strokeRect(60,y,34,110)}
  for(const [x,y,c] of [[250,110,'#e8433a'],[340,170,'#ffc629'],[300,520,'#2fa39a'],[390,470,'#d93673']]){g.fillStyle=c;g.beginPath();g.arc(x,y,26,0,7);g.fill();g.stroke()}g.fillStyle='#fff7c0';g.fillRect(200,600,150,130);g.strokeRect(200,600,150,130)})});mesh(new THREE.BoxGeometry(1.7,3.1,1.1),fm,F).position.y=0;G.add(F);return {G,F}}
export function makeMuseum(){const G=new THREE.Group();const fl=mesh(new THREE.PlaneGeometry(150,110),mat({map:plankT('#8a5a3c',10,[9,8],400)}),G);fl.rotation.x=-Math.PI/2;fl.position.y=-3.4;
 const wt=tex(1024,512,(g,w,h)=>{g.fillStyle='#4a3a63';g.fillRect(0,0,w,h);brush(g,0,0,w,h,800,.16);g.strokeStyle=INK;g.lineWidth=5;for(let x=0;x<w;x+=128){g.strokeRect(x,0,128,h);g.fillStyle='#ffd88a';g.fillRect(x+40,60,48,170);g.strokeRect(x+40,60,48,170)}},[3,1]);const wm=mat({map:wt});
 const w=(a,b,x,y,z,ry)=>{const m=mesh(new THREE.PlaneGeometry(a,b),wm,G,false);m.position.set(x,y,z);m.rotation.y=ry};w(150,40,0,16.6,-26,0);w(110,40,-48,16.6,0,Math.PI/2);w(110,40,48,16.6,0,-Math.PI/2);
 const c=mesh(new THREE.PlaneGeometry(150,110),mat({color:'#2e2444'}),G,false);c.rotation.x=Math.PI/2;c.position.y=34;
 const bm=mat({color:'#6b3f2a'});for(let x=-44;x<48;x+=11){mesh(new THREE.BoxGeometry(1,1.4,60),bm,G,false).position.set(x,32,0)}
 // balcony
 mesh(new THREE.BoxGeometry(96,.7,7),mat({map:plankT('#a8673c',3,[8,1],300)}),G).position.set(0,5,-21);const r=[];for(let x=-46;x<47;x+=2)r.push(rod([x,5.3,-17.6],[x,6.7,-17.6],.07,5));r.push(rod([-48,6.7,-17.6],[48,6.7,-17.6],.13,6));mesh(mergeGeometries(r),mat({color:'#ffc22e'}),G);
 const cr=[];for(let x=-12;x<15;x+=4.5)for(const s of [1,-1])cr.push(rod([x,-3.4,s*5],[x,-.6,s*3.4],.3,6),rod([x,-3.4,s*2.4],[x,-1.8,s*1.6],.3,6));mesh(mergeGeometries(cr),mat({color:'#5a6a8c'}),G);
 // rope barrier
 const po=[];for(let x=-20;x<=28;x+=4)po.push(rod([x,-3.4,8.5],[x,-2,8.5],.1,8),at(new THREE.SphereGeometry(.18,8,6),x,-1.95,8.5));mesh(mergeGeometries(po),mat({color:'#ffc22e'}),G);const rp=[];for(let x=-20;x<28;x+=4)rp.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,-2.1,8.5),new THREE.Vector3(x+2,-2.9,8.5),new THREE.Vector3(x+4,-2.1,8.5)),8,.08,5));mesh(mergeGeometries(rp),mat({color:'#d6263a'}),G);return G}
export function makePalace(){const G=new THREE.Group();const ct=tex(1024,512,(g,w,h)=>{for(let x=0;x<w;x+=64){const l=g.createLinearGradient(x,0,x+64,0);l.addColorStop(0,'#6a1030');l.addColorStop(.5,'#d93046');l.addColorStop(1,'#7a1434');g.fillStyle=l;g.fillRect(x,0,64,h)}brush(g,0,0,w,h,300,.12);g.strokeStyle=INK;g.lineWidth=4;for(let x=0;x<w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}g.fillStyle='#ffc22e';g.fillRect(0,0,w,40);g.strokeRect(-9,0,w+20,40)});
 const b=mesh(new THREE.PlaneGeometry(26,11),mat({map:ct}),G);b.position.set(0,5.5,-5);const ck=tex(512,512,(g,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#f6e4c4':'#9a4a5c';g.fillRect(i*128,j*128,128,128)}brush(g,0,0,w,h,300,.14);g.strokeStyle=INK;g.lineWidth=3;for(let i=0;i<5;i++){g.strokeRect(i*128,-9,128,w+20);g.strokeRect(-9,i*128,w+20,128)}},[4,3]);const f=mesh(new THREE.PlaneGeometry(26,20),mat({map:ck}),G);f.rotation.x=-Math.PI/2;
 const ft=tex(512,640,(g,w,h)=>{g.fillStyle='#ffc22e';g.fillRect(0,0,w,h);g.strokeStyle=INK;g.lineWidth=12;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#7fc4f0';g.fillRect(50,50,w-100,h-100);g.strokeRect(50,50,w-100,h-100);g.fillStyle='#2f74d8';g.fillRect(50,420,w-100,170);g.fillStyle='#8a4a26';g.beginPath();g.moveTo(110,390);g.lineTo(400,390);g.lineTo(350,490);g.lineTo(150,490);g.closePath();g.fill();g.stroke();g.fillStyle='#fff3d4';g.beginPath();g.moveTo(250,370);g.lineTo(250,110);g.quadraticCurveTo(420,240,380,370);g.closePath();g.fill();g.stroke()});for(const x of [-3.6,3.9])mesh(new THREE.PlaneGeometry(2.6,3.2),mat({map:ft}),G).position.set(x,5.6,-4.8);
 const wm=mat({map:plankT('#a8562a',3,[1,1],500)});mesh(new THREE.BoxGeometry(2.6,.2,1.5),wm,G).position.set(2.1,1.15,.2);for(const [x,z] of [[1,-.4],[3.2,-.4],[1,.8],[3.2,.8]])mesh(new THREE.CylinderGeometry(.1,.1,1.1,8),wm,G).position.set(x,.55,z);return G}
export function makeBed(){const G=new THREE.Group();const g=new THREE.PlaneGeometry(260,200,60,50);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,Math.sin(p.getX(i)*.15)*.7+Math.sin(p.getZ(i)*.2+p.getX(i)*.05)*.9-3.2);g.computeVertexNormals();mesh(g,mat({map:tex(512,512,(g,w,h)=>{g.fillStyle='#c9b48a';g.fillRect(0,0,w,h);brush(g,0,0,w,h,800,.2)},[12,9])}),G);
 const rk=mat({color:'#6f6aa8'}),wd=mat({color:'#3fae6a'});for(let i=0;i<34;i++){const r=.8+rnd()*2.2,m=mesh(new THREE.DodecahedronGeometry(r,0),rk,G);const a=rnd()*6.28,d=11+rnd()*34;m.position.set(Math.cos(a)*d*1.5,-2.9,Math.sin(a)*d);m.rotation.set(rnd()*3,rnd()*3,0)}
 const ws=[];for(let i=0;i<60;i++){const a=rnd()*6.28,d=9+rnd()*26,x=Math.cos(a)*d*1.5,z=Math.sin(a)*d,h=2+rnd()*4;ws.push(at(new THREE.ConeGeometry(.28,h,5),x,-3+h/2,z))}mesh(mergeGeometries(ws),wd,G);return G}

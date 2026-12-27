import {loadAthlete} from './athletes.js';
// RALLY: The Point Before the Point. Original, deterministic real-time brand film.
export function createFilm(T, canvas, caption, progress, cue) {
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;
 const scene=new T.Scene();scene.background=new T.Color(0x080d14);scene.fog=new T.FogExp2(0x080d14,.028);
 const camera=new T.PerspectiveCamera(37,1,.04,90),V=(x,y,z)=>new T.Vector3(x,y,z);
 const mat=(color,roughness=.5,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const ivory=mat(0xdde2df,.29,.45),dark=mat(0x1b2631,.38,.35),red=mat(0xb52531,.76),wood=mat(0x9e7750,.55),blue=mat(0x154b75,.68),skin=mat(0x9a7057,.68),shirt=mat(0x202e40,.85),shoe=mat(0xe3e6dc,.7);
 const lime=new T.MeshStandardMaterial({color:0xc9f96b,emissive:0x91bd37,emissiveIntensity:.24,roughness:.34});
 const mesh=(g,m,p,x=0,y=0,z=0)=>{let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const box=(p,m,w,h,d,x=0,y=0,z=0)=>mesh(new T.BoxGeometry(w,h,d),m,p,x,y,z);
 const sphere=(p,m,r,x=0,y=0,z=0)=>mesh(new T.SphereGeometry(r,32,20),m,p,x,y,z);
 const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
 const floor=box(scene,mat(0x202a32,.27,.35),38,.2,32,0,-.11,0);
 scene.add(new T.HemisphereLight(0xb5d5fa,0x372519,.75));
 const key=new T.SpotLight(0xffe7cc,150,28,.68,.65,1.4);key.position.set(-3,7,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0002;scene.add(key,key.target);
 const rim=new T.DirectionalLight(0x8ebaff,2.4);rim.position.set(4,5,-6);scene.add(rim);
 const fill=new T.DirectionalLight(0xffffff,.65);fill.position.set(-7,4,1);scene.add(fill);
 function beam(parent,a,b,r,m){let o=mesh(new T.CylinderGeometry(r,r,1,12),m,parent);setBeam(o,a,b);return o}
 function setBeam(o,a,b){let d=b.clone().sub(a);o.position.copy(a).add(b).multiplyScalar(.5);o.scale.y=d.length();o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
 function paddle(p){let g=group(p);let core=mesh(new T.CylinderGeometry(.24,.24,.035,64),wood,g);core.rotation.x=Math.PI/2;for(let s of [-1,1]){let face=mesh(new T.CylinderGeometry(.235,.235,.008,64),s===1?red:dark,g,0,0,s*.021);face.rotation.x=Math.PI/2;face.scale.z=1.10;}box(g,wood,.085,.29,.055,0,-.34,0);return g}
 const stage=group(scene),court=group(stage,0,0,-.4);
 box(court,blue,3.05,.11,5.48,0,1.47,0);
 for(let s of [-1,1]){box(court,ivory,.03,.006,5.48,s*1.49,1.53,0);box(court,ivory,3.05,.006,.03,0,1.53,s*2.71);for(let z of [-1.85,1.85])box(court,dark,.09,1.45,.09,s*1.13,.72,z)}
 const net=group(court,0,1.54,0);for(let i=0;i<=76;i++)box(net,ivory,.004,.3,.005,-1.6+i*3.2/76,.15,0);for(let i=0;i<10;i++)box(net,ivory,3.2,.004,.005,0,i*.033,0);box(net,ivory,3.23,.021,.02,0,.3,0);for(let s of [-1,1])box(net,dark,.05,.36,.05,s*1.62,.17,0);
 const ball=sphere(scene,mat(0xf8f7e9,.24),.04);
 const macro=paddle(scene);
 // Beveled custom letter geometry; coordinates in a normalized 1.6-unit cap height.
 const outline={R:[[0,0],[.27,0],[.27,.67],[.48,.67],[.95,0],[1.26,0],[.73,.75],[1.03,.92],[1.15,1.14],[1.12,1.36],[.9,1.6],[0,1.6]],A:[[0,0],[.3,0],[.42,.36],[.93,.36],[1.06,0],[1.36,0],[.81,1.6],[.52,1.6]],L:[[0,0],[1.11,0],[1.11,.28],[.29,.28],[.29,1.6],[0,1.6]],Y:[[.51,0],[.81,0],[.81,.67],[1.39,1.6],[1.05,1.6],[.66,.94],[.31,1.6],[0,1.6],[.51,.67]]};
 function glyph(c){const s=new T.Shape();outline[c].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();if(c==='R'||c==='A'){let h=new T.Path(),pts=c==='R'?[[.27,.94],[.77,.94],[.89,1.07],[.88,1.24],[.76,1.32],[.27,1.32]]:[[.53,.64],[.83,.64],[.67,1.13]];pts.forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));h.closePath();s.holes.push(h)}let geo=new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.035,bevelThickness:.035,curveSegments:16});geo.translate(-.62,0,-.08);return mesh(geo,ivory,scene)}
 const letters='RALLY'.split('').map(glyph),slots=[-2.95,-1.48,0,1.45,2.93];
 // A jointed sculptural athlete, with independent elbow, wrist, shoulders and footwork.
 function athlete(m){let root=group(scene),torso=mesh(new T.CapsuleGeometry(.19,.43,6,16),m,root,0,1.11,0),head=sphere(root,skin,.16,0,1.67,0),hips=box(root,dark,.34,.23,.23,0,.79,0);
 let arms=Array.from({length:4},()=>beam(root,V(0,0,0),V(0,1,0),.077,skin)),legs=Array.from({length:4},()=>beam(root,V(0,0,0),V(0,1,0),.104,dark)),feet=[box(root,shoe,.22,.12,.35),box(root,shoe,.22,.12,.35)],bat=paddle(root);
 function pose(k=0,mark=0){let l=V(-.18,.8,0),r=V(.18,.8,0),lk=V(-.36,.42,.12),rk=V(.36,.4,-.1),lf=V(-.45,.09,.18),rf=V(.45,.09,-.15),sh=V(.24,1.36,0),el=V(.41+.18*k,1.13,.12),wr=V(.61+.15*k,1.28+.17*k,.29+.20*k),sl=V(-.24,1.36,0),le=V(-.40,1.13,.1),lw=V(-.45,1.0,.27);
 if(mark){l=V(0,.79,0);r=V(0,.79,0);lk=V(0,.44,0);rk=V(.32,.09,0);lf=V(0,.09,0);rf=V(.78,.09,0);sh=V(0,1.34,0);el=V(.29,1.11,0);wr=V(.65,1.28,0);sl=V(-.04,1.32,0);le=V(-.06,1.04,0);lw=V(-.02,.89,0);}
 [[l,lk],[lk,lf],[r,rk],[rk,rf]].forEach((p,i)=>setBeam(legs[i],...p));[[sh,el],[el,wr],[sl,le],[le,lw]].forEach((p,i)=>setBeam(arms[i],...p));feet[0].position.copy(lf);feet[1].position.copy(rf);bat.position.copy(wr).add(V(.09,.18,.03));bat.rotation.set(.12,-.35+k*.7,-.35+k*.5);torso.rotation.z=-k*.14;head.rotation.y=k*.2;}
 return {root,pose,bat};}
 const a=athlete(shirt),b=athlete(red);
 const humans=[null,null],people=[a,b],original=people.map(p=>[...p.root.children]);
 const assetsReady=Promise.allSettled(people.map((p,i)=>loadAthlete(T,p.root,i).then(h=>{humans[i]=h;return h;})));
 function updateHuman(t){people.forEach((p,i)=>{let h=humans[i];if(!h)return;let live=t>=7.5&&t<18;h.rig.visible=live;original[i].forEach(o=>o.visible=!live||o===p.bat);if(!live)return;let k=t<11.5?0:Math.cos((t-11.5-i)*Math.PI)*.75;h.pose(k);p.root.updateMatrixWorld(true);p.bat.position.copy(p.root.worldToLocal(h.hand.getWorldPosition(new T.Vector3())));p.bat.position.y+=.12;p.bat.rotation.set(.08,.35*k,-.40+k*.3);});}
 
 const dust=new T.BufferGeometry(),pts=new Float32Array(240*3);let seed=17;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;for(let i=0;i<pts.length;i+=3){pts[i]=(rand()-.5)*14;pts[i+1]=rand()*7;pts[i+2]=(rand()-.5)*10}dust.setAttribute('position',new T.BufferAttribute(pts,3));scene.add(new T.Points(dust,new T.PointsMaterial({color:0xbfd5ef,size:.025,transparent:true,opacity:.42,depthWrite:false})));
 const stands=group(scene);for(let side of [-1,1])for(let row=0;row<5;row++){box(stands,dark,1.1,.28,11,side*(4+row*.8),row*.34+.12,0);let heads=new T.InstancedMesh(new T.SphereGeometry(.11,8,6),skin,22),bodies=new T.InstancedMesh(new T.CapsuleGeometry(.16,.24,2,6),shirt,22),d=new T.Object3D();for(let i=0;i<22;i++){d.position.set(side*(4+row*.8),row*.34+.62,-5.1+i*.48);d.updateMatrix();heads.setMatrixAt(i,d.matrix);d.position.y-=.28;d.updateMatrix();bodies.setMatrixAt(i,d.matrix);bodies.setColorAt(i,new T.Color([0x283746,0x55596a,0x803c3f,0x77716d][(i+row)%4]));}stands.add(heads,bodies)}
 for(let x of [-4,4])for(let z of [-4,0,4])box(stands,new T.MeshBasicMaterial({color:0xd9ecff}),1.4,.06,.3,x,5.8,z);
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},mix=(a,b,p)=>a+(b-a)*p;
 const beats=[[0,'01 / THE SILENCE'],[3.5,'02 / THE CONTACT'],[7.5,'03 / THE CHALLENGE'],[11.5,'04 / THE RALLY'],[18,'05 / THE MARK'],[23,'EVERY POINT MATTERS']];
 const sounds=[[.65,'bounce'],[1.6,'bounce'],[2.45,'bounce'],[4.15,'hit'],[6.8,'net'],[9,'hit'],[11.5,'serve'],[12.5,'hit'],[13.5,'hit'],[14.5,'hit'],[15.5,'hit'],[16.5,'hit'],[17.5,'point'],[21,'hit']];
 let last=-1;
 function render(t,withSound=true){t=Math.max(0,Math.min(27,t));let w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;if(renderer.getSize(new T.Vector2()).x!==w||renderer.getSize(new T.Vector2()).y!==h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}let u=t;
 court.visible=t>=7.5&&t<20;stands.visible=t>=11.5;macro.visible=t>=3.5&&t<7.5;ball.visible=t<18;letters.forEach(o=>o.visible=false);a.root.visible=b.root.visible=false;a.root.scale.setScalar(1);b.root.scale.setScalar(1);key.intensity= t<3.5?mix(28,135,t/3.5):150;
 if(t<3.5){ball.position.set(-.14+u*.08,.05+Math.abs(Math.sin(u*3.3))*.8*Math.exp(-u*.28),0);camera.position.set(.25,.45,1.45-u*.09);camera.lookAt(ball.position.x,.38,0);}
 else if(t<7.5){let p=ease((t-3.5)/4);macro.position.set(0,.88,0);macro.rotation.set(.12,p*2.4-.5,.4-p*.8);ball.position.set(mix(-.8,.7,p),1.15+Math.sin(p*Math.PI)*.16,.22);camera.position.set(Math.sin(p*1.8)*1.4,1.35,2.6);camera.lookAt(0,.95,0);}
 else if(t<11.5){let p=ease((t-7.5)/4);a.root.visible=b.root.visible=true;a.root.position.set(-.7,0,3.0);b.root.position.set(.7,0,-3.7);a.root.rotation.y=Math.PI;b.root.rotation.y=0;a.pose(Math.sin(t*2)*.3);b.pose(-.2);ball.position.set(-.3,1.8,2.5);net.scale.set(1,Math.max(.05,p),1);camera.position.set(mix(4.7,5.7,p),mix(2.2,3.4,p),mix(5.8,7.8,p));camera.lookAt(0,1.1,-.4);}
 else if(t<18){net.scale.y=1;let v=(t-11.5),n=Math.floor(v),p=v-n,dir=n%2===0?1:-1;a.root.visible=b.root.visible=true;a.root.position.set(-.34+Math.sin(v*2)*.4,0,3.0);b.root.position.set(.34+Math.sin(v*2+1)*.4,0,-3.7);a.root.rotation.y=Math.PI;b.root.rotation.y=0;a.pose(dir===1?Math.cos(p*Math.PI*2):-.2);b.pose(dir===-1?Math.cos(p*Math.PI*2):-.2);ball.position.set(Math.sin(v*1.9)*.6,1.57+Math.abs(Math.sin(p*Math.PI*2))*.72,mix(2.75,-3.45,dir===1?p:1-p));camera.position.set(5.1*Math.cos(v*.2),2.5+v*.12,6.9+Math.sin(v*.2)*2);camera.lookAt(0,1.05,-.4);}
 else {let p=ease((t-18)/5);letters.forEach((o,i)=>{o.visible=i!==2||p<.24;o.position.set(slots[i],.12+(1-p)*Math.abs(i-2)*.6,0);o.rotation.set((1-p)*.42,(1-p)*(i-2)*.42,0);o.scale.setScalar(.65+.35*p);});a.root.visible=true;a.root.position.set(mix(-.45,-.45,p),.04,0);a.root.rotation.y=0;a.pose(0,1);a.root.scale.setScalar(.98);a.root.visible=p>=.24;camera.position.set(mix(6,0,p),mix(3.1,1.25,p),mix(9,11.5,p));camera.lookAt(0,.96,0);if(camera.aspect<1.4)camera.position.z*=1.4/camera.aspect;}
 if(t>=23){letters[2].visible=false;key.intensity=150+Math.sin(t*1.2)*4}
 updateHuman(t);caption.textContent=beats.filter(x=>x[0]<=t).at(-1)[1];progress.style.width=t/27*100+'%';if(withSound&&t>=last)sounds.forEach(([at,name])=>{if(last<at&&t>=at)cue(name)});last=t;renderer.render(scene,camera);
 }
 return {render,assetsReady,reset(){last=-1},dispose(){renderer.dispose()}};
}

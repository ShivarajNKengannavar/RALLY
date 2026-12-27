// Asset-backed character experiment. No motion capture is claimed.
const urls=['https://models.codelove.in/models/sports-male-01.glb','https://models.codelove.in/models/sports-male-03.glb'];
export async function loadAthlete(T,root,index){
 const [{GLTFLoader},{MeshoptDecoder}]=await Promise.all([import('https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js'),import('https://esm.sh/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js')]);
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
 let gltf;try{gltf=await loader.loadAsync(new URL('assets/athlete-'+index+'.glb',import.meta.url).href)}catch{gltf=await loader.loadAsync(urls[index])}
 const model=gltf.scene;model.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());if(!Number.isFinite(size.y)||size.y<.01)throw Error('Invalid athlete dimensions');
 const rig=new T.Group();model.scale.setScalar(1.79/size.y);model.position.set(-(bounds.min.x+bounds.max.x)*.5*model.scale.x,-bounds.min.y*model.scale.y,-(bounds.min.z+bounds.max.z)*.5*model.scale.z);rig.add(model);let bones=[];model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}if(o.isBone)bones.push(o);});
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 const find=(side,parts)=>bones.find(b=>{const n=norm(b.name);return parts.some(p=>n.endsWith(side+p)||n.endsWith((side==='r'?'right':'left')+p))});
 const arm=find('r',['upperarm','arm']),fore=find('r',['forearm','lowerarm']),hand=find('r',['hand','wrist']),leftArm=find('l',['upperarm','arm']),leftFore=find('l',['forearm','lowerarm']),rightThigh=find('r',['thigh','upleg','upperleg']),leftThigh=find('l',['thigh','upleg','upperleg']),rightCalf=find('r',['calf','leg','lowerleg']),leftCalf=find('l',['calf','leg','lowerleg']);
 const spine=bones.find(b=>/spine1$|spine01$|chest$/.test(norm(b.name)));if(!arm||!fore||!hand)throw Error('Athlete skeleton not compatible: '+bones.map(b=>b.name).slice(0,8).join(', '));
 let rests=new Map(bones.map(b=>[b,b.quaternion.clone()]));const rotate=(b,x,y,z)=>{if(b)b.quaternion.copy(rests.get(b)).multiply(new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'XYZ')))};
 root.add(rig);
 // Hand-authored joint motion; replace with licensed captured stroke clips when available.
 function pose(k){let q=Math.max(-1,Math.min(1,k));rotate(spine,.10,.24*q,.08*q);rotate(arm,-.28,.25*q,-.85+.28*q);rotate(fore,-.72-.30*q,.18,.08);rotate(hand,-.1,.10*q,.15*q);rotate(leftArm,.1,-.25,.70);rotate(leftFore,-.55,0,0);rotate(rightThigh,-.18,0,-.09);rotate(leftThigh,-.18,0,.09);rotate(rightCalf,.30,0,0);rotate(leftCalf,.30,0,0);model.updateMatrixWorld(true)}
 return {rig,hand,pose,chain:[fore,arm]};
}

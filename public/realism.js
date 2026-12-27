import {loadAthlete} from './athletes.js';
// Runtime loads only locally packaged assets; old geometry is a transparent fallback.
export function setupRealism(T,renderer,scene,paddles){
 const status={environment:false,plywood:false,paddle:false,opponent:false,crowd:false,errors:[]};
 const asset=name=>new URL('assets/'+name,import.meta.url).href;
 const opponent=new T.Group();scene.add(opponent);opponent.position.set(-.27,0,-2.04);opponent.visible=false;
 let character=null;
 const jobs=[];
 jobs.push((async()=>{const t=await new T.TextureLoader().loadAsync(asset('crowd.jpg'));t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const m=new T.MeshBasicMaterial({map:t,color:0xa6b1bc});const backdrop=new T.Group();for(let s of [-1,1]){let plane=new T.Mesh(new T.PlaneGeometry(12,2.65),m);plane.position.set(s*7.75,2.7,-.25);plane.rotation.y=-s*Math.PI/2;backdrop.add(plane);}let back=new T.Mesh(new T.PlaneGeometry(14,3.0),m);back.position.set(0,2.5,-9.75);backdrop.add(back);scene.add(backdrop);status.crowd=true;})());
 jobs.push((async()=>{const {RGBELoader}=await import('https://esm.sh/three@0.170.0/examples/jsm/loaders/RGBELoader.js');const hdr=await new RGBELoader().loadAsync(asset('gym.hdr'));hdr.mapping=T.EquirectangularReflectionMapping;const pmrem=new T.PMREMGenerator(renderer);const target=pmrem.fromEquirectangular(hdr);scene.environment=target.texture;scene.environmentIntensity=.6;hdr.dispose();pmrem.dispose();status.environment=true;})());
 jobs.push((async()=>{const {GLTFLoader}=await import('https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js');const {MeshoptDecoder}=await import('https://esm.sh/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js');const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);const {scene:model}=await loader.loadAsync(asset('paddle.glb'));model.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(model),sz=bounds.getSize(new T.Vector3());if(sz.y<.001||sz.y<sz.x)throw Error('Unexpected paddle orientation');const scale=.255/sz.y;model.scale.setScalar(scale);model.position.set(-(bounds.min.x+bounds.max.x)*.5*scale,-bounds.max.y*scale+.083,-(bounds.min.z+bounds.max.z)*.5*scale);model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;}});paddles.forEach((p,i)=>{p.children.forEach(o=>o.visible=false);const m=model.clone(true);if(i===1)m.rotation.y=Math.PI;p.add(m)});status.paddle=true;})());
 jobs.push((async()=>{const texture=await new T.TextureLoader().loadAsync(asset('plywood.jpg'));texture.colorSpace=T.SRGBColorSpace;texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(.18,.45);for(const p of paddles)p.traverse(o=>{if(o.isMesh&&o.material?.map&&o.geometry?.type==='ExtrudeGeometry'){o.material.map=texture;o.material.needsUpdate=true;}});status.plywood=true;})());
 jobs.push(loadAthlete(T,opponent,0).then(h=>{character=h;opponent.visible=true;status.opponent=true;}));
 const ready=Promise.allSettled(jobs).then(results=>{results.forEach((r,i)=>{if(r.status==='rejected')status.errors.push(String(r.reason));});return status;});
 const grip=new T.Vector3(),point=new T.Vector3(),quat=new T.Quaternion(),delta=new T.Quaternion(),inverse=new T.Quaternion();
 function update(dt,bat,stroke){
  if(!character)return;
  // Follow the racket centre with footwork; solve hand reach toward the physical handle.
  opponent.position.x+=(bat.position.x-.27-opponent.position.x)*(1-Math.exp(-dt*8));
  opponent.position.z=-1.98;
  character.pose(stroke);
  opponent.updateMatrixWorld(true);
  bat.updateMatrixWorld(true);grip.set(0,-.123,0);bat.localToWorld(grip);
  const chain=character.chain||[];
  for(let it=0;it<5;it++){for(let bone of chain){if(!bone)continue;bone.getWorldPosition(point);const a=character.hand.getWorldPosition(new T.Vector3()).sub(point).normalize(),b=grip.clone().sub(point).normalize();if(a.lengthSq()<.1||b.lengthSq()<.1)continue;delta.setFromUnitVectors(a,b);bone.parent.getWorldQuaternion(quat);inverse.copy(quat).invert();bone.quaternion.premultiply(inverse.multiply(delta).multiply(quat)).normalize();bone.updateWorldMatrix(false,true);}}
 }
 return {ready,status,update};
}

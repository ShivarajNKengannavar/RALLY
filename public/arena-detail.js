// Court detail layer shared by the playable arena. No external textures required.
export function detailArena(T,scene,tableMaterial,floorMaterial){
 const tex=(kind)=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let d=g.createImageData(512,512),seed=71;for(let i=0;i<d.data.length;i+=4){seed=Math.imul(seed,1664525)+1013904223|0;let v=(seed>>>24),base=kind==='floor'?185:210;let a=base+Math.floor((v-128)*.16);d.data.set([a,a,a,255],i)}g.putImageData(d,0,0);let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(kind==='floor'?12:3,kind==='floor'?12:3);return t};
 tableMaterial.bumpMap=tex('table');tableMaterial.bumpScale=.0011;tableMaterial.roughness=.72;floorMaterial.bumpMap=tex('floor');floorMaterial.bumpScale=.003;floorMaterial.roughness=.66;
 const mat=(color,roughness=.6,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});const structure=mat(0x202b35,.42,.65),wall=mat(0x18232c,.88),rail=mat(0x566472,.3,.7),line=mat(0xd9d4c7,.7);
 const box=(w,h,d,m,x,y,z)=>{let o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o};
 box(23,.20,28,wall,0,7.1,0);for(let x of [-11,11])box(.2,7,28,wall,x,3.5,0);for(let z of [-13.8,13.8])box(22,7,.2,wall,0,3.5,z);
 for(let z=-11;z<=11;z+=3.5){box(22,.22,.23,structure,0,6.7,z);for(let x=-9;x<=9;x+=3){box(.12,.55,.12,rail,x,6.8,z);}}
 for(let s of [-1,1]){for(let r=0;r<6;r++){let x=s*(3.1+r*.77);box(.055,.035,11.8,rail,x,r*.35+.8,0);for(let z of [-5.8,5.8])box(.04,.55,.04,rail,x,r*.35+.55,z);}
 for(let z of [-6,6])box(5,.008,.025,line,0,.005,z);box(.025,.008,12,line,s*2.5,.005,0);}
 const sign=document.createElement('canvas');sign.width=1024;sign.height=128;let ctx=sign.getContext('2d');ctx.fillStyle='#09121d';ctx.fillRect(0,0,1024,128);ctx.fillStyle='#c9f96b';ctx.font='bold 44px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('R A L L Y   /   CENTRE COURT',512,64);let signTex=new T.CanvasTexture(sign);signTex.colorSpace=T.SRGBColorSpace;let panel=new T.MeshBasicMaterial({map:signTex});for(let s of [-1,1]){let o=new T.Mesh(new T.PlaneGeometry(6,.75),panel);o.position.set(s*2.39,.39,0);o.rotation.y=-s*Math.PI/2;scene.add(o)}
}

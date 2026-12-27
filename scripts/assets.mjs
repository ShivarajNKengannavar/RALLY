import {mkdir,writeFile,readFile} from 'node:fs/promises';import {chromium} from 'playwright';
const dir='docs/assets';await mkdir(dir,{recursive:true});const report={};
async function download(name,url,check){let r=await fetch(url,{headers:{'User-Agent':'RALLY/0.2 (public open-source sports simulator; GitHub Actions)'},signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error('HTTP '+r.status+' '+url);let b=Buffer.from(await r.arrayBuffer());if(!check(b))throw Error('Unexpected data for '+name);await writeFile(dir+'/'+name,b);return b.length;}
async function task(name,fn){try{report[name]={ok:true,bytes:await fn()}}catch(e){report[name]={ok:false,error:String(e)}}}
await Promise.all([
 task('gym.hdr',()=>download('gym.hdr','https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/gym_01_1k.hdr',b=>b.subarray(0,10).toString().includes('RADIANCE'))),
 task('plywood.jpg',()=>download('plywood.jpg','https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/plywood/plywood_diff_1k.jpg',b=>b[0]===255&&b[1]===216)),
 task('crowd-source.jpg',()=>download('crowd-source.jpg',"https://upload.wikimedia.org/wikipedia/commons/5/51/2019_NCAA_Men%27s_Basketball_Finals_Game_3_crowd.jpg",b=>b[0]===255&&b[1]===216)),
 task('athlete-0.glb',()=>download('athlete-0.glb','https://models.codelove.in/models/sports-male-01.glb',b=>b.subarray(0,4).toString()==='glTF')),
 task('athlete-1.glb',()=>download('athlete-1.glb','https://models.codelove.in/models/sports-male-03.glb',b=>b.subarray(0,4).toString()==='glTF'))
]);
await task('paddle.glb',async()=>{const b=await chromium.launch({headless:true});try{const page=await b.newPage({acceptDownloads:true});await page.goto('https://mint.gg/free-3d-models/table-tennis-paddle',{waitUntil:'domcontentloaded',timeout:45000});const dl=page.waitForEvent('download',{timeout:30000});await page.getByRole('link',{name:/Download GLB/}).first().click();const file=await dl;await file.saveAs(dir+'/paddle.glb');let data=await readFile(dir+'/paddle.glb');if(data.subarray(0,4).toString()!=='glTF')throw Error('Download was not a GLB');return data.length;}finally{await b.close()}});
await writeFile(dir+'/asset-report.json',JSON.stringify(report,null,2));console.log('Asset packaging:',JSON.stringify(report));

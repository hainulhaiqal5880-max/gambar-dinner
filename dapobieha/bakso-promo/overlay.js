// Renders overlay.html to transparent PNG frames. Usage: node overlay.js <outdir> [t1,t2,...]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const [,,out,only]=process.argv,FPS=30,N=900,W=4;
(async()=>{const b=await chromium.launch();
 const frames=only&&only!=='cover'?only.split(',').map(t=>Math.round(t*FPS)):[...Array(N).keys()];
 await Promise.all([...Array(W).keys()].map(async k=>{
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  await p.goto('file://'+path.join(__dirname,'overlay.html')+(process.env.KATA?'?kata='+encodeURIComponent(process.env.KATA):''));
  await p.evaluate(()=>Promise.all(['400 90px Anton','700 40px Mont','800 40px Mont'].map(f=>document.fonts.load(f)).concat([...document.images].map(i=>i.decode()))));
  if(only==='cover'){if(k==0){await p.evaluate(()=>cover());await p.screenshot({path:path.join(out,'cover.png'),omitBackground:true})}return}
  // contiguous chunks; a frame identical to the previous one is hard-linked instead of re-rendered
  const c=Math.ceil(frames.length/W);let last,lastFile;
  for(const f of frames.slice(k*c,(k+1)*c)){
   const state=await p.evaluate(t=>{seek(t);return [...document.querySelectorAll('[style]')].map(e=>e.style.cssText).join('|')},f/FPS);
   const file=path.join(out,String(f).padStart(4,'0')+'.png');
   if(state===last)fs.linkSync(lastFile,file);
   else{await p.screenshot({path:file,omitBackground:true});last=state;lastFile=file}}}));
 await b.close()})().catch(e=>{console.error(e);process.exit(1)});

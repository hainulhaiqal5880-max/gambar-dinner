// node render.js out.mp4            -> full silent video
// node render.js outdir 1.5,8,20    -> stills
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [,,out,only]=process.argv,FPS=30,N=process.env.VERSI==='ros'?1050:900,W=4,MIME={'.js':'text/javascript','.html':'text/html','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(__dirname,path.normalize(decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0,'127.0.0.1');
 await new Promise(r=>srv.on('listening',r));
 const fr=only?only.split(',').map(t=>Math.round(t*FPS)):[...Array(N).keys()],done=new Map;let next=0,bad;
 const ff=only?null:spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',String(FPS),'-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-profile:v','high',out],{stdio:['pipe','inherit','inherit']});
 const bs=[];await Promise.all([...Array(Math.min(W,fr.length)).keys()].map(async k=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});bs.push(b);const p=await b.newPage();
  p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});p.on('console',m=>{if(m.type()=='error')console.error(m.text())});
  await p.goto(`http://127.0.0.1:${srv.address().port}/adegan.html?${process.env.VERSI||''}`);await p.waitForFunction(()=>window.sedia,null,{timeout:60000});
  for(let i=k;i<fr.length;i+=W){const d=Buffer.from((await p.evaluate(t=>lukisFrame(t),fr[i]/FPS)).split(',')[1],'base64');
   if(only)fs.writeFileSync(path.join(out,String(fr[i]).padStart(4,'0')+'.jpg'),d);
   else{done.set(i,d);while(done.has(next)){if(!ff.stdin.write(done.get(next)))await new Promise(r=>ff.stdin.once('drain',r));done.delete(next++)}}}}));
 for(const b of bs)await b.close();srv.close();if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r))}
})().catch(e=>{console.error(e);process.exit(1)});

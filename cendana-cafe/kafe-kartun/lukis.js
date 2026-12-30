// 2D ink drawings: characters, room textures, props.
export const INK='#1c0d16', SKIN='#e8b48a', SKIN2='#cf9468';
export const cv=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let seed=7; export const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
export function brush(c,w,h,cols,n,len=90){for(let i=0;i<n;i++){c.strokeStyle=cols[i%cols.length];c.globalAlpha=.05+rnd()*.10;c.lineWidth=6+rnd()*26;c.lineCap='round';const x=rnd()*w,y=rnd()*h,a=rnd()*.7-.35;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);c.stroke()}c.globalAlpha=1}
const P=(c,f,{fill,lw=16,st=INK}={})=>{c.beginPath();f(c);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.lineJoin=c.lineCap='round';c.stroke()}};
const el=(x,y,a,b,r=0)=>c=>c.ellipse(x,y,a,b,r,0,7);
const line=(...p)=>c=>{c.moveTo(p[0],p[1]);if(p.length==4)c.lineTo(p[2],p[3]);else c.quadraticCurveTo(p[2],p[3],p[4],p[5])};
export {P,el,line};
// face centre (0,0)
function face(c,s){
 const lx=-72,rx=72,g=s.look||[0,0];
 for(const [x,k] of [[lx,-1],[rx,1]]){
  if(s.eyes=='tutup')P(c,line(x-34,6,x,-30,x+34,6),{lw:13});
  else if(s.eyes=='kunyah')P(c,line(x-30,-8,x,14,x+30,-8),{lw:13});
  else if(s.eyes=='separuh'){P(c,c=>{c.arc(x+g[0],0,20,0,Math.PI)},{fill:INK,lw:4});P(c,line(x-38,-2,x+38,-2),{lw:13})}
  else if(s.eyes=='besar'){P(c,el(x,-4,40,46),{fill:'#fff',lw:11});P(c,el(x+g[0],-4+g[1],17,21),{fill:INK,lw:0});P(c,el(x+g[0]-6,-12+g[1],6,7),{fill:'#fff',lw:0})}
  else P(c,el(x+g[0],g[1],17,s.kelip?3:25),{fill:INK,lw:s.kelip?8:0});
  const b=s.brow||0;P(c,line(x-34,-74-(k<0?b:-b)*0-(s.up||0)+k*b,x+34,-74-(s.up||0)-k*b),{lw:13});
 }
 const m=s.mouth;
 if(m=='senyum')P(c,line(-34,72,0,104,34,72),{lw:12});
 else if(m=='sengih')P(c,line(-26,88,14,98,44,66),{lw:12});
 else if(m=='rata')P(c,line(-26,84,26,84),{lw:13});
 else if(m=='o')P(c,el(0,92,24,30),{fill:'#7a1f24',lw:11});
 else if(m=='gelak'){P(c,c=>{c.moveTo(-56,66);c.quadraticCurveTo(0,72,56,66);c.quadraticCurveTo(44,132,0,132);c.quadraticCurveTo(-44,132,-56,66)},{fill:'#7a1f24',lw:11});P(c,el(4,116,24,11),{fill:'#e8736b',lw:0})}
 else if(m=='kunyah'){const j=s.j||0;P(c,line(-30,86+j,0,94-j,30,86+j),{lw:12});P(c,el(66,62,26,24+j),{fill:'#dd9b74',lw:0})}
 if(s.sos){for(const [x,y,r] of [[-62,88,11],[52,104,9],[-40,112,7]])P(c,el(x,y,r,r*.8),{fill:'#d9420f',lw:0})}
 if(s.peluh)P(c,c=>{c.moveTo(150,-96);c.quadraticCurveTo(178,-50,150,-44);c.quadraticCurveTo(122,-50,150,-96)},{fill:'#8fd3ea',lw:8});
}
function shadeOn(c,x,y,r){const g=c.createRadialGradient(x-r*.35,y-r*.3,r*.3,x,y,r*1.15);g.addColorStop(0,'#fff2');g.addColorStop(.6,'#0000');g.addColorStop(1,'#5a1c3066');return g}
const GAYA={man:{t:'din',baju:'#e2683c',gelap:'#a8431f',seluar:'#33415f',topi:'#27324a',misai:1},mek:{t:'din',baju:'#8a949c',gelap:'#5d666e',seluar:'#8a949c',topi:'#39424c'},ros:{t:'long',baju:'#8c1d3f',tudung:'#eab64a',lipat:'#b57f22'}};
const hand=(c,x,y,col=SKIN)=>P(c,el(x,y,27,25),{fill:col,lw:13});
// canvas 800x1200, feet at (400,1170), 400 px = 1 unit
export function orang(c,nama,s){
 const G=GAYA[nama],who=G.t;
 c.clearRect(0,0,800,1200);c.save();
 const b=s.bob||0, hy=390+b*1.6, arm=(x0,y0,x1,y1,x2,y2,col)=>{P(c,line(x0,y0+b,x1,y1+b,x2,y2+b),{lw:44});P(c,line(x0,y0+b,x1,y1+b,x2,y2+b),{lw:20,st:col});hand(c,x2,y2+b)};
 if(who=='din'){
  for(const x of [350,450]){P(c,line(x,940,x-4,1130),{lw:46});P(c,line(x,940,x-4,1130),{lw:22,st:G.seluar});P(c,el(x-10,1146,46,22),{fill:'#f4ece0',lw:13})}
  P(c,c=>{c.moveTo(320,560+b);c.bezierCurveTo(200,740+b,220,985,400,985);c.bezierCurveTo(580,985,600,740+b,480,560+b);c.closePath()},{fill:G.baju,lw:18});
  P(c,line(400,640+b,400,800+b),{lw:9});for(const y of [690,740,790])P(c,el(400,y+b,7,7),{fill:'#f4e2b0',lw:4});
  P(c,line(300,930,400,958,500,930),{lw:8,st:G.gelap});
  P(c,el(400,hy,212,198),{fill:SKIN,lw:20});P(c,el(400,hy,200,186),{fill:shadeOn(c,400,hy,212),lw:0});
  P(c,c=>{c.moveTo(188,hy-60);c.bezierCurveTo(196,hy-280,604,hy-280,612,hy-60);c.quadraticCurveTo(400,hy-128,188,hy-60)},{fill:G.topi,lw:18});
  P(c,c=>{c.moveTo(250,hy-86);c.quadraticCurveTo(400,hy-150,550,hy-86);c.quadraticCurveTo(620,hy-40,560,hy-44);c.quadraticCurveTo(400,hy-92,240,hy-44);c.quadraticCurveTo(180,hy-40,250,hy-86)},{fill:G.topi,lw:16});
  for(const k of [-1,1])P(c,line(400+k*204,hy-20,400+k*206,hy+30),{lw:18});
 }
 if(who=='long'){
  for(const x of [352,448]){P(c,line(x,1000,x,1130),{lw:46});P(c,line(x,1000,x,1130),{lw:22,st:'#f4ece0'});P(c,el(x,1146,44,21),{fill:'#c93a12',lw:13})}
  P(c,c=>{c.moveTo(310,640+b);c.quadraticCurveTo(230,860,226,1046);c.lineTo(574,1046);c.quadraticCurveTo(570,860,490,640+b);c.closePath()},{fill:G.baju,lw:18});
  for(let i=0;i<14;i++)P(c,el(262+(i%5)*68+(i%2)*14,840+Math.floor(i/5)*70,9,9),{fill:'#fff3d6',lw:0});
  P(c,c=>{c.moveTo(196,hy);c.bezierCurveTo(180,hy-290,620,hy-290,604,hy);c.bezierCurveTo(616,hy+150,610,hy+270,560,hy+392);c.quadraticCurveTo(400,hy+470,240,hy+392);c.bezierCurveTo(190,hy+270,184,hy+150,196,hy)},{fill:G.tudung,lw:20});
  P(c,line(300,hy+240,390,hy+330,520,hy+250),{lw:8,st:G.lipat});P(c,line(270,hy+310,380,hy+390,530,hy+330),{lw:8,st:G.lipat});
  P(c,el(400,hy+14,172,172),{fill:SKIN,lw:16});P(c,el(400,hy+14,164,164),{fill:shadeOn(c,400,hy,180),lw:0});
 }
 if(who=='nenek'){
  P(c,c=>{c.moveTo(300,650+b);c.quadraticCurveTo(210,900,214,1130);c.lineTo(586,1130);c.quadraticCurveTo(590,900,500,650+b);c.closePath()},{fill:'#7a4f9a',lw:18});
  for(let i=0;i<15;i++){const x=258+(i%5)*70+(Math.floor(i/5)%2)*18,y=880+Math.floor(i/5)*84;for(let k=0;k<5;k++)P(c,el(x+Math.cos(k*1.257)*14,y+Math.sin(k*1.257)*14,8,8),{fill:'#e9c15a',lw:0});P(c,el(x,y,6,6),{fill:'#c93a12',lw:0})}
  for(const x of [350,450])P(c,el(x,1150,44,20),{fill:'#5a3828',lw:13});
  P(c,c=>{c.moveTo(200,hy);c.bezierCurveTo(184,hy-280,616,hy-280,600,hy);c.bezierCurveTo(606,hy+170,630,hy+260,590,hy+350);c.quadraticCurveTo(400,hy+440,210,hy+350);c.bezierCurveTo(170,hy+260,194,hy+170,200,hy)},{fill:'#f3ead8',lw:20});
  P(c,line(280,hy+230,390,hy+310,530,hy+230),{lw:8,st:'#bfae95'});
  P(c,el(400,hy+14,170,168),{fill:SKIN2,lw:16});P(c,el(400,hy+14,162,160),{fill:shadeOn(c,400,hy,180),lw:0});
  for(const k of [-1,1]){P(c,line(400+k*122,hy+46,400+k*140,hy+54),{lw:6,st:'#9a6240'});P(c,line(400+k*118,hy+62,400+k*134,hy+74),{lw:6,st:'#9a6240'})}
 }
 c.save();c.translate(400+(s.turn||0),hy+(who=='din'?22:24));if(who!='din')c.scale(.86,.86);
 
 face(c,s);if(G.misai)P(c,c=>{c.moveTo(0,46);c.bezierCurveTo(30,28,66,40,80,66);c.bezierCurveTo(50,74,20,72,0,60);c.bezierCurveTo(-20,72,-50,74,-80,66);c.bezierCurveTo(-66,40,-30,28,0,46)},{fill:'#2b1a22',lw:6});if(nama=='ros')for(const k of [-1,1])for(const d of [0,1])P(c,line(k*(96+d*6),-16+d*14,k*(116+d*6),-28+d*14),{lw:8});c.restore();
 const col=G.baju, sh=who=='din'?690:760, A=s.arms||'turun';
 const L=who=='din'?296:290,R=800-L;
 if(A=='turun'){arm(L,sh,200,840,226,960,col);arm(R,sh,600,840,574,960,col)}
 if(A=='perut'){arm(L,sh,170,800,345,800,col);arm(R,sh,630,800,462,815,col)}
 if(A=='pipi'){arm(L,sh,150,760,206,hy+110-b,col);arm(R,sh,650,760,594,hy+110-b,col)}
 if(A=='peluk'){arm(L,sh,150,840,248,800,col);arm(R,sh,650,840,552,800,col)}
 if(A=='garfu'){arm(L,sh,200,840,226,960,col);arm(R,sh,690,820,640,650,col)}
 if(A=='telefon'){arm(L,sh,180,850,350,900,col);arm(R,sh,680,860,668,700,col)}
 if(A=='bahu'){arm(L,sh,130,800,150,640,col);arm(R,sh,670,800,650,640,col)}
 if(A=='lambai'){arm(L,sh,200,840,226,960,col);arm(R,sh,680,740,676+(s.w||0),520,col)}
 if(A=='atas'){arm(L,sh,150,700,140,540,col);arm(R,sh,650,700,660,540,col)}
 c.restore();
}
export function cawan(c,x,y,w){ // one empty kraft cup, seen from the side
 const h=w*.42;P(c,c=>{c.moveTo(x-w/2,y-h);c.lineTo(x-w*.4,y);c.quadraticCurveTo(x,y+14,x+w*.4,y);c.lineTo(x+w/2,y-h);c.closePath()},{fill:'#d8a36c',lw:14});
 P(c,el(x,y-h,w/2,w*.09),{fill:'#b77f4c',lw:14});P(c,line(x-w*.3,y-h*.6,x-w*.26,y-h*.25),{lw:9,st:'#eec394'})}
export function pokok(c,x,y,s,g='#2f8a45'){P(c,c=>{c.moveTo(x-s*.32,y-s*.5);c.lineTo(x-s*.24,y);c.lineTo(x+s*.24,y);c.lineTo(x+s*.32,y-s*.5);c.closePath()},{fill:'#c4602c',lw:12});
 for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.27,l=s*(1.25-.12*Math.abs(i-4)),ex=x+Math.cos(a)*l,ey=y-s*.5+Math.sin(a)*l;P(c,line(x,y-s*.5,ex,ey),{lw:9,st:'#1d5a30'});P(c,el(ex,ey,s*.2,s*.105,a),{fill:i%2?g:'#3fa257',lw:10})}}
export function botol(c,x,y,h,col,cap){const w=h*.32;P(c,c=>{c.roundRect(x-w/2,y-h*.7,w,h*.7,w*.2)},{fill:col,lw:12});P(c,c=>{c.rect(x-w*.18,y-h*.92,w*.36,h*.24)},{fill:col,lw:11});P(c,c=>{c.rect(x-w*.24,y-h,w*.48,h*.12)},{fill:cap,lw:11});P(c,c=>{c.rect(x-w*.38,y-h*.45,w*.76,h*.22)},{fill:'#faf2e7',lw:7})}

export function kereta(c,x,y,w,col){const h=w*.42,g=(a,b)=>[x+a*w,y+b*h]; // generic small hatchback, side view
 P(c,c=>{c.moveTo(...g(-.49,-.22));c.quadraticCurveTo(...g(-.5,-.55),...g(-.34,-.6));c.quadraticCurveTo(...g(-.2,-1),...g(.02,-1));c.quadraticCurveTo(...g(.26,-1),...g(.36,-.62));c.quadraticCurveTo(...g(.5,-.56),...g(.49,-.2));c.closePath()},{fill:col,lw:w*.018});
 P(c,c=>{c.moveTo(...g(-.25,-.6));c.quadraticCurveTo(...g(-.16,-.88),...g(-.01,-.88));c.lineTo(...g(-.01,-.6));c.closePath()},{fill:'#bfe3ea',lw:w*.013});P(c,c=>{c.moveTo(...g(.04,-.6));c.lineTo(...g(.04,-.88));c.quadraticCurveTo(...g(.2,-.88),...g(.27,-.6));c.closePath()},{fill:'#bfe3ea',lw:w*.013});
 P(c,line(...g(.015,-.6),...g(.015,-.2)),{lw:w*.009});P(c,line(...g(.07,-.48),...g(.13,-.48)),{lw:w*.014});P(c,el(...g(-.44,-.45),w*.03,w*.022),{fill:'#fff3c0',lw:w*.01});P(c,el(...g(.46,-.42),w*.018,w*.026),{fill:'#c93a12',lw:w*.01});
 for(const k of [-.29,.3]){P(c,el(...g(k,-.16),w*.085,w*.085),{fill:'#2b2430',lw:w*.016});P(c,el(...g(k,-.16),w*.042,w*.042),{fill:'#cfd6de',lw:w*.01})}}
export const nasiLemak=c=>{P(c,c=>{c.moveTo(20,290);c.lineTo(170,196);c.lineTo(540,190);c.lineTo(684,280);c.lineTo(560,398);c.lineTo(130,402);c.closePath()},{fill:'#c9ab7d',lw:15});P(c,c=>{c.moveTo(96,292);c.lineTo(200,220);c.lineTo(512,216);c.lineTo(610,284);c.lineTo(520,366);c.lineTo(168,370);c.closePath()},{fill:'#5f9a4a',lw:10});
 P(c,c=>{c.moveTo(196,310);c.bezierCurveTo(196,120,470,110,480,304);c.quadraticCurveTo(340,350,196,310)},{fill:'#fffdf4',lw:14});for(let i=0;i<16;i++)P(c,line(236+i*13,250+(i*29)%50,244+i*13,244+(i*29)%50),{lw:5,st:'#d8d2be'});
 P(c,c=>{c.moveTo(270,176);c.bezierCurveTo(290,120,400,118,424,178);c.bezierCurveTo(440,226,384,214,372,240);c.bezierCurveTo(340,214,318,250,300,212);c.bezierCurveTo(276,216,262,200,270,176)},{fill:'#c2321c',lw:11});P(c,line(312,160,350,152),{lw:8,st:'#ef8a5c'});
 P(c,el(500,290,62,46),{fill:'#fff',lw:12});P(c,el(504,292,29,25),{fill:'#f2b632',lw:7});for(let i=0;i<3;i++){P(c,el(150+i*24,308+i*14,34,22),{fill:'#cfe6a4',lw:9,st:'#3f7a34'})}
 for(const [x,y] of [[404,322],[428,338],[380,340]])P(c,el(x,y,13,9),{fill:'#b8702e',lw:6})}; // 700 x 420

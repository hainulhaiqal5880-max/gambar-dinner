"""Adds comic pauses to the voice, mixes it over the ducked music, and writes caption times (kapsyen.js)."""
import subprocess,json,wave,numpy as np
PAUSE=[(2.04,.3),(4.38,.4),(6.94,.3),(8.14,.8),(10.12,.5),(12.74,.8),(14.3,.5),(15.95,.5)]  # (cut in the original, added silence)
W="""Weh,|.08|.48;korang|.64|.88;peminat|.92|1.2;bakso?|1.32|1.92;Abang Din|2.16|2.56;kata,|2.64|3.2;dia tengah|3.36|3.68;diet.|3.88|4.28
Lepas tu,|4.48|5.16;dia nampak|5.28|5.68;bakso|5.8|6;Dapobieha.|6.04|6.84;Tiga|7.04|7.36;mangkuk.|7.44|8.04;Kak Long|8.24|8.64;cuma nak|8.68|8.96
rasa|9.04|9.2;sebiji.|9.28|10;Sebiji...|10.24|11.32;jadi|11.52|11.68;semangkuk.|11.76|12.6;Nenek|12.88|13.2;diam je.|13.28|14.2;Sebab|14.4|14.64
Nenek|14.68|14.92;dah order|14.96|15.28;dulu.|15.32|15.84;Sekali|16.07|16.32;tengok,|16.4|16.88;terus|16.96|17.36;nak order!|17.4|17.96"""
sh=lambda t:t+sum(p for c,p in PAUSE if c<=t)
caps=[[w,round(sh(float(a)),3),round(sh(float(b)),3)] for w,a,b in (x.split("|") for x in W.replace("\n",";").split(";"))]
for i,c in enumerate(caps): c[2]=min(c[2]+.35,caps[i+1][1] if i+1<len(caps) else 22.12)
open("kapsyen.js","w").write("export default "+json.dumps(caps,ensure_ascii=False)+";\n")
# quiet synthetic whoosh on each camera sweep, pop on each thing that appears
sr=48000; fx=np.zeros(sr*30); rg=np.random.default_rng(3)
for t,d in [(1.95,.6),(9.6,.65),(15.5,.6),(19.65,.8)]:
    n=int(d*sr); x=rg.standard_normal(n); x=np.convolve(x,np.hanning(60)/30,'same'); x-=np.convolve(x,np.ones(400)/400,'same'); i=int(t*sr); fx[i:i+n]+=x*np.hanning(n)**1.5*.16
for t in [8.02,8.22,8.42,14.0,18.0,20.2,20.7,22.15,23.2,25.1,26.75]:
    n=int(.09*sr); u=np.arange(n)/sr; i=int(t*sr); fx[i:i+n]+=np.sin(2*np.pi*(420*u+2600*u*u))*np.exp(-u*45)*np.minimum(1,u*600)*.16
with wave.open("audio/kesan.wav","wb") as w: w.setparams((1,2,sr,0,"NONE","")); w.writeframes((np.clip(fx,-1,1)*32767).astype("<i2").tobytes())
cuts=[0]+[c for c,_ in PAUSE]+[23.68]; f=[]
for i in range(len(cuts)-1):
    d=cuts[i+1]-cuts[i]; pad=PAUSE[i][1] if i<len(PAUSE) else 3
    f.append(f"[0]atrim={cuts[i]}:{cuts[i+1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={d-.01}:d=0.01,apad=pad_dur={pad}[s{i}]")
n=len(cuts)-1
f.append("".join(f"[s{i}]" for i in range(n))+f"concat=n={n}:v=0:a=1,aresample=48000,loudnorm=I=-15:TP=-2,asplit[v][k]")
f.append("[1]aresample=48000,volume=0.42[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[d];[v][d][2]amix=inputs=3:normalize=0:duration=longest,apad,atrim=0:30,loudnorm=I=-14:TP=-1.5,aresample=48000,afade=t=out:st=29.6:d=0.4")
subprocess.run(["ffmpeg","-v","error","-y","-i","audio/suara-asal.mp3","-i","audio/music.mp3","-i","audio/kesan.wav","-filter_complex",";".join(f),"-t","30","audio/campuran.wav"],check=True)

"""Adds comic pauses to the voice, mixes it over the ducked music, and writes caption times (kapsyen.js)."""
import subprocess,json,wave,numpy as np
PAUSE=[(2.2,.3),(4.65,.4),(7.05,.4),(7.95,.35),(8.74,.45),(9.75,.5),(10.8,.5),(12.8,.7),(15.7,.6)]  # (cut in the original, added silence)
W="""Weh,|.08|.48;tengah|.64|.88;tunggu|.92|1.12;kereta|1.16|1.36;servis?|1.44|2.16;Abang Man|2.4|2.72;kata,|2.76|3.32;tunggu|3.52|3.68;kejap je.|3.8|4.6
Lepas tu,|4.8|5.48;dia jumpa|5.6|5.96;Cendana|6|6.32;Cafe.|6.36|6.96;Nasi lemak.|7.2|7.9;Waffle.|8.08|8.7;Air balang.|8.88|9.68;Kereta|9.92|10.16;dah siap.|10.2|10.75
Abang Man...|11.04|11.92;belum.|12.08|12.7;Kak Ros|13.04|13.36;lagi pelik.|13.44|14.36;Dia tak ada|14.4|14.72;kereta pun.|14.8|15.68;Cendana|15.954|16.16;Cafe,|16.24|16.827
di Perodua|16.853|17.28;Kemaman.|17.36|18.133;Datang|18.187|18.32;servis,|18.4|18.92;singgah|18.96|19.2;makan.|19.28|19.86;Tak servis|19.88|20.4;pun,|20.6|20.853"""
sh=lambda t:t+sum(p for c,p in PAUSE if c<=t)
caps=[[w,round(sh(float(a)),3),round(sh(float(b)),3)] for w,a,b in (x.split("|") for x in W.replace("\n",";").split(";"))]
for i,c in enumerate(caps): c[2]=min(c[2]+.35,caps[i+1][1] if i+1<len(caps) else 25.08)
open("kapsyen.js","w").write("export default "+json.dumps(caps,ensure_ascii=False)+";\n")
# quiet synthetic whoosh on each camera sweep, pop on each thing that appears
sr=48000; fx=np.zeros(sr*30); rg=np.random.default_rng(3)
for t,d in [(5.45,.7),(7.75,.55),(9.1,.45),(10.3,.45),(11.85,.6),(13.5,.55),(16.2,.6),(19.6,.75)]:
    n=int(d*sr); x=rg.standard_normal(n); x=np.convolve(x,np.hanning(60)/30,'same'); x-=np.convolve(x,np.ones(400)/400,'same'); i=int(t*sr); fx[i:i+n]+=x*np.hanning(n)**1.5*.16
for t in [6.7,8.25,9.5,10.75,12.9,15.0,18.0,20.2,21.05,21.9,22.05,22.2,22.35,25.1]:
    n=int(.09*sr); u=np.arange(n)/sr; i=int(t*sr); fx[i:i+n]+=np.sin(2*np.pi*(420*u+2600*u*u))*np.exp(-u*45)*np.minimum(1,u*600)*.16
with wave.open("audio/kesan.wav","wb") as w: w.setparams((1,2,sr,0,"NONE","")); w.writeframes((np.clip(fx,-1,1)*32767).astype("<i2").tobytes())
cuts=[0]+[c for c,_ in PAUSE]+[21.52]; f=[]
for i in range(len(cuts)-1):
    d=cuts[i+1]-cuts[i]; pad=PAUSE[i][1] if i<len(PAUSE) else 3
    f.append(f"[0]atrim={cuts[i]}:{cuts[i+1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={d-.01}:d=0.01,apad=pad_dur={pad}[s{i}]")
n=len(cuts)-1
f.append("".join(f"[s{i}]" for i in range(n))+f"concat=n={n}:v=0:a=1,aresample=48000,loudnorm=I=-15:TP=-2,asplit[v][k]")
f.append("[1]aresample=48000,volume=0.42[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[d];[v][d][2]amix=inputs=3:normalize=0:duration=longest,apad,atrim=0:30,loudnorm=I=-14:TP=-1.5,aresample=48000,afade=t=out:st=29.6:d=0.4")
subprocess.run(["ffmpeg","-v","error","-y","-i","audio/suara-asal.mp3","-i","audio/music.mp3","-i","audio/kesan.wav","-filter_complex",";".join(f),"-t","30","audio/campuran.wav"],check=True)

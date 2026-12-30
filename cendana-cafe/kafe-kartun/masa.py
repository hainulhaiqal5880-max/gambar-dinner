"""Adds comic pauses to the voice, mixes it over the ducked music, and writes caption times (kapsyen.js)."""
import subprocess,json,wave,sys,numpy as np
FREE=sys.argv[1:] in (['free'],['suasana'],['ros'])  # versi tawaran nasi lemak free
ROS=sys.argv[1:]==['ros']; T=35 if ROS else 30; D=5.77 if ROS else 0  # babak Kak Ros lebih panjang, papan akhir lewat D saat
PAUSE=[(2.2,.3),(4.65,.4),(7.05,.4),(7.95,.35),(8.74,.45),(9.75,.5),(10.8,.5),(12.8,.7),(15.7,.6),(19.28,.15),(20.8,.3)]  # (cut in the original, added silence)
W="""Weh,|.08|.48;tengah|.64|.88;tunggu|.92|1.12;kereta|1.16|1.36;servis?|1.44|2.16;Abang Man|2.4|2.72;kata,|2.76|3.32;tunggu|3.52|3.68;kejap je.|3.8|4.6
Lepas tu,|4.8|5.48;dia jumpa|5.6|5.96;Cendana|6|6.32;Cafe.|6.36|6.96;Nasi lemak.|7.2|7.9;Waffle.|8.08|8.7;Air balang.|8.88|9.68;Kereta|9.92|10.16;dah siap.|10.2|10.75
Abang Man...|11.04|11.92;belum.|12.08|12.7;Kak Ros|13.04|13.36;lagi pelik.|13.44|14.36;Dia tak ada|14.4|14.72;kereta pun.|14.8|15.68
Sambil|15.78|16.10;tunggu|16.18|16.34;kereta|16.42|16.66;servis,|16.78|17.26;makan|17.38|17.70;dulu|17.78|18.02;dekat|18.10|18.26;Cendana|18.30|18.58;Cafe.|18.62|19.18;Di Perodua|19.38|19.78;Kemaman je.|19.82|20.74;Jom|20.90|21.06;singgah!|21.14|21.60"""
if FREE:
    PAUSE=PAUSE[:9]+[(19.23,.35)]
    W=W[:W.index("\nSambil")]+"\nDatang|15.86|16.10;servis|16.18|16.42;di Perodua|16.50|16.90;Kemaman,|16.94|17.50;dapat|17.62|17.94;nasi lemak|17.98|18.50;free!|18.70|19.10;Sambil|19.30|19.54;tunggu|19.62|19.78;kereta,|19.86|20.38;makan|20.50|20.90;dulu|20.98|21.14;dekat|21.22|21.38;Cendana|21.42|21.70;Cafe.|21.74|22.40"
if ROS:
    i,j=W.index(";Kak Ros|"),W.index("\nDatang|")
    L=lambda o,x:";".join(f"{w}|{o+a:.2f}|{o+b:.2f}" for w,a,b in x)
    tail=[x.split("|") for x in W[j+1:].split(";")]
    W=W[:i]+";"+L(12.8,[("Kak Ros",.08,.56),("lagi pelik.",.64,1.5),("Tak servis",1.76,2.16),("kereta pun,",2.24,3.05),("tapi datang",3.28,3.92),("makan",4,4.24),("kafe kita.",4.32,4.95)])+";"+L(17.84,[("*Nasi lemak",.16,.96),("*dia...",1.04,1.9),("*sedap!",2.08,3.3)])+";"+L(5.82,[(w,float(a),float(b)) for w,a,b in tail])
    PAUSE=PAUSE[:8]+[(17.84,.25),(21.52,.3),(25.05,.35)]
sh=lambda t:t+sum(p for c,p in PAUSE if c<=t)
caps=[[w,round(sh(float(a)),3),round(sh(float(b)),3)] for w,a,b in (x.split("|") for x in W.replace("\n",";").split(";"))]
for i,c in enumerate(caps): c[2]=min(c[2]+.35,caps[i+1][1] if i+1<len(caps) else (27.3+D if FREE else 26.9))
open("kapsyen.js","w").write("export default "+json.dumps(caps,ensure_ascii=False)+";\n")
# quiet synthetic whoosh on each camera sweep, pop on each thing that appears
sr=48000; fx=np.zeros(sr*T); rg=np.random.default_rng(3)
for t,d in [(5.45,.7),(7.75,.55),(9.1,.45),(10.3,.45),(11.85,.6),(13.5,.55),(16.2,.6),(19.6+D,.75)]:
    n=int(d*sr); x=rg.standard_normal(n); x=np.convolve(x,np.hanning(60)/30,'same'); x-=np.convolve(x,np.ones(400)/400,'same'); i=int(t*sr); fx[i:i+n]+=x*np.hanning(n)**1.5*.16
for t in [6.7,8.25,9.5,10.75,12.9,15.0]+([19.7,23.8] if ROS else [18.0])+[20.2+D]+([x+D for x in (20.4,20.9,22.2,22.35,22.9,25.1)] if FREE else [20.6,21.6,22.6,22.75,22.9,23.05,23.9]):
    n=int(.09*sr); u=np.arange(n)/sr; i=int(t*sr); fx[i:i+n]+=np.sin(2*np.pi*(420*u+2600*u*u))*np.exp(-u*45)*np.minimum(1,u*600)*.16
with wave.open("audio/kesan.wav","wb") as w: w.setparams((1,2,sr,0,"NONE","")); w.writeframes((np.clip(fx,-1,1)*32767).astype("<i2").tobytes())
cuts=[0]+[c for c,_ in PAUSE]+[28.32 if ROS else 22.5 if FREE else 21.6]; f=[]
for i in range(len(cuts)-1):
    d=cuts[i+1]-cuts[i]; pad=PAUSE[i][1] if i<len(PAUSE) else 3
    f.append(f"[0]atrim={cuts[i]}:{cuts[i+1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={d-.01}:d=0.01,apad=pad_dur={pad}[s{i}]")
n=len(cuts)-1
f.append("".join(f"[s{i}]" for i in range(n))+f"concat=n={n}:v=0:a=1,aresample=48000,loudnorm=I=-15:TP=-2,asplit[v][k]")
f.append(f"[1]aresample=48000,volume=0.42[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[d];[v][d][2]amix=inputs=3:normalize=0:duration=longest,apad,atrim=0:{T},loudnorm=I=-14:TP=-1.5,aresample=48000,afade=t=out:st={T-.4}:d=0.4")
subprocess.run(["ffmpeg","-v","error","-y","-i","audio/suara-ros.mp3" if ROS else "audio/suara-free.mp3" if FREE else "audio/suara-asal.mp3","-i","audio/music-35.mp3" if ROS else "audio/music.mp3","-i","audio/kesan.wav","-filter_complex",";".join(f),"-t",str(T),"audio/campuran.wav"],check=True)

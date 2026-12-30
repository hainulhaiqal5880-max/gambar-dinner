"""Camera moves over the real product photos -> 30 s silent base video. Usage: python3 foto.py out.mp4
The food is never redrawn: only crop, zoom, small rotation, light grade and edge blur."""
import sys,subprocess,cv2,numpy as np
from multiprocessing import Pool
cv2.setNumThreads(1)
FPS,W,H=30,1080,1920
A,B="footage/foto-a.jpg","footage/foto-b.jpg"
# start, end, photo, (centre x, centre y, crop width, rotation) from -> to, edge blur. Cuts sit on the 120 BPM beat.
SHOTS=[
(0,2,A,(672,500,540,-2),(672,515,430,2),1),
(2,4,A,(420,640,690,0),(530,640,690,0),0),
(4,6.5,A,(610,545,390,3),(650,535,440,-1),1),
(6.5,9,B,(560,590,500,-2),(560,585,410,2),1),
(9,10.5,A,(540,820,480,2),(545,835,410,-1),1),
(10.5,12,A,(245,880,440,0),(225,900,400,0),1),
(12,13.5,A,(330,385,400,-1),(310,400,420,1),1),
(13.5,16,B,(660,700,390,2),(610,690,450,-2),1),
(16,18,B,(480,640,690,0),(540,640,600,0),0),
(18,19.5,A,(560,385,400,1),(600,405,430,-1),1),
(19.5,21,A,(730,560,400,-2),(710,545,370,1),1),
(21,23,A,(560,610,560,1),(500,640,700,0),0),
(23,30,A,(560,620,560,0),(490,560,860,0),0),
]
IM={}
for p in (A,B):
    i=cv2.imread(p); i=cv2.resize(i,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
    i=cv2.addWeighted(i,1.5,cv2.GaussianBlur(i,(0,0),2.2),-.5,0).astype(np.float32)/255
    i=np.clip((i-.5)*1.05+.5,0,1)                       # light contrast
    g=i.mean(2,keepdims=True); i=g+(i-g)*(1.06 if p==A else 1.14)  # photo B is duller out of camera
    i*=np.array([.975,1.0,1.02],np.float32)
    IM[p]=(np.clip(i,0,1)*255).astype(np.uint8)
yy,xx=np.mgrid[:H,:W].astype(np.float32)
r=np.hypot((xx-W/2)/(W*.62),(yy-H*.57)/(H*.36))
BL=np.clip((r-.85)/.6,0,1)[...,None]; VG=(1-.22*np.clip(r-.8,0,1))[...,None]
def cam(n):
    t=n/FPS; s=next(s for s in SHOTS if s[0]<=t<s[1])
    a,z,p,c0,c1,blur=s; u=(t-a)/(z-a); u=u*u*(3-2*u)*.5+u*.5
    cx,cy,w,rot=[q+(v-q)*u for q,v in zip(c0,c1)]
    end=a==23; h=700 if end else H
    if a>0 and not end: w*=1-.09*(1-min(1,(t-a)/.3))**3   # small punch on each cut
    k=w*2/W; th=np.deg2rad(rot); c,d=k*np.cos(th),k*np.sin(th)
    M=np.array([[c,-d,cx*2-c*W/2+d*h/2],[d,c,cy*2-d*W/2-c*h/2]])
    return t,p,M,h,end,blur
def check(n):
    t,p,M,h,_,_=cam(n); co=M@np.array([[0,W,0,W],[0,0,h,h],[1,1,1,1]]); ih,iw=IM[p].shape[:2]
    return max(0,-co.min(),co[0].max()-iw,co[1].max()-ih)/2,t
def frame(n):
    t,p,M,h,end,blur=cam(n)
    f=cv2.warpAffine(IM[p],M,(W,h),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REFLECT)
    if end:
        o=np.full((H,W,3),(231,242,250),np.uint8); o[:h]=f; return o.tobytes()
    if blur:
        b=cv2.resize(cv2.GaussianBlur(cv2.resize(f,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),2.2),(W,H))
        f=f*(1-BL)+b*BL
    return np.clip(f*VG,0,255).astype(np.uint8).tobytes()
if __name__=="__main__":
    bad=[f"{t:.2f}s: {o:.0f}px" for o,t in map(check,range(900)) if o>1]
    if bad: sys.exit("crop leaves the photo at "+", ".join(bad))
    e=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
      "-c:v","libx264","-crf","12","-preset","ultrafast","-pix_fmt","yuv420p",sys.argv[1]],stdin=subprocess.PIPE)
    with Pool(4) as pool:
        for f in pool.imap(frame,range(900),chunksize=4): e.stdin.write(f)
    e.stdin.close(); sys.exit(e.wait())

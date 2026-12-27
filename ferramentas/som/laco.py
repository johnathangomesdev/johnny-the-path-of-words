# acha o melhor laço de cada música, emenda com fusão e grava som/mus_<nome>.mp3 com margens de .5 s dos dois lados
import sys,subprocess,numpy as np,json
SR=44100; n=sys.argv[1]; alvo=float(sys.argv[2]); BPM=float(sys.argv[3]); MIN=float(sys.argv[4]); fim=0; FUS=float(sys.argv[5]); MAX=float(sys.argv[6])
def le(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float)
x=le(f'mus/{n}.mp3'); m=x.mean(1); H=1024; N=4096; w=np.hanning(N); q=np.fft.rfftfreq(N,1/SR)
K=(len(m)-N)//H; S=np.stack([abs(np.fft.rfft(m[i*H:i*H+N]*w)) for i in range(K)])
b=np.geomspace(60,6000,61); B=np.log(1e-3+np.stack([S[:,(q>=a)&(q<max(c,a+12))].sum(1) for a,c in zip(b,b[1:])],1)); 
env=np.log(1e-4+np.sqrt((S**2).sum(1))); B-=B.mean(0); B/=B.std(0)+1e-9
fl=np.maximum(0,np.diff(B,axis=0,prepend=B[:1])); F=np.hstack([B,fl]); F/=np.linalg.norm(F,axis=1,keepdims=True)
T=lambda s:int(s*SR/H); W=T(4); best=[]
for L in range(T(MIN),min(T(MAX),K-W-T(.5))):
    bt=L*H/SR*BPM/60/4
    if abs(bt-round(bt))*240/BPM>.05: continue
    d=(F[:-L]*F[L:]).sum(1); c=np.cumsum(np.r_[0,d]); r=(c[W:]-c[:-W])/W
    a,z=T(.6),min(len(r),K-L-W-T(1.2)); 
    if z<=a: continue
    i=a+int(np.argmax(r[a:z])); best.append((r[i]+.0022*(L*H/SR-28),r[i],i,L))
best.sort(reverse=True); _,r,i,L=best[0]
# acerto fino da emenda pela onda
A=i*H; Z=(i+L)*H; w2=SR*2; ref=m[A:A+w2]; o=2048; seg=m[Z-o:Z+w2+o]; k=np.fft.irfft(np.fft.rfft(seg,2**18)*np.conj(np.fft.rfft(ref,2**18)))[:2*o]; e=np.sqrt(np.convolve(seg**2,np.ones(w2),'valid')[:2*o]*(ref**2).sum()); c=k/e; j=int(np.argmax(c)); Z=Z-o+j
X=int(SR*FUS); t=np.linspace(0,np.pi/2,X)[:,None]; g=max(0,min(1,c[j])); f1,f2=np.cos(t),np.sin(t); p=np.sqrt(1/(1+2*g*f1*f2))
y=np.vstack([x[:Z],x[A:A+SR//2]]); y[Z-X:Z]=(x[Z-X:Z]*f1+x[A-X:A]*f2)*p; lap=y[A:Z].copy(); y[:441]*=np.linspace(0,1,441)[:,None]
def lufs(v): # ponderação simples: corta grave fundo
    f=np.fft.rfft(v.mean(1)); q=np.fft.rfftfreq(len(v),1/SR); p=(abs(f)**2*(q/(q+90))**2)[(q>30)].sum()*2/len(v)**2; return 10*np.log10(p)
y*=10**((alvo-lufs(lap))/20); pk=abs(y).max(); y=np.where(abs(y)>.8,np.sign(y)*(.8+.18*np.tanh((abs(y)-.8)/.18)),y)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','lowpass=f=13000,alimiter=limit=.85:level=0','-b:a','96k',f'dev_v05/som/mus_{n}.mp3'],input=y.astype(np.float32).tobytes())
eb=[10*np.log10((y[Z+int(d*SR):Z+int((d+.25)*SR)]**2).mean()+1e-9) for d in (-1,-.75,-.5,-.25,0,.2)]
print(json.dumps({'n':n,'semelhanca':round(float(r),2),'ini':round(A/SR,5),'fim':round(Z/SR,5),'laco':round((Z-A)/SR,2),'pico':round(float(pk),2),'emenda_db':[round(float(v),1) for v in eb]}))

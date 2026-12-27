import subprocess,numpy as np,glob,os,sys
D=sys.argv[1]
for f in sorted(glob.glob(D+'/*.mp3')):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
    if not len(x): print(f,'VAZIO');continue
    p=abs(x).max(); n=441; r=np.sqrt(np.array([(x[i:i+n]**2).mean() for i in range(0,len(x)-n,n)])+1e-12)
    a=np.where(r>r.max()*.06)[0]; F=abs(np.fft.rfft(x))**2; q=np.fft.rfftfreq(len(x),1/44100); T=F.sum()
    env=''.join(' .:-=+*#%@'[int(min(9,9*r[i:i+max(1,len(r)//50)].max()/r.max()))] for i in range(0,len(r),max(1,len(r)//50)))
    print(f"{os.path.basename(f)[:-4]:10} {len(x)/44100:.2f}s pico {p:.2f} rms {r.max():.2f} ini {a[0]*10}ms fim {a[-1]*10}ms centro {int((F*q).sum()/T)}Hz <200 {F[q<200].sum()/T:.0%} 3-8k {F[(q>3000)&(q<8000)].sum()/T:.0%} |{env}|")

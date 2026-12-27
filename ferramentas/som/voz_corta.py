# voz do João: recorta cada palavra, sobe o tom e o timbre para idade de criança e iguala o volume
import numpy as np,subprocess
SR=44100
def le(f,p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-af',f'highpass=f=110,rubberband=pitch={p}:formant=shifted:pitchq=quality,lowpass=f=9500','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def rec(a,s,e,i=.05,o=.16):
    q=a[int((s-i)*SR):int((e+o)*SR)].copy();n=int(.03*SR);m=int(o*.8*SR);q[:n]*=np.linspace(0,1,n);q[-m:]*=np.linspace(1,0,m)**1.5
    r=np.array([np.sqrt((q[k:k+882]**2).mean()) for k in range(0,len(q)-882,882)]);v=np.sqrt((r[r>r.max()*.25]**2).mean());return q*min(.15/v,.82/abs(q).max())
def grava(n,q): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','96k',f'../dev_v05/som/voz_{n}.mp3'],input=q.astype(np.float32).tobytes(),check=True)
a=le('p2.mp3',1.26)
for n,(s,e) in zip('eu olhar ir luz calma mae pai irma ajuda onde estou aqui'.split(),[(.26,.62),(1.68,2.16),(3.22,3.44),(4.54,5.12),(5.92,6.48),(7.28,7.72),(8.56,8.90),(9.74,10.28),(11.08,11.70),(12.46,12.92),(13.64,14.20),(14.90,15.36)]): grava(n,rec(a,s,e))
b=le('j1.mp3',1.16);z=lambda t:np.zeros(int(t*SR))
grava('johnny',np.concatenate([rec(b,1.86,2.16)*.75,z(.34),rec(b,3.10,3.42)*.8,z(.22),rec(b,4.18,4.60)*.85,z(.4),rec(b,5.28,5.78)]))

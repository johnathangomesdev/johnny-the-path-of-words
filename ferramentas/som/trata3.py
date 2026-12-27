import numpy as np,subprocess
exec(open('trata.py').read().split("A={'espada'")[0])
def ff(x,af): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','44100','-ac','1','-i','-','-af',af,'-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32).copy()
def dba(x):
    f=np.fft.rfftfreq(len(x),1/R);f2=f*f;A=12194**2*f2**2/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-9)*1.2589
    y=np.fft.irfft(np.fft.rfft(x)*A,len(x));w=5512;return 10*np.log10(np.convolve(y*y,np.ones(w)/w).max())
ref=dba(le('../dev_v05/som/hit.mp3')); print('hit',round(ref,1),'hurt',round(dba(le('../dev_v05/som/hurt.mp3')),1),'kill',round(dba(le('../dev_v05/som/kill.mp3')),1))
# criatura: versão, corte de agudos, duração máx, início (s), reforço
T=dict(gob=('a',3200,.42,.04,0),sling=('a',2400,.5,0,0),drum=('b',3000,.45,0,0),king=('a',2600,.75,0,0),vaga=('?',2600,.4,0,0),claro=('b',2600,.5,0,0),colosso=('a',1800,.9,0,1),vsom=('a',2600,.42,0,0),sil=('a',2600,.5,0,0),conj=('b',2600,.5,0,0),mago=('a',2600,.7,0,0),mestre=('b',2000,.9,0,1))
alvo=dba(le('../dev_v05/som/hurt.mp3'))-1
import sys
T['vaga']=(sys.argv[1],)+T['vaga'][1:]
for k,(v,lp,dur,ini,gr) in T.items():
    x=le(f'dor/{k}_{v}.mp3')[int(ini*R):]; x=corta(x,.08,2)[:int(dur*R)]
    if gr:
        y=x/abs(x).max(); h=ff(np.tanh(5*y+.9)-np.tanh(.9),'highpass=f=190,highpass=f=190,lowpass=f=900,lowpass=f=900'); e=env(y); e=np.interp(np.arange(len(y)),np.arange(len(e))*441,e/e.max()); h*=e**.5; x=y/env(y).max()*.5+h/env(h).max()*.6
    x=ff(x,f'highpass=f=60,lowpass=f={lp},lowpass=f={lp}'); n=int(.008*R); x[:n]*=np.linspace(0,1,n); n=int(min(.18,len(x)/R*.4)*R); x[-n:]*=np.linspace(1,0,n)**1.5
    x*=min(10**((alvo-dba(x))/20),.8/abs(x).max())
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-b:a','96k',f'../dev_v05/som/dor_{k}.mp3'],input=x.astype(np.float32).tobytes())
    print(k,round(dba(x),1))

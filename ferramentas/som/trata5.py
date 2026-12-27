import numpy as np,subprocess
exec(open('trata.py').read().split("A={'espada'")[0])
def ff(x,af): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','44100','-ac','1','-i','-','-af',af,'-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32).copy()
def dba(x):
    f=np.fft.rfftfreq(len(x),1/R);f2=f*f;A=12194**2*f2**2/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-9)*1.2589
    y=np.fft.irfft(np.fft.rfft(x)*A,len(x));w=5512;return 10*np.log10(np.convolve(y*y,np.ones(w)/w).max())
ref=dba(le('../dev_v05/som/hit.mp3')); print('hit',round(ref,1),'hurt',round(dba(le('../dev_v05/som/hurt.mp3')),1),'kill',round(dba(le('../dev_v05/som/kill.mp3')),1))

alvo=dba(le('../dev_v05/som/hurt.mp3'))-1
# criatura: arquivo, tom, graves cortados em, agudos cortados em, duração, reforço, ganho a mais
T=dict(gob=('gob_b',.74,500,4600,.36,0,-1),sling=('sling_b',1.12,400,4200,.42,0,-1),drum=('drum_b',.7,350,3800,.42,0,-1),claro=('claro_b',.85,900,4600,.45,0,-1),vaga=('vaga_b',.62,900,4600,.4,0,-1),vsom=('vsom_b',1.15,90,3000,.45,1,.5),sil=('sil_b',.82,45,2200,.8,1,2),conj=('conj_b',.95,45,1900,.85,1,2))
for k,(f,tom,hp,lp,dur,gr,g) in T.items():
    x=le(f'../voz/bruto/{f}.mp3'); x=ff(x,f'asetrate={int(44100*tom)},aresample=44100,highpass=f={hp},highpass=f={hp},lowpass=f={lp},lowpass=f={lp}'); x=corta(x,.1,2)[:int(dur*R)]
    if gr:
        y=x/abs(x).max(); h=ff(np.tanh(5*y+.9)-np.tanh(.9),'highpass=f=160,highpass=f=160,lowpass=f=900,lowpass=f=900'); e=env(y); e=np.interp(np.arange(len(y)),np.arange(len(e))*441,e/e.max()); h*=e**.5; x=y/env(y).max()*.6+h/env(h).max()*.5
    p=np.percentile(env(x),80)*2.2; x=np.tanh(x/p)*p if k=='claro' else x
    n=int((.012 if gr else .02)*R); x[:n]*=np.linspace(0,1,n); n=int(min(.3 if gr else .16,len(x)/R*.4)*R); x[-n:]*=np.linspace(1,0,n)**1.5
    x*=min(10**((alvo+g-dba(x))/20),.85/abs(x).max())
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-b:a','96k',f'../dev_v05/som/dor_{k}.mp3'],input=x.astype(np.float32).tobytes())
    print(k,round(dba(x),1),'alvo',round(alvo+g,1))

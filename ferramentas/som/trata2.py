exec(open('junta.py').read().split("for v,(s,c)")[0])
from concurrent.futures import ThreadPoolExecutor
A=dict(jump=.12,land=.13,dash=.16,roll=.15,arrasta=.09,arco=.17,troca=.14,hurt2=.22,kill=.18,tremor=.32,luzchg=.13,feixe=.18,sombra=.16,orbe=.17,item=.24,segredo=.21,cura=.19,flow=.21,semflow=.15,ritmo=.22,cerco=.2,splash=.17,porta=.24,nao=.17,ui=.12)
GR={'luzchg','feixe','orbe','ritmo','cerco','tremor','sombra'}
AG={'arrasta':3500,'puxa2':3500,'roll':5000,'splash':5000,'arco':6000,'ui':4500,'kill':5000}
def um(x):
    n,v=x; y=corta(le(f'bruto/{n}_{v}.mp3'),.05)
    if n in GR: # reforça o que caixa pequena não toca
        x=y/abs(y).max(); h=np.tanh(5*x+.9)-np.tanh(.9)
        h=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','44100','-ac','1','-i','-','-af','highpass=f=190,highpass=f=190,lowpass=f=900,lowpass=f=900','-f','f32le','-'],input=h.astype(np.float32).tobytes(),capture_output=True).stdout,np.float32)
        e=env(y); e=np.interp(np.arange(len(y)),np.arange(len(e))*441,e/e.max()); h=h*e**.5  # o reforço segue o volume do original
        y=y/env(y).max()*.55+h/env(h).max()*.6
    poe(y,f'pag/som/{n.rstrip("2")}_{v}.mp3',A[n],lp=AG.get(n,9000))
list(ThreadPoolExecutor(8).map(um,[(n,v) for n in A for v in 'ab']))

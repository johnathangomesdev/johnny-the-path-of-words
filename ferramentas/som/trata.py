import subprocess,numpy as np
R=44100
def le(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def env(x,n=441): return np.sqrt(np.array([(x[i:i+n]**2).mean() for i in range(0,len(x)-n,n)])+1e-12)
def poe(x,f,alvo,pico=.85,lp=9000):
    x=x*min(alvo/env(x).max(),pico/abs(x).max()); k=min(len(x),int(.06*R)); x[-k:]*=np.linspace(1,0,k); x[:88]*=np.linspace(0,1,88)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-af',f'lowpass=f={lp}','-b:a','128k',f],input=x.astype(np.float32).tobytes())
def corta(x,lim,ant=1):
    r=env(x); a=np.where(r>r.max()*lim)[0]; return x[max(0,(a[0]-ant))*441:min(len(x),(a[-1]+6)*441)].copy()
A={'espada':.30,'golpe3':.36,'acerto':.30,'pato':.16,'goblin':.20,'carta2':.18,'trava2':.22,'trava':.40}
for n,a in A.items():
    for v in 'ab': poe(corta(le(f'bruto/{n}_{v}.mp3'),.03),f'pag/som/{n}_{v}.mp3',a)
# passos: separa cada pisada, junta 6 no ritmo do jogo (0,27 s)
for v in 'ab':
    x=le(f'bruto/passos_{v}.mp3'); r=env(x); c=[];q=r.copy()
    while len(c)<4:
        i=int(q.argmax()); c.append(i); q[max(0,i-22):i+22]=0
    s=np.zeros(int(R*2.3))
    ps=[]
    for i in c:
        p=x[max(0,i-3)*441:(i+16)*441].copy(); p*=.10/env(p).max(); p*=np.r_[np.ones(len(p)//2),np.linspace(1,0,len(p)-len(p)//2)]; ps.append(p)
    for j in range(8):
        p=ps[j%4]; o=int(j*.27*R); s[o:o+len(p)]+=p[:len(s)-o]
    print(v,'passos em',[k*10 for k in c],'picos rel',[round(float(r[k]/r.max()),2) for k in c]); poe(s,f'pag/som/passos_{v}.mp3',.10)

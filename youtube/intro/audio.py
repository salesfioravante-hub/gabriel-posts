import numpy as np, wave, sys
sr=44100; D=8.2; n=int(sr*D); rs=np.random.RandomState(4)
L=np.zeros(n); R=np.zeros(n)
def add(sig,t0,pan=0.0,g=1.0):
    i=int(t0*sr); j=min(n,i+len(sig)); 
    if i>=n: return
    s=sig[:j-i]*g
    L[i:j]+=s*(1-max(0,pan)); R[i:j]+=s*(1+min(0,pan))
def env(l,a=0.005,d=3.0):
    t=np.arange(l)/sr; return np.minimum(t/a,1)*np.exp(-t*d)
def lp(x,fc):
    # passa-baixa de 1 polo, aplicado 2x
    a=np.exp(-2*np.pi*fc/sr); y=np.zeros_like(x); p=0
    for i in range(len(x)): p=(1-a)*x[i]+a*p; y[i]=p
    return y
def boom(l=1.4,f0=90,f1=36,drive=1.0,noise=0.3):
    t=np.arange(int(l*sr))/sr; f=f1+(f0-f1)*np.exp(-t*14); ph=2*np.pi*np.cumsum(f)/sr
    s=np.sin(ph)*env(len(t),.002,3.2); s=np.tanh(s*3*drive)/np.tanh(3*drive)
    nz=lp(rs.randn(len(t)),2500)*env(len(t),.001,22)*noise
    return s+nz
def whoosh(l,up=True,fa=300,fb=6000,g=.5):
    t=np.arange(int(l*sr))/sr; x=rs.randn(len(t)); k=t/l
    out=np.zeros_like(x); sos=[]
    # filtro varrido: mistura de duas versões filtradas
    lo=lp(x,fa); hi=lp(x,fb); w=(k if up else 1-k)**1.6
    out=lo*(1-w)+hi*w
    out-=lp(out,60)
    a=np.sin(np.pi*k)**1.5 if True else 1
    return out*a*g
def riser(l,f0=120,f1=900,g=.35):
    t=np.arange(int(l*sr))/sr; k=t/l; f=f0*(f1/f0)**k; ph=2*np.pi*np.cumsum(f)/sr
    return (np.sin(ph)+.5*np.sin(2*ph))*k**2*g
def ping(f,l=.5,g=.25):
    t=np.arange(int(l*sr))/sr; return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*env(len(t),.002,9)*g
def plop(l=.5):
    t=np.arange(int(l*sr))/sr; f=520*np.exp(-t*9)+110; ph=2*np.pi*np.cumsum(f)/sr
    return np.sin(ph)*env(len(t),.001,10)*.8+lp(rs.randn(len(t)),3000)*env(len(t),.001,30)*.3
def pad(freqs,l,g=.12):
    t=np.arange(int(l*sr))/sr; s=sum(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t+.3) for f in freqs)/len(freqs)
    return s*np.minimum(t/.05,1)*np.exp(-t*1.1)*g
# 0–0.4 riser
add(riser(.4,90,1400,.3),0.0); add(whoosh(.4,True,400,7000,.5),0.0)
add(boom(1.0,100,40,1,.25),0.4,g=.8)
# touro
add(whoosh(.35,True,300,5000,.5),0.5); add(boom(1.6,95,34,1.6,.4),0.85,g=1.0)
# corte para petróleo
add(boom(.5,110,50,1,.2),2.2,g=.6); add(whoosh(.45,True,200,3000,.35),2.2,pan=.3)
add(whoosh(.45,False,1500,200,.3),2.2,pan=-.3)
add(plop(),2.65,g=1.0); add(boom(1.0,70,35,1,.1),2.65,g=.6)
# corte para crise
add(boom(.6,120,45,1.5,.35),3.4,g=.7)
add(whoosh(.5,True,300,6000,.5),3.45)
add(boom(2.0,85,30,2.6,.5),4.05,g=1.0)
# deslocamento + choque touro x urso
add(whoosh(.45,True,250,7000,.5),4.35,pan=.4); add(whoosh(.45,True,250,7000,.5),4.35,pan=-.4)
add(riser(.45,200,1600,.3),4.4)
add(boom(1.6,100,32,2.0,.6),4.82,g=1.0); add(whoosh(.5,False,8000,300,.5),4.82)
# rede neural: pings numa escala pentatônica
sc=[440,494,587,659,740,880,988,1174]; r2=np.random.RandomState(2)
for i in range(18):
    t=5.02+i*.062+r2.rand()*.02; add(ping(sc[r2.randint(len(sc))],.45,.16),t,pan=r2.uniform(-.6,.6))
# colapso
add(riser(.4,150,2400,.4),5.98); add(whoosh(.4,True,500,9000,.55),5.98)
# marca
add(boom(2.0,90,33,1.4,.4),6.4,g=1.0)
add(pad([110,165,220,330,440],1.8,.55),6.4)
for k,f in enumerate([880,1320]): add(ping(f,1.0,.2),6.5+k*.08)
# normaliza
m=max(np.abs(L).max(),np.abs(R).max()); L/=m; R/=m
# fade
fo=int(.25*sr); L[-fo:]*=np.linspace(1,0,fo); R[-fo:]*=np.linspace(1,0,fo)
out=(np.stack([L,R],1)*0.85*32767).astype(np.int16)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(out.tobytes()); w.close()
print('audio ok')

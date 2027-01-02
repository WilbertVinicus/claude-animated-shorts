import numpy as np,json,re,wave
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=44100;TM=json.load(open('time.json'));D=TM['dur'];N=int(D*sr)+sr;rng=np.random.default_rng(3)
S={x['k']:x for x in TM['s']};W=lambda k,p:next(w[1] for w in S[k]['w'] if re.search(p,w[0]))
mus=np.zeros(N);fx=np.zeros(N)
def put(b,x,t,g=1.):
    i=int(t*sr)
    if i<0:x=x[-i:];i=0
    n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]*g
def fl(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'hp',fs=sr,output='sos'),x)
    if hi:x=sosfilt(butter(o,hi,'lp',fs=sr,output='sos'),x)
    return x
T=lambda d:np.arange(int(d*sr))/sr
nz=lambda d:rng.standard_normal(int(d*sr))
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=.5,br=1.):
    t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t*(1+.0003*k*k))*np.exp(-t*(5+2.5*k))/k**(1.25/br) for k in range(1,9))*np.minimum(1,t/.002)
def bass(m,d=.3):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)
def fiddle(m,d):
    t=T(d);f=hz(m);v=1+.006*np.sin(2*np.pi*5.5*t)*np.minimum(1,t/.2);ph=2*np.pi*np.cumsum(f*v)/sr
    return fl(sum(np.sin(k*ph)/k for k in range(1,10)),300,4200)*np.minimum(1,t/.025)*np.minimum(1,(d-t)/.04)
kick=lambda:np.sin(2*np.pi*(55*T(.22)+14*(1-np.exp(-T(.22)*30))))*np.exp(-T(.22)*16)
snare=lambda:fl(nz(.14),1200,8000)*np.exp(-T(.14)*30)*.5+np.sin(2*np.pi*190*T(.14))*np.exp(-T(.14)*35)*.5
hat=lambda:fl(nz(.05),7000)*np.exp(-T(.05)*80)*.4
def pad(m,d):
    t=T(d);return sum(np.sin(2*np.pi*hz(m)*c*t+i) for i,c in enumerate([1,1.004,.996,2.002]))/4*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)
# 6/8 shanty, own melody, D minor
e=.138;bar=6*e
CH=[(38,[62,65,69]),(36,[60,64,67]),(34,[58,62,65]),(33,[57,61,64])]
ME=[[74,0,77,76,74,72],[72,0,76,74,72,67],[70,72,74,77,0,74],[73,76,79,76,73,69],[81,0,77,79,77,74],[79,0,76,77,76,72],[77,74,70,72,74,77],[76,73,69,74,0,0]]
def section(a,b,lead=1,drums=1,tr=0,lv=1.,pl=1):
    i=0;t=a
    while t<b-.05:
        r,c=CH[i%4]
        for s in range(6):
            x=t+s*e
            if x>=b-.03:break
            if s in(0,3):put(mus,bass(r+tr+(7 if s==3 else 0)),x,.55*lv)
            if s in(2,5,3)and pl:
                for m in c:put(mus,pluck(m+tr,.3),x,.1*lv)
            if drums:
                if s==0:put(mus,kick(),x,.6*lv)
                if s==3:put(mus,snare(),x,.34*lv)
                put(mus,hat(),x,(.2 if s%3 else .32)*lv)
            m=ME[i%8][s]
            if m and lead:
                put(mus,pluck(m+tr,.4),x,.22*lv)
                if lead>1:
                    n=1
                    while s+n<6 and ME[i%8][s+n]==0:n+=1
                    put(mus,fiddle(m+tr,min(n*e,b-x)),x,.11*lv)
        t+=bar;i+=1
K=lambda k,d=.1:S[k]['t']-d
nada=W('nada','^Nada')
section(0,1.95,2);section(K('cidade'),K('teste'),1);section(K('teste'),W('para','Para'),2,1,2);section(W('para','Para')+.0,K('nada')-.1,1,1,3,.8)
section(W('nada','^O$'),K('estreia'),0,0,0,.6);section(K('estreia'),W('estreia','Bate')-.1,2,1,5)
section(K('canoa'),W('canoa','costas')+.05,1,0,0,.9)
for i,(r,c) in enumerate([(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69])]):
    for m in [r+12]+c:put(mus,pad(m,2.2),K('fundo')+i*1.85,.12)
    for j in range(12):put(mus,pluck(c[j%3]+12+(12 if j%5==0 else 0),.9),K('fundo')+i*1.85+j*.154,.07)
me=S['museu']['t']+S['museu']['d'];section(K('museu'),me-.1,2,1,5)
for m in[43,55,62,67,71,79]:put(mus,pluck(m,1.1),me+.02,.25)
put(mus,kick(),me+.02,.8)
# ---- sfx
def whoosh(d=.45,lo=300,hi=3500):
    x=nz(d);t=T(d);return fl(x,lo,hi)*np.sin(np.pi*t/d)**2
def splash(d=1.1):
    t=T(d);return fl(nz(d),250,6500)*np.exp(-t*4)*np.minimum(1,t/.03)+.8*fl(nz(d),40,300)*np.exp(-t*6)*3
def creak(d=.7,f=130):
    t=T(d);ph=np.cumsum(f*(1+.35*np.sin(2*np.pi*1.3*t))+20*np.sin(t*50))/sr;return fl(np.sign(np.sin(2*np.pi*ph))*np.sin(np.pi*t/d)**.7,250,1800)*.35
def boing(f0,f1,d=.25):
    t=T(d);f=f0+(f1-f0)*t/d;return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*9)
def boom(d=.6):
    t=T(d);return (fl(nz(d),40,900)*2+np.sin(2*np.pi*(50*t+10*(1-np.exp(-t*20)))))*np.exp(-t*8)
def wood(f=420):
    t=T(.07);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.4*t))*np.exp(-t*60)
def crowd(d,ch=1):
    x=np.zeros(int(d*sr));t=T(d)
    for i in range(16):
        f=rng.uniform(150,420);v=np.cumsum(f*(1+.08*np.sin(2*np.pi*rng.uniform(2,5)*t+i)))/sr;s=fl(2*(v%1)-1,500,rng.uniform(1100,2400));x+=s*(.5+.5*np.sin(2*np.pi*rng.uniform(.6,1.8)*t+i*2))
    return (x/16+fl(nz(d),800,4000)*.05)*np.minimum(1,np.minimum(t/.2,(d-t)/.3))
def bub(f=500):
    t=T(.09);return np.sin(2*np.pi*(f*t+f*5*t*t))*np.sin(np.pi*t/.09)
P=lambda *a:put(fx,*a)
sea=fl(nz(D+1),200,1300)*(.6+.4*np.sin(2*np.pi*.35*np.arange(int((D+1)*sr))/sr))
env=np.zeros(len(sea))
for a,b,g in[(0,K('nada'),.05),(K('estreia'),K('fundo'),.05)]:env[int(a*sr):int(b*sr)]=g
fx+=(sea*fl(env,None,8,1))[:N]
for x in TM['s'][1:]:P(whoosh(.4),x['t']-.3,.28)
f=W('hook','afundou');P(creak(1.0,95),f,.6);P(whoosh(.9,150,1800),f,.4)
for i in range(4):P(splash(),f+.38+i*.13,.3)
P(crowd(1.0),K('sabia'),.5);P(boing(500,380,.15),K('sabia')+.72,.25)
a=W('rei','alto');P(creak(.3,200),a-.1,.35);P(boing(200,700,.35),a-.1,.45);b=W('rei','bonito')-.15
for i in range(6):P(whoosh(.18,500,5000),b+i*.05,.3);P(pluck(86+[0,4,7,12,16,19][i],.5),b+i*.06,.1)
c=W('rei','muito');P(boom(),c,.55);P(boom(),c+.28,.65)
st=K('teste');ph=0
for i in range(150):
    t=st+rng.uniform(0,3.1);P(wood(rng.uniform(150,320)),t,.16)
for i in range(3):P(creak(.8,80+i*15),st+.5+i*.9,.55)
P(crowd(3.1),st,.22)
for i in range(4):P(creak(.8,75+i*12),K('para')+i*.95,.5)
P(crowd(1.9),W('para','Para'),.35)
P(boing(300,90,.5),nada+.35,.4);P(wood(200),nada+.02,.6);P(boom(.4),nada,.35)
for i in range(12):P(wood(900 if i%2 else 700),K('nada')+i*.25,.16)
P(crowd(W('estreia','Bate')-K('estreia')),K('estreia'),.75)
bt=W('estreia','Bate');P(whoosh(1.5,500,2600),bt+.05,.75)
q=K('deita');P(creak(1.0,65),q-.1,.95)
for i in range(6):P(splash(1.3),q+.55+i*.05,.33)
P(boom(.9),q+.6,.7);P(crowd(1.1),q+.3,.5)
g=W('canoa','geladeira')-.25;P(boing(900,250,.25),g,.3);P(boom(.35),g+.25,.8);P(wood(300),g+.25,.8);co=W('canoa','costas')+.05;P(boing(300,800,.4),co,.4);P(splash(),co+.38,1.0)
for i in range(4):P(creak(.45,160),K('canoa')+.5+i*.9,.25)
P(fl(nz(2),200,3000)*np.minimum(1,T(2)/.2)*np.minimum(1,(2-T(2))/.3),K('agua'),.28);P(creak(1,70),K('agua')+.2,.5)
tc=W('agua','^e$')
for i in range(22):P(bub(rng.uniform(250,700)),tc+rng.uniform(-.2,1.1),.3)
fu=K('fundo');ru=fl(nz(5.5),30,220)*np.minimum(1,T(5.5))*np.minimum(1,(5.5-T(5.5))/.3);P(ru,fu,.5)
for i in range(34):P(bub(rng.uniform(300,900)),fu+rng.uniform(0,5.3),.15)
y=W('fundo','^333');u=W('fundo','tiraram')
for i in range(int((u-y)/.06)):P(wood(1100),y+i*.06,.13)
t=T(1.9);P(fl(nz(1.9),200,4000)*(t/1.9)**2,u,.5);P(creak(1.4,70),u,.5)
P(crowd(4.5),K('museu'),.3)
for i in range(7):P(fl(nz(.06),3000)*np.exp(-T(.06)*60),K('museu')+.3+rng.uniform(0,2.2),.3)
P(boing(600,900,.15),W('museu','famoso')+.15,.25)
# mix
w=wave.open('voice.wav');v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768.;v=resample_poly(v,2,1);V=np.zeros(N);V[:min(N,len(v))]=v[:N]
V=fl(V,80);en=np.sqrt(fl(V*V,None,12,1).clip(1e-9));V=V*(np.maximum(en,.06)/.16)**-.35;V/=np.abs(V).max()
ir=nz(.5)*np.exp(-T(.5)*11);ir/=np.sqrt((ir**2).sum());mus=mus+.22*fftconvolve(mus,ir)[:N];fx=fx+.12*fftconvolve(fx,ir)[:N]
act=fl((en>.03).astype(float),None,4,1).clip(0,1);rms=lambda x:np.sqrt((x[:int(D*sr)]**2).mean())
mus*=.085/rms(mus)*(1-.42*act);fx*=.07/rms(fx)*(1-.35*act);V*=.19/rms(V)
m=np.tanh((V+mus+fx)*1.25)/1.1;m=m[:int(D*sr)];k=int(.25*sr);m[-k:]*=np.linspace(1,0,k)
o=wave.open('mix.wav','w');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((m.clip(-.98,.98)*32767).astype('<i2').tobytes());print('ok',rms(V),rms(mus),rms(fx))

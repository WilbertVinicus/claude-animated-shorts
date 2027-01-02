import json,wave,numpy as np,re,inspect
from piper import PiperVoice,SynthesisConfig
v=PiperVoice.load('voice/pt_BR-faber-medium.onnx')
S=[("hook","Um dos navios mais poderosos do mundo, afundou em vinte minutos."),
("sabia","E o Tonho já sabia."),
("cidade","Estocolmo, 1628."),
("rei","O rei da Suécia quer o navio mais alto, mais bonito, e com muito mais canhão."),
("teste","Pra testar, trinta homens correm de um lado pro outro do convés."),
("para","O navio balança tanto, que o almirante grita: Para! Para! Vai virar!"),
("nada","E o que eles consertam? Nada. O rei tem pressa."),
("estreia","No dia da estreia, a cidade inteira vai ver. Bate um ventinho."),
("deita","E o navio deita."),
("canoa","É que ele era pesado demais em cima. É tipo ficar em pé numa canoa, com uma geladeira nas costas."),
("agua","Entra água pelas janelas dos canhões, e tchau, navio."),
("fundo","Só que a água gelada conservou quase tudo. E 333 anos depois, tiraram ele do fundo."),
("museu","Hoje ele é um museu lotado. O maior fracasso do rei, virou o navio mais famoso da Suécia.")]
GAP={"sabia":.25,"nada":.15,"estreia":.3,"deita":.35,"agua":.3,"museu":.25}
sr=v.config.sample_rate;out=[];t=.12;out.append(np.zeros(int(.12*sr)));T=[]
for k,s in S:
    a=np.concatenate([c.audio_float_array for c in v.synthesize(s,SynthesisConfig(length_scale=.86,noise_scale=.5,noise_w_scale=.333))])
    e=np.abs(a)>.012;i=np.where(e)[0];a=a[max(0,i[0]-300):i[-1]+900]
    # pauses inside the line, used to anchor the words
    disp=s.replace("mundo,","mundo").replace("rei, virou","rei virou").replace("tanto,","tanto")
    w=disp.split();syn=s.split()
    wt=[len(re.sub(r'\W','',x))+1.2+(2.5 if x[-1] in '.,:!?' else 0) for x in syn]
    for j,x in enumerate(syn):
        if x.startswith('1628'):wt[j]=26
        if x=='333':wt[j]=22
    c=np.cumsum([0]+wt);c=c/(c[-1]-(2.5 if syn[-1][-1] in '.!?' else 0))
    d=len(a)/sr;T.append(dict(k=k,t=t,d=d,w=[[x,round(t+min(1,c[j])*d,3)] for j,x in enumerate(w)]))
    g=GAP.get(k,.1);out+= [a,np.zeros(int(g*sr))];t+=d+len(out[-1])/sr
y=np.concatenate(out+[np.zeros(int(.9*sr))]);y=y/np.abs(y).max()*.9
w=wave.open('voice.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype('<i2').tobytes())
json.dump(dict(dur=len(y)/sr,s=T),open('time.json','w'),ensure_ascii=False)
for x in T:print(x['k'],round(x['t'],2),round(x['d'],2))
print(len(y)/sr)

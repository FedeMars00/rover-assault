# partiture del suono (FLM): le mescola come nel gioco, misura il volume e disegna il montaggio a clip. Dopo suoni.py. python3 film.py out.png [scena,scena...] ; senza scene = volo intero
import sys,re,json,subprocess,os,numpy as np,scipy.io.wavfile as w
from PIL import Image,ImageDraw,ImageFont
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');A=open(R+'/audio.js').read();i=A.index('const FLM={');j=A.index('\n};',i)+3
F=json.loads(subprocess.run(['node','-e',A[i:j]+';console.log(JSON.stringify(FLM))'],capture_output=True,text=True).stdout);SR=32000;MT=['l_ru','l_cr','l_wd','l_em','l_wt'];px=lambda x:max(-1,min(1,x/5))*.85
MV=['l_mc','l_gl','l_br','l_gw','l_ch']
L={}
VL=json.loads(re.sub(r'([a-zA-Z0-9_]+):',r'"\1":',re.search(r'const FVL=(\{.*?\});',A)[1]).replace(':.',':0.'))
def lay(n):
    if n not in L:L[n]=w.read(f'/tmp/snd/{n}.wav')[1].astype(float)
    return L[n]
def mix(items,p=0):
    end=max(t+3 for t,_ in items);clips=[]
    for t0,name in items:
        for e in F[name]:
            t,l,v=e[:3];r=e[3] if len(e)>3 else 1;x0=e[4] if len(e)>4 and e[4] is not None else 0;x1=e[5] if len(e)>5 and e[5] is not None else x0;r1=e[6] if len(e)>6 else r
            a=lay(MT[p] if l=='@' else MV[p] if l=='&' else 'l_'+l);d=len(a)/SR*2/(r+r1);n=int(d*SR);u=np.arange(n)/SR;pos=(r*u+(r1-r)*u*u/(2*d))*SR;b=np.interp(pos,np.arange(len(a)),a,right=0)*v*.95*VL.get(name,1);clips.append((t0+t,b,np.linspace(px(x0),px(x1),n),l))
    n=int((max(t+len(b)/SR for t,b,_,_ in clips)+.05)*SR);o=np.zeros((n,2))
    for t,b,q,_ in clips:
        k=int(t*SR);an=(q+1)*np.pi/4;o[k:k+len(b),0]+=b*np.cos(an);o[k:k+len(b),1]+=b*np.sin(an)
    return clips,o
if __name__=='__main__':
    ref=np.sqrt((lay('blaster')[:4000]**2).mean())*.62*.82;print('riferimento blaster rms %.3f'%ref)
    for n in F:
        _,o=mix([(0,n)]);m=o.mean(1);k=1600;e=[np.sqrt((m[a:a+k]**2).mean()) for a in range(0,max(1,len(m)-k),k)];q=max(e)/ref
        if not n.startswith('e_'):print(f'{n:9} strati {len(F[n]):2} durata {len(o)/SR:4.1f}s picco {abs(o).max():.2f} forza {q:4.2f}',end='\n' if list(F).index(n)%2 else '   |  ')
    S=[(0,'fly0'),(1.06,'fly1'),(2.85,'fly2'),(3.45,'fly3'),(4.85,'land')] if len(sys.argv)<3 else [(k*1.6,n) for k,n in enumerate(sys.argv[2].split(','))]
    C,o=mix(S);T=len(o)/SR;w.write(sys.argv[1].rsplit('.',1)[0]+'.wav',SR,(np.clip(o/max(1,abs(o).max()),-1,1)*32000).astype('int16'));W,H,rows=1500,30,[]
    C.sort(key=lambda c:c[0]);lanes=[]
    for c in C:
        a,b=c[0],c[0]+len(c[1])/SR
        for q in range(len(lanes)+1):
            if q==len(lanes):lanes.append(0)
            if lanes[q]<=a+1e-3:lanes[q]=b+.03;rows.append((q,)+c);break
    im=Image.new('RGB',(W,H*len(lanes)+70),(0,0,0));d=ImageDraw.Draw(im);f=ImageFont.load_default(15);X=lambda t:int(t/T*(W-20))+10
    for t,n in S:d.line([(X(t),0),(X(t),im.height)],fill=(70,70,90));d.text((X(t)+5,6),n,fill=(255,200,60),font=f)
    for q,t,b,_,l in rows:
        y=40+q*H;x0,x1=X(t),max(X(t)+3,X(t+len(b)/SR));d.rectangle([x0,y,x1,y+H-4],fill=(58,110,24),outline=(120,190,70));m=abs(b).max()+1e-9;n=x1-x0
        for k in range(n):
            s=abs(b[k*len(b)//n:(k+1)*len(b)//n+1]).max()/m*(H-8)/2;d.line([(x0+k,y+H/2-2-s),(x0+k,y+H/2-2+s)],fill=(196,236,160))
    im.save(sys.argv[1]);print('\nclip',len(C),'tracce',len(lanes),'durata %.1f'%T)

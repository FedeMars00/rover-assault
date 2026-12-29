from song import *
PC={'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11}
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'dim':(0,3,6),'o7':(0,3,6,9),'m6':(0,3,7,9),'sus':(0,5,7),'sus2':(0,2,7),'5':(0,7),'7s':(0,5,7,10),'9':(0,4,7,10,14),'m9':(0,3,7,10,14),'add9':(0,4,7,14),'madd9':(0,3,7,14),'+':(0,4,8),'mb6':(0,3,7,8),'L':(0,4,6,7),'b9':(0,1,7),'7b9':(0,4,7,10,13),'m7b5':(0,3,6,10),'1':(0,)}
def ch(name):
    """'Gm6/Bb' -> (basso pc, [pc...])"""
    a,_,b=name.partition('/');m=re.match(r'([A-G][#b]?)(.*)',a);r=PC[m[1]];return (PC[b] if b else r),[(r+i)%12 for i in Q[m[2]]]
def bass(name,lo=36):
    p=ch(name)[0];return lo+(p-lo)%12
def voic(name,prev=None,c=60,n=4):
    """posizione stretta vicina a quella precedente"""
    pcs=list(dict.fromkeys(ch(name)[1]))
    if prev is None:
        o=[];x=c-6
        while len(o)<n:
            if x%12 in pcs:o.append(x)
            x+=1
        return o
    o=[];used=set()
    for p in prev:
        k=min((q for q in range(p-6,p+7) if q%12 in pcs and q not in used),key=lambda q:(abs(q-p)+abs(q-c)*.04+(2 if q%12 in {u%12 for u in used} and len(pcs)>len({u%12 for u in used}) else 0)));o.append(k);used.add(k)
    return sorted(o)
def ladder(name,lo,hi):
    pcs=ch(name)[1];return [x for x in range(lo,hi+1) if x%12 in pcs]
def cyc(chs):
    """'Dm:4 A7/C#:2' -> [(inizio,durata,nome)]"""
    t=0;o=[];d=4.
    for w in chs.split():
        if w=='|':continue
        a,_,b=w.partition(':');d=float(b) if b else 4.;o.append((t,d,a));t+=d
    return o
def pads(tr,b0,chs,v=.6,c=60,n=4,ov=.12,**k):
    p=None
    for t,d,a in cyc(chs):
        p=voic(a,p,c,n)
        for m in p:tr.n(b0+t,d+ov,m,v,**k)
def basso(tr,b0,chs,rit,v=.8,lo=36,**k):
    """rit: 'R:1.5 R:1.5 5:1' per ogni 4 battiti; R fondamentale, 5 quinta, 8 ottava, numero = semitoni"""
    for t,d,a in cyc(chs):
        r=bass(a,lo);x=0
        L=[w.split(':') for w in rit.split()];i=0
        while x<d-1e-6:
            q=L[i%len(L)];i+=1;u=float(q[1]);vv=float(q[2]) if len(q)>2 else 1
            if q[0]!='r':
                m={'R':0,'8':12,'5':7}.get(q[0]);m=int(q[0][1:]) if m is None else m
                if q[0]=='5' and (r+7)%12 not in ch(a)[1] and (r+6)%12 in ch(a)[1]:m=6
                tr.n(b0+t+x,min(u,d-x)*.96,r+m,v*vv,**k)
            x+=u
def arp(tr,b0,chs,pat,step=.25,lo=60,hi=84,v=.6,dur=None,acc=None,**k):
    """pat: indici nella scala d'accordo ('0 1 2 3 2 1'), '.' pausa; negativi dall'alto"""
    P=pat.split()
    for t,d,a in cyc(chs):
        L=ladder(a,lo,hi);n=int(round(d/step))
        for i in range(n):
            p=P[(int(round(t/step))+i)%len(P)]
            if p=='.':continue
            m=L[int(p)%len(L)] if int(p)>=0 else L[int(p)];tr.n(b0+t+i*step,dur or step*1.6,m,v*(1 if acc is None or i%acc else 1.25)*(1 if i%2==0 else .88),**k)
def strum(tr,b,name,v=.7,dur=1.,lo=48,n=6,up=False,sp=.012):
    L=ladder(name,lo,lo+36)[:n];L=L[::-1] if up else L
    for i,m in enumerate(L):tr.n(b,dur,m,v*(1-.04*i),dt=i*sp)
def riga(tr,b0,bars,step=.25,v=.8,bpb=4,**lanes):
    """ripete la griglia di batteria per tutte le battute; le righe corte si ripetono dentro le lunghe"""
    L={k:p.replace(' ','').replace('|','') for k,p in lanes.items()};m=max(map(len,L.values()));n=m*step;b=0
    for k,p in L.items():
        assert m%len(p)==0 and abs(len(p)*step%bpb)<1e-6,(tr.name,k,len(p),p)
        L[k]=p*(m//len(p))
    while b<bars*bpb-1e-6:
        q={k:p[:int(round((bars*bpb-b)/step))] for k,p in L.items()};tr.d(b0+b,step,v,**q);b+=n
def drumbus(x):
    y=comp(x,-20,3.2,.012,.12,4);return .72*y+.35*sat(comp(x,-30,8,.003,.09,10),1.6)
def warm(x):return shelf(shelf(x,220,1.5,False),7000,-2)
def aria(x):return shelf(x,6000,3)
def esci(S,tail=3.,A=None,B=None,lv=-17.,out='/home/claude/aud/out',eq=True):
    """rende, uniforma il volume, salva i segmenti e un ascolto continuo"""
    os.makedirs(out,exist_ok=True)
    def fin(x,k):
        x=comp(x,-16,1.8,.02,.2,1,key=k);x=peak(x,300,-1.2,.8);x=shelf(x,5200,1.2) if eq else x;return x
    R=S.render(tail,bus={'A':(lambda x,k:fin(*((A(x),A(k)) if A else (x,k)))),'B':(lambda x,k:fin(*((B(x),B(k)) if B else (x,k))))},due=True);R,N=R
    full=join(R,S);g=db(lv-lufs(full))
    for n in R:
        z=sum(R[n].values())*g;lim=limit(z,.89)
        # stesso guadagno per i due gruppi: insieme non distorcono mai
        r=np.abs(z).max(1);gg=np.where(r>1e-5,np.abs(lim).max(1)/np.maximum(r,1e-5),1.);from scipy.ndimage import minimum_filter1d,uniform_filter1d
        gg=uniform_filter1d(minimum_filter1d(np.minimum(gg,1),130),130)[:,None].astype(np.float32)
        for q in R[n]:R[n][q]=R[n][q]*g*gg;N[n][q]=N[n][q]*g*gg
    # confronto con la versione cantata: fuori dalle melodie deve essere identica
    if os.environ.get('INTERO'):
        os.makedirs(os.environ['INTERO'],exist_ok=True)
        for n in R:
            for q in R[n]:sf.write(f"{os.environ['INTERO']}/{S.name}__{n}__{q}.wav",R[n][q],SR,subtype='FLOAT')
    R=N
    json.dump({'nome':S.name,'bpm':S.bpm,'sez':[(n,b,b*60/S.bpm) for n,b in S.secs],'meta':S.meta,'coda':tail},open(f'{out}/{S.name}.json','w'))
    for n in R:
        for q in R[n]:sf.write(f'{out}/{S.name}__{n}__{q}.wav',R[n][q],SR,subtype='FLOAT')
    wav(f'{out}/{S.name}_AB.wav',join(R,S));wav(f'{out}/{S.name}_A.wav',join(R,S,('A',)))
    savetune();return R
def rapporto(S,R):
    x=join(R,S);a=join(R,S,('A',));print(f"{S.name}: {len(x)/SR:.0f}s  A+B {lufs(x):.1f} LUFS picco {np.abs(x).max():.2f}  solo A {lufs(a):.1f}");print('   bande A+B',bands(x));print('   bande A  ',bands(a))
    for n in R:print('   ',n,{q:round(lufs(R[n][q]),1) for q in R[n]})
def bilancia(S,sec=None):
    """volume di ogni traccia da sola, per controllare chi copre chi"""
    r=[]
    for t in S.T:
        q=S.render(1.,solo=[t],only=sec);x=[z for d in q.values() for z in d.values()]
        if x:y=np.concatenate(x);r.append((lufs(y),t,bands(y)))
    for l,t,b in sorted(r,reverse=True):print(f'   {t:10s} {l:6.1f}  {b}')
def scontri(S,minimo=.45):
    """semitoni tenuti insieme fra tracce diverse: quasi sempre un errore di partitura"""
    NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];o=[]
    for nm,_ in S.secs:
        E=[(b,b+d,m,t.name,t.stem) for t in S.T.values() for b,d,m,v,k in t.ev.get(nm,[]) if not isinstance(m,str) and d>=minimo]
        E.sort()
        for i,(a,b,m,t,q) in enumerate(E):
            for c,d,n,u,w in E[i+1:]:
                if c>=b:break
                ov=min(b,d)-c
                if ov>=minimo and (m-n)%12 in(1,11):o.append(f'{nm} {int(c//4)+1}.{c%4+1:.2f} {t} {NM[m%12]}{m//12-1} x {u} {NM[n%12]}{n//12-1} ({ov:.1f})')
    return o

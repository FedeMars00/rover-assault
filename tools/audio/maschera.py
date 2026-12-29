"""quanto si sente il tema: energia del canto contro tutto il resto nelle bande dove il canto e' piu' forte, anche con l'altoparlante del telefono"""
import importlib,sys
from util import *
ERB=np.geomspace(180,9000,30)
def bandE(x,a,b):
    y=mono(x[int(a*SR):int(b*SR)]);X=np.abs(np.fft.rfft(y*np.hanning(len(y))))**2;f=np.fft.rfftfreq(len(y),1/SR);return np.array([X[(f>=ERB[i])&(f<ERB[i+1])].sum() for i in range(29)])+1e-9
def prova(mod,lead,secs=None,stems='A'):
    S=importlib.import_module(mod).S
    for nm,_ in S.secs:
        if secs and nm not in secs:continue
        for L in lead:
            if L not in S.T:continue
            t=S.T[L];ev=[e for e in t.ev.get(nm,[]) if e[1]>=.5 and not isinstance(e[2],str)]
            if len(ev)<4:continue
            a=S.render(1.,only=[nm],solo=[L])[nm];solo=sum(a.values())
            o=[k for k,v in S.T.items() if k!=L and v.stem in stems];b=sum(S.render(1.,only=[nm],solo=o)[nm].values());r=[]
            for q in ev:
                x,y=S.tm(q[0])+.03,S.tm(q[0]+q[1]);A,B_=bandE(solo,x,y),bandE(b,x,y);k=np.argsort(A)[-3:];r.append(10*np.log10((A[k]/B_[k]).max()))
            r=np.array(r);print(f"{mod:12s} {nm:16s} {L:12s} [{stems}] mediana {np.median(r):+5.1f} dB  note coperte(<-3) {int((r<-3).sum())}/{len(r)}",flush=True)
if __name__=='__main__':
    P={'m_robigo':['armonica','violino','ocarina'],'b_fameterna':['tromboni','corni'],'m_manes':['carillon','violino','flauto'],'b_candore':['corni','coro'],'m_persona':['clarinetto','fagottoS','ocarina'],'b_dilago':['fagotto','tromboni','clarinetto'],'m_favilla':['tromba','chitarra'],'b_deriva':['solista'],'m_augura':['carillon','violino','violini','corno'],'b_numen':['corni','violini','carillon'],'m_zarko':['clarinetto','tromba','fagotto'],'m_base':['carillon','cello','flauto']}
    for m in(sys.argv[1:] or P):
        for st_ in('A','AB') if m not in('m_zarko','m_base') else('A',):prova(m,P[m],None,st_)

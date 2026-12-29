from util import *
S=Song('favilla',88)
def tremo(x):
    n=len(x);t=np.arange(n)/SR;return x*(.72+.28*np.sin(2*np.pi*88/60*3*t))[:,None].astype(np.float32)
bat=S.t('batteria',None,g=2,fx=drumbus,send={'stanza':-9,'grotta':-19},hum=.006);pia=S.t('piatti',None,g=7,send={'stanza':-11});fer=S.t('ferri',None,g=-3,pan=.4,send={'grotta':-9})
bs=S.t('basso','bas',g=-5,fx=lambda x:hp(.6*x+.4*drive(x,5),48),w=.2,legato=.95);pn=S.t('piano','pno',g=-3,pan=-.2,send={'grotta':-9},fx=lambda x:peak(x,2600,3),hum=.01)
ch_=S.t('chitarra','chG',g=-5,pan=.25,send={'grotta':-9},fx=lambda x:tremo(peak(sat(x*1.2,1.5),2200,3)));tr=S.t('tromba','trbM',g=0,pan=-.1,send={'grotta':-6},legato=1.0);org=S.t('organo','orgQ',g=-9,send={'grotta':-8});sub=S.t('sub','sub',g=-13)
vc=S.t('celli','vlc',g=-7,pan=.2,send={'grotta':-8},legato=1.05);cor=S.t('coro','coroM',g=-13,send={'chiesa':-7});vb=S.t('vibArco','vibB',g=-11,pan=.35,send={'chiesa':-6});arp_=S.t('chitArp','chG',g=-7,pan=-.4,send={'grotta':-9})
cht=S.t('chitarre','pwr5',stem='B',g=0,hum=.005);chl=S.t('chitarreA','pwrM',stem='B',g=0,hum=.004);bdt=S.t('doppia',None,stem='B',g=2,fx=drumbus,send={'stanza':-11},hum=.004);piB=S.t('piattiB',None,stem='B',g=4,send={'stanza':-11});tb=S.t('tromboni','tbn',stem='B',g=-3,pan=.15,send={'grotta':-9});tim=S.t('timpani','timp',stem='B',g=-5,send={'grotta':-10});vS=S.t('celliS','vlcS',stem='B',g=-6,pan=.3,send={'stanza':-9});inc=S.t('incudine',None,stem='B',g=-9,pan=-.35,send={'grotta':-9});led=S.t('solista','lead',stem='B',g=-5,send={'grotta':-9})
T1="G4:1.5 Ab4:.5 G4:1 C5:1 | B4:1.5 G4:.5 D4:2 | Eb4:1.5 F4:.5 B3:2"
HA="Cm Cm Ab G7 Cm Cm Fm G7";HT="Cm G7/B Cm/Eb:2 G7:2 G7 Ab Eb/G Fm6 G7";HB="Fm Cm Db G7 Fm Ab Dm7b5 G7"
def passo(b,n,k=1.):
    riga(bat,b,n,.25,.88*k,cassa='X.....x...X..... X.....x..x....x.',rull='........X....... ........X.....g.',tomB='................ ............x.x.');riga(pia,b,n,.25,.5*k,ride='x...x.x.x...x.x.');riga(fer,b,n,.25,.55*k,fre='............x... ................',inc='................ ....x...........')
def ferr(b,n,h):
    riga(bdt,b,n,.25,.95,cassa='X..x..X...X..x..',rull='....X.......X...',tomB='..............xx');riga(piB,b,n,.25,.65,ho='x...x...x...x...');piB.d(b,.25,.8,crash='X')
    for t,d,a in cyc(h):
        m=bass(a,36);m=m+12 if m<40 else m
        for i,c in enumerate('X..xX.x...X..x..'[:int(d*4)]):
            if c!='.':chl.n(b+t+i*.25,.24,m,.9 if c=='X' else .7);vS.n(b+t+i*.25,.2,m+12 if m<48 else m,.75)
        cht.n(b+t,d*.97,m,.7)
        for q in voic(a,None,55,2):tb.n(b+t,min(d,1.8),q,.75,sw='>')
def basL(b,h,v=.85):basso(bs,b,h,'R:1.5 R:.5:.7 r:.5 R:1 5:.5',v,28)
S.sec('cenere',8,acc=HA);passo(0,8,.95);basL(0,HA);arp(arp_,0,HA,'0 . 2 . 3 . 4 . 3 . 2 . 1 . 2 .',.25,48,67,.5,.9);org.s(0,"C3+G3:8 C3+Ab3:4 B2+G3:4 C3+G3:8 C3+Ab3:4 B2+G3:4",.5);ch_.m(5,"G4:.5 Ab4:.5 G4:2",.6);tr.m(13.5,"D5:.5 C5:.5 B4:1.5",.5);ch_.m(21,"C5:.5 B4:.5 G4:2",.6);pn.s(0,"C2+C3:4 r:4 Ab1+Ab2:4 G1+G2:4 C2+C3:4 r:4 F1+F2:4 G1+G2:4",.55)
ferr(0,8,HA);tim.p(0,.5,.8,48,'X.......'+'........'*2+'x...x.xx');inc.d(0,.25,.7,inc='X')
S.sec('alla deriva',8,acc=HT);passo(0,8);basL(0,HT);tr.m(0,T1,.8);ch_.m(12,"D4:.5 F4:.5 Ab4:.5 G4:.5 F4:.5 D4:.5 B3:1",.65);tr.m(16,"C5:1.5 Bb4:.5 Ab4:1 Eb4:1 | G4:1.5 Ab4:.5 Bb4:2 | Ab4:1.5 G4:.5 F4:1 D4:1 | G4:2 F4:1 B3:1",.8);vc.s(0,"C3:4 B2:4 Eb3:2 D3:2 G2:4 Ab2:4 G2:4 F2:4 G2:4",.55);org.s(0,"Eb3+G3:4 D3+G3:4 Eb3+G3:2 D3+F3:2 D3+F3:4 Eb3+Ab3:4 Eb3+G3:4 D3+Ab3:4 D3+G3:4",.45);arp(arp_,0,HT,'. . 3 . . . 4 . . . 2 . . . 3 .',.25,55,75,.45,.9);pn.s(0,"r:3 C5:.5 G4:.5 | r:3 B4:.5 G4:.5 | r:4 | r:2 D5:.5 B4:.5 G4:1 "*2,.4)
ferr(0,8,HT);led.m(0,T1,.75);led.m(16,"C5:1.5 Bb4:.5 Ab4:1 Eb4:1 | G4:1.5 Ab4:.5 Bb4:2 | Ab4:1.5 G4:.5 F4:1 D4:1 | G4:4",.75);tim.p(28,.25,.8,43,'x...x...x.x.xxxx')
S.sec('faglia',8,acc=HB);passo(0,8,1.05);basL(0,HB,.9);pn.s(0,"F1+F2:1.5 C4+F4+Ab4:.5:.7 r:.5 C4+F4+Ab4:.5:.7 r:1 | C2+C3:1.5 C4+Eb4+G4:.5:.7 r:.5 C4+Eb4+G4:.5:.7 r:1 | Db2+Db3:1.5 Db4+F4+Ab4:.5:.7 r:.5 Db4+F4+Ab4:.5:.7 r:1 | G1+G2:1.5 B3+F4+G4:.5:.7 r:.5 B3+F4+G4:.5:.7 r:1 | F1+F2:1.5 C4+F4+Ab4:.5:.7 r:.5 C4+F4+Ab4:.5:.7 r:1 | Ab1+Ab2:1.5 C4+Eb4+Ab4:.5:.7 r:.5 C4+Eb4+Ab4:.5:.7 r:1 | D2+D3:1.5 C4+F4+Ab4:.5:.7 r:.5 C4+F4+Ab4:.5:.7 r:1 | G1+G2:1.5 B3+F4+G4:.5:.7 r:.5 B3+D4+G4:.5:.7 r:1",.7)
ch_.m(0,"C5:1 Ab4:1 F4:1 Ab4:.5 C5:.5 | Eb5:2 D5:1 C5:1 | Db5:1.5 C5:.5 Ab4:1 F4:1 | B4:2 D5:2 | C5:1 Ab4:1 F4:1 C5:.5 F5:.5 | Eb5:2 C5:1 Ab4:1 | D5:1 C5:1 Ab4:1 F4:1 | G4:4",.8);tr.m(14,"G5:.5 F5:.5 D5:1",.55);vc.s(0,"F2:4 C3:4 Db3:4 G2:4 F2:4 Ab2:4 D3:4 G2:4",.6);ferr(0,8,HB);tim.p(0,.5,.8,41,'X.......')
S.sec('vuoto',8,acc='Cm');riga(bat,0,8,.25,.75,cassa='X.........x.....',side='........x.......');riga(fer,0,8,.25,.45,fre='............x...',triA='....x...........');sub.s(0,"C2:4 r:4 Ab1:4 r:4 C2:4 r:4 G1:4 r:4",.6);vb.s(0,"G4:4 Eb4:4 Ab4:4 C5:4 G4:4 C5:4 B4:4 D4:4",.55);cor.s(0,"C3+G3:8 C3+Ab3:8 C3+G3:8 B2+G3:8",.6);pn.m(0,"G4:.5 Ab4:.5 G4:3 | r:2 C5:2 | r:4 | r:1 B4:1 G4:2 | r:4 | D4:1 Eb4:1 F4:2 | r:4 | B3:4",.55);ch_.m(4,"r:3 Eb4:.5 D4:.5 C4:3 r:1 | r:8 | r:3 G4:.5 F4:.5 Eb4:3 r:1",.5)
chl.s(0,"C3:.4 r:3.1 C3:.4 r:4.1 Ab2:.4 r:3.1 Ab2:.4 r:4.1 C3:.4 r:3.1 C3:.4 r:4.1 G2:.4 r:3.1 G2:.4 r:4.1",.9);riga(bdt,0,8,.25,.9,cassa='X.............x.',tomB='......x...x.....',rull='........X.......');vS.s(0,"C3:.5 "*16+"Ab2:.5 "*16+"C3:.5 "*16+"G2:.5 "*16,.6);tim.p(24,.25,.85,43,'x.......x.......x...x...x.x.xxxx');riga(piB,0,8,.25,.6,china='X...............'+'................')
S.sec('fornace',8,acc=HT);passo(0,8,1.1);basL(0,HT,.95);ch_.m(0,T1,.85);tr.m(0,T1,.6,tr=12);vc.m(0,T1,.7,tr=-12);ch_.m(16,"C5:1.5 Bb4:.5 Ab4:1 Eb5:1 | D5:1.5 Eb5:.5 Bb4:2 | Ab4:1.5 C5:.5 D5:1 F5:1 | G5:2 F5:1 D5:1",.85);tr.s(16,"Eb5:4 Bb4:4 D5:4 B4:4",.6);org.s(0,"C3+Eb3+G3:4 B2+D3+G3:4 Eb3+G3:2 D3+F3:2 B2+D3+G3:4 C3+Eb3+Ab3:4 Bb2+Eb3+G3:4 C3+D3+Ab3:4 B2+D3+G3:4",.6);pn.s(0,"C2+C3:4 B1+B2:4 Eb2+Eb3:2 G1+G2:2 G1+G2:4 Ab1+Ab2:4 G1+G2:4 F1+F2:4 G1+G2:4",.7)
ferr(0,8,HT);tb.m(0,T1,.8,tr=-12);riga(inc,0,8,.25,.75,inc='....X.......X...');led.m(16,"C5:1.5 Bb4:.5 Ab4:1 Eb5:1 | D5:1.5 Eb5:.5 Bb4:2 | Ab4:1.5 C5:.5 D5:1 F5:1 | G5:4",.8);tim.p(28,.25,.85,43,'x.x.x.x.xxxxXXXX')
if __name__=='__main__':
    0 and print(*scontri(S,1.)[:14],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,3.2,lv=-15.5);rapporto(S,R)

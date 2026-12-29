from util import *
S=Song('dilago',132)
bat=S.t('batteria',None,g=3,fx=drumbus,send={'stanza':-11},hum=.004);tam=S.t('tamburi',None,g=1,fx=drumbus,send={'sala':-15});log=S.t('tronchi',None,g=-2,pan=.3,send={'stanza':-10});pia=S.t('piatti',None,g=5,send={'stanza':-12})
def wah(x):
    n=len(x);t=np.arange(n)/SR;return svf(drive(x,5),420+900*(.5+.5*np.sin(2*np.pi*132/60/2*t-1.2)),2.2,'lp')*.9+.35*lp(x,260)
bd=S.t('basso','bas',g=-9,fx=wah,w=.3,hum=.003);mar=S.t('marimba','mar',g=-7,pan=-.3,send={'sala':-13});fg=S.t('fagotto','fg',g=-1,pan=.2,send={'sala':-11},legato=1.05);tu=S.t('tuba','tba',g=-5,send={'sala':-12},legato=1.02)
tb=S.t('tromboni','tbn',g=0,pan=.1,send={'sala':-10},legato=1.05);cht=S.t('chitarre','pwrM',g=-1,hum=.003);cl=S.t('clarinetto','cl',g=-2,pan=-.2,send={'sala':-9},legato=1.04);voc=S.t('voci','voce',g=-6,send={'sala':-6},fx=lambda x:peak(x,900,4))
vb=S.t('vibArco','vibB',g=-10,pan=.35,send={'chiesa':-6});vcS=S.t('celli','vlcS',g=-6,pan=.35,send={'stanza':-10})
ca=S.t('coroB','coroO',stem='B',g=-6,send={'chiesa':-7});chl=S.t('chitarreL','pwr',stem='B',g=-3,hum=.004);vt=S.t('tremoli','vniT',stem='B',g=-8,pan=-.3,send={'sala':-7});vs=S.t('violiniS','vniS',stem='B',g=-5,pan=-.35,send={'sala':-11});dop=S.t('doppia',None,stem='B',g=2,fx=drumbus,hum=.002);xi=S.t('ossa','xil',stem='B',g=-9,pan=.4,send={'sala':-11});oc=S.t('ocarina','oca',stem='B',g=-4,pan=.2,send={'sala':-7});cor=S.t('corni','corno',stem='B',g=-4,pan=-.2,send={'sala':-7},legato=1.03)
# ha perso la forma: battute da 7 e da 9 ottavi dentro le 8, note che scivolano di un quarto di tono
RI=[(0,0),(.5,0),(1,1),(1.5,0),(2.5,3),(3,1),(3.5,0)] # sol
RB=[(0,0),(.5,0),(1,6),(2,5),(2.5,0),(3,3),(3.5,1)]
def melma(b,n,tr=0,v=.88,alt=False):
    for i in range(n):
        R=RB if (i%4==3 or alt and i%2) else RI
        for t,q in R:bd.n(b+i*4+t,.45,31+q+tr,v,det=0);cht.n(b+i*4+t,.4,43+q+tr,v*.92);vcS.n(b+i*4+t,.3,43+q+tr,v*.8)
def tribu(b,n,k=1.,pieno=True):
    riga(tam,b,n,.25,.92*k,tomB='X..X..X...X.X...',tomM='..x..x..x....x..',tomA='............x.xx');riga(log,b,n,.25,.75*k,log1='x.xx.xx.x.xx.x.x',log2='X.....X...X.....')
    if pieno:riga(bat,b,n,.25,.9*k,cassa='X..x..X...X.....',rull='....X.......X...');riga(pia,b,n,.25,.6*k,hh='x...x...x...x...',hc='..x...x...x...x.')
T1="D4:1.5 Eb4:.5 D4:1 G4:1 | F#4:1.5 D4:.5 A3:2 | Bb3:1.5 C4:.5 F#3:2"
def scivola(tr,b,txt,v,t=0,k=1):
    o,_=parse(txt)
    for i,(a,d,ms,vv) in enumerate(o):
        for m in ms:tr.n(b+a*k,d*k*1.05,m+t,v,det=[0,-.35,.25,-.2,.4,-.3,.2,0,-.45,.3][i%10],sw='<>',mel=1)
def furia2(b,n,h):
    riga(dop,b,n,.25,.6,cassa='x.xxx.xxx.xxx.xx')
    for t,d,a in cyc(h):
        m=bass(a,43)
        chl.n(b+t,d*.95,m if m<50 else m-12,.75)
        for q in voic(a,None,62,3):ca.n(b+t,d,q,.7)
    vt.s(b,"D5+Eb5:%g"%(n*4),.55)
S.sec('ribolle',8,acc='Gm');melma(0,8);tribu(0,8);pia.d(0,.25,.8,china='X');tu.s(0,"G1:4 r:4 G1:4 Ab1:4 "*2,.7);mar.s(0,("r:.5 G4:.25 r:.25 D5:.25 r:.25 C#5:.5 r:2 | r:1 Eb5:.25 D5:.25 Bb4:.25 G4:.25 r:2 ")*4,.65);voc.s(8,"r:2 D4:1 C#4:1 | r:2 Eb4:1 D4:1 | r:8 | r:2 D4:1 C#4:1 | r:2 G4:1 F#4:1",.8,glide=-3)
furia2(0,8,"Gm Gm Gm Ab Gm Gm Gm D7");xi.s(0,"G5:.25 D5:.25 C#5:.25 D5:.25 r:3 "*8,.6)
S.sec('contagio',8,acc='Gm');melma(0,8,0,.85);tribu(0,8,.95);scivola(fg,0,T1,.85);scivola(tb,16,T1,.85);scivola(cl,18,T1,.7,12);tu.s(0,"G1:4 F#1:4 Eb2:2 D2:2 D2:4 "*2,.75);vb.s(0,"G4:8 Bb4:4 A4:4 "*2,.5);pia.d(0,.25,.8,crash='X');bat.d(28,.25,.9,rull='x.x.x.x.xXxXXXXX')
furia2(0,8,"Gm D7 Eb:2 D7:2 D7 Gm D7 Eb:2 D7:2 D7");scivola(cor,0,T1,.8);scivola(oc,20,T1,.7,12);vs.s(0,("G4:.25 Bb4:.25 D5:.25 G5:.25 "*4+"F#4:.25 A4:.25 D5:.25 F#5:.25 "*4+"G4:.25 Bb4:.25 Eb5:.25 G5:.25 "*2+"F#4:.25 A4:.25 D5:.25 F#5:.25 "*6)*2,.65)
S.sec('gonfia',8,acc='Gm')
for i,q in enumerate([0,1,3,4,6,7,8,11]):
    b=i*4
    for t,z in((0,0),(.75,0),(1.5,1),(2,0),(2.75,3),(3.25,1)):bd.n(b+t,.6,31+q+z,.88);cht.n(b+t,.5,43+q+z,.85);vcS.n(b+t,.3,43+q+z,.75)
    tb.n(b,3.9,50+q,.6+.04*i,sw='<',det=.3*(-1)**i);tb.n(b,3.9,55+q,.6+.04*i,sw='<');mar.s(b,"G4:.25 A4:.25 Bb4:.25 C#5:.25 D5:.25 C#5:.25 Bb4:.25 A4:.25 "*2,.55+.03*i,tr=q);vt.n(b,4,74+q,.55);vt.n(b,4,75+q,.5);ca.n(b,4,62+q,.65);ca.n(b,4,67+q,.65);xi.s(b,"r:.5 D6:.25 r:.75 D6:.25 r:.75 D6:.25 r:.75 D6:.25 r:.25",.5,tr=q-12)
tribu(0,8,1.);riga(dop,0,8,.25,.6,cassa='xxxxxxxxxxxxxxxx');pia.d(0,.25,.8,china='X');bat.d(28,.25,.95,rull='X.X.X.X.XXXXXXXX')
S.sec('sotto pelle',8,acc='Gm');riga(tam,0,8,.25,.9,tomB='X.....X...X.....',tomM='......x.....x...');riga(log,0,8,.25,.6,log1='..x...x...x..xx.');riga(bat,0,8,.25,.9,cassa='X.........X.....',rull='........X.......');riga(pia,0,8,.25,.5,hc='x.x.x.x.x.x.x.x.')
bd.s(0,"G1:2.5 Ab1:.5 G1:1 | G1:2.5 Bb1:.5 Ab1:1 | G1:2.5 Ab1:.5 G1:1 | F#1:2.5 G1:.5 F#1:1 "*2,.9);cht.s(0,"G2:.4 r:2.1 Ab2:.4 r:.1 G2:.4 r:.6 | G2:.4 r:2.1 Bb2:.4 r:.1 Ab2:.4 r:.6 | G2:.4 r:2.1 Ab2:.4 r:.1 G2:.4 r:.6 | F#2:.4 r:2.1 G2:.4 r:.1 F#2:.4 r:.6 "*2,.9);tu.s(0,"G1:3 r:1 G1:3 r:1 G1:3 r:1 F#1:3 r:1 "*2,.75)
scivola(cl,0,"D5:2 Eb5:2 D5:2 G5:2 F#5:3 D5:1 A4:4 Bb4:3 C5:1 F#4:4 A4:4 D4:4",.75);voc.s(0,"r:2 G4:2 r:2 Ab4:2 r:2 G4:2 r:2 F#4:2 "*2,.75,glide=4);vb.s(0,"D4+G4:8 D4+G4:4 C4+F#4:4 "*2,.5)
furia2(0,8,"Gm Ab Gm D7 Gm Ab Gm D7");scivola(cor,0,"D4:2 Eb4:2 D4:2 G4:2 F#4:3 D4:1 A3:4 Bb3:3 C4:1 F#3:4 A3:4 D4:4",.8)
S.sec('dilaga',8,acc='Gm');melma(0,8,0,.95,True);tribu(0,8,1.08);pia.d(0,.25,.85,crash='X');pia.d(16,.25,.85,china='X');scivola(tb,0,T1,.9);scivola(fg,4,T1,.8,-12);scivola(cl,8,T1,.75,12);scivola(tb,16,"Eb4:1.5 E4:.5 Eb4:1 Ab4:1 | G4:1.5 Eb4:.5 Bb3:2 | B3:1.5 C#4:.5 G3:2",.9);tu.s(0,"G1:8 Ab1:4 G1:4 Ab1:8 A1:4 D2:4",.75);mar.s(0,"G4:.25 Bb4:.25 D5:.25 Bb4:.25 C#5:.25 Bb4:.25 D5:.25 Bb4:.25 "*8+"Ab4:.25 B4:.25 Eb5:.25 B4:.25 D5:.25 B4:.25 Eb5:.25 B4:.25 "*8,.6);bat.d(28,.25,.95,rull='X.xXX.xXX.xXXXXX')
furia2(0,8,"Gm Gm Gm D7 Abm Abm Abm D7");vs.s(0,"D5:.5 D5:.5 G5:.5 G5:.5 F#5:.5 F#5:.5 D5:.5 D5:.5 "*4+"Eb5:.5 Eb5:.5 Ab5:.5 Ab5:.5 G5:.5 G5:.5 Eb5:.5 Eb5:.5 "*4,.75);scivola(oc,0,T1,.7,12)
if __name__=='__main__':
    '-b' in __import__('sys').argv and bilancia(S);R=esci(S,2.6,lv=-13.5);rapporto(S,R)

from util import *
S=Song('robigo',104)
r=random=None
tel=S.t('telaio',None,g=0,send={'grotta':-14},w=.7,fx=lambda x:peak(x,90,2))
dar=S.t('darbuka',None,g=-8,pan=.3,send={'stanza':-8,'grotta':-20})
sha=S.t('sonagli',None,g=-19,pan=-.45,send={'stanza':-10})
bas=S.t('basso','bpz',g=-9,fx=lambda x:peak(shelf(sat(x*1.3,1.8),75,-4,False)+.4*drive(bp(x,200,2500),5),120,2),w=.4,legato=.9)
dan=S.t('corde','dan',g=-7,pan=-.32,send={'grotta':-13},hum=.004)
stk=S.t('corde2','strum',g=-11,pan=.42,send={'grotta':-14},hum=.008)
arm=S.t('armonica','arm',g=1,send={'grotta':-9},pan=.05,fx=lambda x:peak(hp(x,250),1800,2),legato=.97)
vl=S.t('violino','vln',g=-1,pan=-.2,send={'grotta':-9},legato=1.04)
vc=S.t('celli','vlc',g=-9,pan=.25,send={'grotta':-10},legato=1.05)
va=S.t('viole','vle',g=-13,pan=-.1,send={'grotta':-9})
bor=S.t('bordone','arco',g=-13,send={'grotta':-14},legato=1.02,fx=lambda x:hp(x,45))
cor=S.t('coro','coroM',g=-13,send={'chiesa':-8})
oca=S.t('ocarina','oca',g=-6,pan=.25,send={'chiesa':-7})
oss=S.t('ossa','xil',g=-11,pan=-.3,send={'grotta':-12})
cla=S.t('clave',None,g=-15,pan=.4,send={'grotta':-10})
gon=S.t('gong',None,g=-13,send={'grotta':-14})
# gruppo B: la battaglia
bat=S.t('batteria',None,stem='B',g=3,fx=drumbus,send={'stanza':-13},hum=.003)
pia=S.t('piatti',None,stem='B',g=-5,send={'stanza':-14})
cht=S.t('chitarre','pwrM',stem='B',g=-1,hum=.004)
chl=S.t('chitarreL','pwr',stem='B',g=-4,hum=.004)
bd=S.t('bassoD','bas',stem='B',g=-8,fx=lambda x:hp(.5*x+.45*drive(x,7),55),w=.2)
spi=S.t('arcate','vlcS',stem='B',g=-5,pan=.3,send={'stanza':-10})
spv=S.t('arcateV','vniS',stem='B',g=-5,pan=-.35,send={'stanza':-9})
ott=S.t('ottoni','tbn',stem='B',g=-4,send={'grotta':-12})
O1="D4:.25 r:.25 A4:.25 r:.25 Bb4:.25:.9 A4:.25:.8 r:.25 F#4:.25 r:.25 G4:.25:.9 F#4:.25:.8 r:.25 Eb4:.5 D4:.5:.8"
O2="D4:.25 r:.25 A4:.25 r:.25 Bb4:.25:.9 A4:.25:.8 r:.25 C5:.25 r:.25 Bb4:.25:.9 G4:.25:.8 r:.25 F#4:.25 Eb4:.25:.8 D4:.25 C4:.25:.8"
O3="Eb4:.25 r:.25 Bb4:.25 r:.25 C5:.25:.9 Bb4:.25:.8 r:.25 G4:.25 r:.25 Ab4:.25:.9 G4:.25:.8 r:.25 F4:.5 Eb4:.5:.8"
def groove(b,n,k=1.):
    riga(tel,b,n,.25,.85*k,telB='X.....x.....x... X.....x...x.x.g.')
    riga(dar,b,n,.25,.7*k,dar1='..............x. ..............x.',dar3='...g..x..x....g. ...g..x..x..g...',dar4='....X.......X... ....X.......X.gg',dar2='.g.....g..g..... .g.....g..g..g.g')
    riga(sha,b,n,.25,.6*k,shD='x.g.x.g.x.g.x.g.',shU='..o...o...o...o.')
def linea(b,n,v=.8,mib=-1):
    L=["D2:.75 D2:.75:.8 A2:.5 D2:.75 D2:.75:.8 Eb2:.5","D2:.75 D2:.75:.8 A2:.5 D2:.75 C2:.75 A1:.5","D2:.75 D2:.75:.8 A2:.5 D2:.75 F2:.75 Eb2:.5","D2:.75 C2:.75 A1:.5 Eb2:.75:1.1 Eb2:.25:.7 D2:.5 r:.5"]
    for i in range(n):bas.s(b+i*4,"Eb2:.75 Eb2:.75:.8 Bb2:.5 Eb2:.75 Eb2:.75:.8 D2:.5" if i==mib else L[i%4],v)
def ostin(b,n,v=.62,mib=-1):
    for i in range(n):dan.s(b+i*4,O3 if i==mib else O2 if i%4==3 else O1,v)
def rock(b,n,fill=True,k=1.,acc=True):
    riga(bat,b,n,.25,.9*k,cassa='X.....x...X..... X.....x...X...x.',rull='....X.......X... ....X.......X..g')
    riga(pia,b,n,.25,.6*k,hh='x.x.x.x.x.x.x.x.')
    if acc:pia.d(b,.25,.8,crash='X')
    if fill:bat.d(b+n*4-2,.25,.85,rull='x.xxX.xx'[:8],tomM='....x...',tomB='......xx')
def mute(b,n,v=.8):
    for i in range(n):
        R=[38,38,39,38][i%4]
        for j,c in enumerate('X..x..X.x..x..X.'):
            if c!='.':cht.n(b+i*4+j*.25,.22,38 if j<12 else(39 if i%2==0 else 36),v*(1 if c=='X' else .75))
def spicc(b,n,v=.7):
    for i in range(n):
        for j,m in enumerate([50,50,57,50,58,50,57,54,55,50,54,50,51,50,50,48]):
            spi.n(b+i*4+j*.25,.22,m,v*(1.15 if j in(0,3,6,8,11,14) else .75))
TH="A4:1.5 Bb4:.5 A4:1 D5:1 | C5:1.5 A4:.5 F#4:2 | G4:1.5 F#4:.25 G4:.25 Eb4:2"
KEY='D5'
# 1. sabbia: il passo, la corda pizzicata, richiami lontani
S.sec('sabbia',8,acc='D');groove(0,8,.92);linea(0,8,.75,6);ostin(0,8,.62,6)
bor.s(0,"D2:16 D2:8 Eb2:4 D2:4",.45);arm.s(6,"A4:.5 Bb4:.5 A4:1.5",.45);arm.s(14,"D5:.75 C5:.75 A4:2.5",.5,sw='>');stk.s(16,"D4+A4:.5 r:1 D4+A4:.5 r:2 | r:4 | Eb4+Bb4:.5 r:1 Eb4+Bb4:.5 r:2 | D4+A4:.5",.5)
vl.s(22,"A4:1 Bb4:.5 C5:.5 D5:3 r:1 Eb5:1 D5:2",.42);gon.d(0,.25,.5,gongP='x')
rock(0,8);mute(0,8);spicc(4*4,4);ott.s(0,"D3+A3:3:.8 r:13 D3+A3:3 r:5 Eb3+Bb3:3 r:1 D3+A3:3",.7,sw='>')
for i in range(8):bd.s(i*4,"Eb2:.7 r:.05 Eb2:.7 r:.05 Eb2:.45 r:.05 Eb2:.7 r:.05 Eb2:.7 r:.05 D2:.45" if i==6 and S.cur!="fame" else "D2:.7 r:.05 D2:.7 r:.05 D2:.45 r:.05 D2:.7 r:.05 D2:.7 r:.05 Eb2:.45" if i%2==0 else "D2:.7 r:.05 D2:.7 r:.05 D2:.45 r:.05 D2:.7 r:.05 C2:.7 r:.05 A1:.45",.8)
# 2. fame: il richiamo nell'armonica. dieci note, l'ultima non arriva
S.sec('fame',8,acc='D');groove(0,8);linea(0,8);ostin(0,8,.45)
arm.s(0,TH,.82);arm.s(16,"A4:1.5 Bb4:.5 A4:1 D5:1 | Eb5:1.5 D5:.5 C5:1 A4:1 | Bb4:1 A4:.5 G4:.5 F#4:1 Eb4:1",.85);vl.s(12,"D4:1 F#4:.5 G4:.5 A4:1 Bb4:.5 A4:.5",.6);vl.s(28,"D5:1 C5:.5 Bb4:.5 A4:.5 G4:.5 F#4:.5 Eb4:.5",.62)
vc.s(0,"D3:4 C3:4 Bb2:4 A2:4 D3:4 C3:4 G2:4 A2:4",.5);va.s(0,"F#3+A3:4 F#3+A3:4 G3+Bb3:4 F#3+A3:4 F#3+A3:4 Eb3+G3:4 G3+Bb3:4 F#3+C4:4",.45)
rock(0,8);mute(0,8);spicc(0,8,.6);ott.s(0,"D3+A3:1.5 r:14.5 D3+A3:1.5 r:6.5 G3+D3:3 r:1 A2+Eb3:3",.65,sw='>');spv.s(16,("D5:.25 D5:.25:.7 Eb5:.25:.8 D5:.25:.7 "*4+"C5:.25 C5:.25:.7 D5:.25:.8 C5:.25:.7 "*4+"Bb4:.25 Bb4:.25:.7 C5:.25:.8 Bb4:.25:.7 "*4+"A4:.25 A4:.25:.7 Bb4:.25:.8 A4:.25:.7 "*4),.55)
for i in range(8):bd.s(i*4,"Eb2:.7 r:.05 Eb2:.7 r:.05 Eb2:.45 r:.05 Eb2:.7 r:.05 Eb2:.7 r:.05 D2:.45" if i==6 and S.cur!="fame" else "D2:.7 r:.05 D2:.7 r:.05 D2:.45 r:.05 D2:.7 r:.05 C2:.7 r:.05 Eb2:.45",.8)
# 3. miraggio: si apre su altri accordi, canta il violino
HM="Gm Eb/G Cm D7 Gm Eb Cm D7b9"
S.sec('miraggio',8,acc=HM);groove(0,8,.9)
vl.s(0,"D5:1.5 C5:.5 Bb4:1 G4:1 | Bb4:1.5 C5:.5 Eb5:2 | D5:1 C5:.5 Bb4:.5 A4:.5 G4:1.5 | F#4:2 A4:1 C5:1 | D5:1.5 Eb5:.5 D5:1 G5:1 | F5:1 Eb5:.5 D5:.5 Bb4:2 | C5:1 D5:.5 Eb5:.5 C5:1 G4:1 | F#4:3 r:1",.75,sw='<>')
basso(bas,0,HM,'R:.75 R:.75:.8 5:.5 R:.75 5:.75 8:.5:.8',.78,33);arp(dan,0,HM,'0 . 2 . 3 2 . 4 . 3 2 . 1 . 2 .',.25,60,82,.5);pads(vc,0,HM,.45,52,2);pads(va,0,HM,.42,62,2)
arp(stk,0,HM,'. . . . 2 . . . . . . . 3 . 1 .',.25,58,80,.5)
rock(0,8);basso(bd,0,HM,'R:.75 R:.75 R:.5 R:.75 R:.75 5:.5',.8,33)
for t,d,a in cyc(HM):
    m=bass(a if '/' not in a else 'Eb',38)
    chl.n(t,1.4,m,.8);chl.n(t+1.5,1.4,m,.7);chl.n(t+3,.9,m,.75)
arp(spi,0,HM,'0 2 1 2 3 2 1 2',.25,48,68,.6);pads(ott,16,"Gm Eb Cm D7",.5,55,3)
# 4. ossa: quasi vuoto. legnetti, un fischio, voci sotto la sabbia
S.sec('ossa',8,acc='D');riga(tel,0,8,.25,.8,telB='X.............g. ......x.....x...');riga(dar,0,8,.25,.55,dar2='......x..g..x... ..g...x..g..x.gg',dar3='............... . .............x..')
riga(cla,0,8,.25,.6,clav='x..x..x...x.x...');riga(sha,0,8,.25,.45,shL='....x.......x...')
cor.s(0,"D3+A3:16 Eb3+Bb3:8 D3+A3:8",.6);bor.s(0,"D2:16 Eb2:8 D2:8",.6)
oca.s(2,"D5:.5 Eb5:.5 F#5:1.5 r:.5 A5:.5 Bb5:.25 A5:.25 F#5:3",.6);oca.s(16,"r:2 A5:.75 G5:.25 F#5:1 G5:.5 F#5:.5 Eb5:3 r:2 D5:3",.6,sw='<>')
oss.s(8,"D5:.25 r:.5 D5:.25 r:.5 A4:.25 r:.75 Bb4:.25 A4:.25 r:1 "*2,.55);oss.s(24,"D5:.25 r:.5 C5:.25 r:.5 A4:.25 r:.75 Bb4:.25 A4:.25 F#4:.25 r:.75",.5)
bas.s(0,"D2:3 r:5 D2:1.5 Eb2:1.5 D2:5 D2:3 r:1 Eb2:3 r:1 D2:1.5 C2:1.5 A1:1 D2:3",.7)
riga(bat,0,6,.25,.8,cassa='X.......x.......',tomB='......x.....x.x. ......x...x.x...');bat.d(24,.25,.85,rull='g.g.g.g.x.x.x.x. x.x.xxxxXxXxXxXx',cassa='X...X...X...X... X...X...X...X...');pia.d(0,.25,.7,china='X');pia.d(24,.25,.7,piaS='x')
spi.s(0,"D3:.25 r:.25 "*32,.5);spi.s(16,"Eb3:.25 r:.25 "*16+"D3:.25:1.1 D3:.25:.8 "*16,.6);ott.s(0,"D2+D3:4 r:4 D2+D3:4 r:4 Eb2+Eb3:4 r:4 D2+D3:4 F#3+D3:4",.6,sw='>')
# 5. giro: il richiamo rincorre se' stesso in canone, perso nel suo giro
S.sec('giro',8,acc='D');groove(0,8,1.05);linea(0,8,.85,6);ostin(0,8,.5,6)
arm.s(0,TH,.85);vl.s(4,TH,.62,tr=12);vc.s(8,TH,.72,tr=-12);arm.s(16,TH,.8,tr=0);vl.s(20,TH,.66,tr=12);vc.s(24,"A3:1.5 Bb3:.5 A3:1 D4:1 | C4:1 A3:1 F#3:1 Eb3:1",.75)
arm.s(28,"D5:1 C5:.5 Bb4:.5 A4:.5 G4:.5 F#4:.5 Eb4:.5",.8);va.s(0,"D4+F#4:24 Eb4+G4:4 D4+F#4:4",.4)
rock(0,8,k=1.05);mute(0,8,.9);spicc(0,8,.75);ott.s(0,"D3+A3+D4:3 r:13 D3+A3+D4:3 r:5 Eb3+Bb3:3 r:1 D3+A3:3",.75,sw='>');chl.s(0,"D2:3.8 D2:3.8 Eb2:3.8 D2:3.8 "*2,.55)
for i in range(8):bd.s(i*4,"Eb2:.7 r:.05 Eb2:.7 r:.05 Eb2:.45 r:.05 Eb2:.7 r:.05 Eb2:.7 r:.05 D2:.45" if i==6 and S.cur!="fame" else "D2:.7 r:.05 D2:.7 r:.05 D2:.45 r:.05 D2:.7 r:.05 C2:.7 r:.05 Eb2:.45",.85)
if __name__=='__main__':
    0 and print(*scontri(S)[:40],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,3.,lv=-15.5);rapporto(S,R)

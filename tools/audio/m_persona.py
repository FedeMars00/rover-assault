from util import *
S=Song('persona',120)
mar=S.t('marimba','mar',g=-5,pan=-.25,send={'stanza':-10,'sala':-17},hum=.005);bal=S.t('balafon','bal',g=-5,pan=.35,send={'stanza':-9,'sala':-18},hum=.006)
kal=S.t('kalimba','kal',g=-6,pan=.1,send={'sala':-12});log=S.t('tronchi',None,g=0,pan=.1,send={'stanza':-10});con=S.t('conga',None,g=-3,pan=-.3,send={'stanza':-9});sha=S.t('semi',None,g=0,pan=.45,send={'stanza':-9});cla=S.t('mani',None,g=2,pan=-.1,send={'stanza':-6,'sala':-16})
fgS=S.t('fagottoS','fgS',g=0,pan=.15,send={'stanza':-9});fg=S.t('fagotto','fg',g=0,pan=.15,send={'stanza':-9,'sala':-16},legato=.95);cl=S.t('clarinetto','cl',g=0,pan=-.2,send={'stanza':-9,'sala':-14},legato=.93);oca=S.t('ocarina','oca',g=-3,pan=.3,send={'sala':-7});fb=S.t('flBasso','fldB',g=-5,pan=-.35,send={'sala':-8});fl=S.t('flauto','fl',g=-2,pan=.2,send={'sala':-9})
bs=S.t('basso','bpz',g=-9,fx=lambda x:peak(shelf(sat(x*1.3,1.8),75,-4,False)+.4*drive(bp(x,200,2500),5),120,2),w=.4,legato=.8);did=S.t('didge',None,g=-8,send={'sala':-14});voc=S.t('voci','voce',g=-9,send={'sala':-7},fx=lambda x:peak(x,900,4))
bat=S.t('batteria',None,stem='B',g=3,fx=drumbus,send={'stanza':-11},hum=.003);pia=S.t('piatti',None,stem='B',g=8,send={'stanza':-12});tam=S.t('tamburi',None,stem='B',g=2,fx=drumbus,send={'sala':-15});bd=S.t('bassoD','bas',stem='B',g=-7,fx=lambda x:hp(.5*x+.45*drive(x,6),55),w=.2)
cht=S.t('chitarre','pwrM',stem='B',g=-2,hum=.003);tb=S.t('tromboni','tbnS',stem='B',g=-3,pan=.2,send={'sala':-10});tu=S.t('tuba','tbaS',stem='B',g=-4,send={'stanza':-10});vS=S.t('violiniS','vniS',stem='B',g=-4,pan=-.35,send={'sala':-11});coB=S.t('coroB','coroO',stem='B',g=-8,send={'sala':-6});tbL=S.t('trombLunghi','tbn',stem='B',g=-3,pan=.15,send={'sala':-9})
# le maschere: sol minore con il tritono che ammicca. il richiamo diventa una filastrocca che inciampa
T1="D5:1.5 Eb5:.5 D5:1 G5:1 | F#5:1.5 D5:.5 A4:2 | Bb4:1.5 C5:.5 F#4:2"
TP="D5:.5 r:.5 D5:.25 Eb5:.25 D5:.5 r:.5 G5:.5 r:1 | F#5:.5 r:.5 F#5:.25 D5:.25 A4:.5 r:2 | Bb4:.5 r:.5 Bb4:.25 C5:.25 Bb4:.5 F#4:.5 r:1.5"
HA="Gm Gm Eb D7 Gm Gm Cm D7";HF="Gm D7 Eb:2 D7:2 D7 Gm D7 Cm:2 D7:2 D7";HB="Cm Gm A7 D7 Cm Gm Eb D7"
M1="G3 . D4 G4 . Bb4 . D4 G4 . F#4 . D4 . C#4 D4";M2="Eb3 . Bb3 Eb4 . G4 . Bb3 Eb4 . D4 . Bb3 . A3 Bb3";M3="D3 . A3 D4 . F#4 . A3 C4 . D4 . A3 . F#3 A3";M4="C3 . G3 C4 . Eb4 . G3 C4 . B3 . G3 . F#3 G3";M5="A3 . E4 G4 . C#4 . E4 G4 . F4 . E4 . C#4 E4"
MM={'Gm':M1,'Eb':M2,'D7':M3,'Cm':M4,'A7':M5}
def mariba(b,h,v=.7,tr=0):
    for t,d,a in cyc(h):
        for i,w in enumerate(MM[a].split()):
            if w!='.' and i*.25<d:mar.n(b+t+i*.25,.3,midi(w)+tr,v*(1.15 if i in(0,3,6,10,12) else .8))
def ritmo(b,n,k=1.):
    riga(log,b,n,.25,.8*k,log1='..x...x...x..x..',log2='x.......x.......');riga(con,b,n,.25,.75*k,con='x..x..x.....x.x.',conM='.g..g..g.gg.....',qui='.........xx....g',tum='........X.......')
    riga(sha,b,n,.25,.6*k,shL='x.xxx.xxx.xxx.xx');riga(cla,b,n,.25,.75*k,clap='....x.......x...' )
def pulsa(b,h,v=.8):basso(bs,b,h,'R:.75 R:.75 8:.5 r:.5 R:.5 5:.5 i-1:.5',v,31)
def guerra(b,h,n,acc=True):
    riga(bat,b,n,.25,.9,cassa='X..x..X...X.....',rull='....X.......X..g');riga(tam,b,n,.25,.85,tomB='x..x..x.........',tomM='..........x.x...',tomA='..............xx');riga(pia,b,n,.25,.6,hc='x.x.x.x.x.x.x.x.');
    if acc:pia.d(b,.25,.75,crash='X')
    basso(bd,b,h,'R:.75 R:.75 8:.5 r:.5 R:.5 5:.5 i-1:.5',.8,31);basso(tu,b,h,'R:.75 r:.75 R:.5 r:1 5:.5 r:.5',.8,31)
    for t,d,a in cyc(h):
        for i,c in enumerate('X..x..X.........'):
            if c!='.':
                for m in voic(a,None,57,3):tb.n(b+t+i*.25,.2,m,.7 if c=='x' else .85)
        for i,c in enumerate('X..x..X...x.x...'):
            if c!='.':cht.n(b+t+i*.25,.22,(lambda q:q if q>=40 else q+12)(bass(a,36)),.75)
S.sec('radura',8,acc=HA);ritmo(0,8,.9);mariba(0,HA);pulsa(0,HA,.7);oca.m(6,"D5:.25 Eb5:.25 D5:.5 G5:1",.5);oca.m(14,"F#5:.5 A5:.5 F#5:.25 D5:.75",.5);fgS.s(16,"G2:.5 r:.25 G2:.25 Bb2:.5 r:.5 D3:.5 C#3:.5 D3:.5 r:.5 | G2:.5 r:.25 G2:.25 F2:.5 r:.5 E2:.5 Eb2:.5 D2:.5 r:.5 | C3:.5 r:.25 C3:.25 Eb3:.5 r:.5 G3:.5 F#3:.5 G3:.5 r:.5 | D3:.5 C3:.5 A2:.5 F#2:.5 D2:1 r:1",.75)
bal.m(16,"r:1 D5:.25 r:.25 D5:.25 Eb5:.25 r:.5 G5:.25 r:1.25 "*2+"r:1 Eb5:.25 r:.25 Eb5:.25 G5:.25 r:.5 C5:.25 r:1.25 | r:1 D5:.25 r:.25 C5:.25 A4:.25 r:.5 F#4:.25 r:1.25",.55);guerra(0,HA,8);voc.s(28,"D4:.5:.8 r:.5 D4:.5:.9 r:2.5",.8)
S.sec('filastrocca',8,acc=HF);ritmo(0,8);mariba(0,HF,.55);pulsa(0,HF)
fgS.m(0,TP,.85,tr=-12);cl.m(12,"D5:.5 C5:.25 A4:.25 F#4:.5 A4:.5 D5:1",.6);bal.m(0,TP,.6);cl.m(16,T1,.8);fl.m(28,"D6:.25 C6:.25 A5:.25 F#5:.25 D5:.5 F#5:.5 A5:.5 C6:.5",.55);fgS.s(16,"G2:.5 r:.5 Bb2:.5 r:.5 D3:.5 r:1.5 | F#2:.5 r:.5 A2:.5 r:.5 D3:.5 r:1.5 | C3:.5 r:.5 Eb3:.5 r:.5 G2:.5 r:1.5",.7);voc.s(3,"D4:.5 r:7.5 D4:.5 r:3.5 G4:.25 r:.25 F#4:.5",.75)
guerra(0,HF,8);vS.m(16,"D5:.5 D5:.5 D5:.5 Eb5:.5 D5:.5 D5:.5 G5:.5 G5:.5 F#5:.5 F#5:.5 F#5:.5 D5:.5 A4:.5 A4:.5 A4:.5 A4:.5 Bb4:.5 Bb4:.5 Bb4:.5 C5:.5 F#4:.5 F#4:.5 F#4:.5 F#4:.5 A4:.5 C5:.5 D5:.5 F#5:.5 A5:1",.75)
S.sec('rincorsa',8,acc=HB);ritmo(0,8,1.05);mariba(0,HB,.68);pulsa(0,HB,.85)
cl.m(0,"G4:.5 C5:.5 Eb5:.5 G5:.5 F5:.5 Eb5:.5 D5:.5 C5:.5 | D5:1 Bb4:.5 G4:.5 r:2 | G4:.5 A4:.5 C#5:.5 E5:.5 G5:.5 F5:.5 E5:.5 C#5:.5 | D5:1 F#5:.5 A5:.5 r:2 | G4:.5 C5:.5 Eb5:.5 G5:.5 C6:.5 Bb5:.5 Ab5:.5 G5:.5 | Bb5:1 G5:.5 D5:.5 r:2 | G5:.5 F5:.5 Eb5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 | F#4:1 A4:.5 C5:.5 D5:1 r:1",.78)
fg.m(6,"Bb3:.5 A3:.5 G3:.5 D3:.5",.75);fg.m(14,"D3:.5 F#3:.5 A3:.5 C4:.5",.75);fg.m(22,"D4:.5 C#4:.5 D4:.5 G3:.5",.75);fl.m(0,"C6:.25 r:.75 C6:.25 r:.75 Eb6:.5 D6:.5 C6:.5 r:.5 "*1,.45);bal.s(0,"r:.5 G4:.25 r:.25 C5:.25 r:.75 "*2+"r:.5 G4:.25 r:.25 D5:.25 r:.75 "*2+"r:.5 G4:.25 r:.25 E5:.25 r:.75 "*2+"r:.5 F#4:.25 r:.25 C5:.25 r:.75 "*2,.55)
guerra(0,HB,8);tbL.s(16,"C4:3 Eb4:1 D4:4 G3:3 Bb3:1 F#3:4",.8);coB.s(0,"C4+G4:4 D4+G4:4 C#4+G4:4 D4+F#4:4 C4+G4:4 D4+G4:4 Eb4+G4:4 D4+F#4:4",.6)
S.sec('maschere',8,acc='Gm');riga(log,0,8,.25,.75,log1='x..x..x.........',log2='..........x..x..');riga(cla,0,8,.25,.7,clap='....x..x....x...');riga(sha,0,8,.25,.5,shL='x...x...x...x...',vsl='................'+'............x...');did.d(0,.25,.01,log2='g')
fb.s(0,"G2:3 r:1 G2:3 r:1 Ab2:3 r:1 G2:3 r:1 "*2,.6);voc.s(0,"r:2 D4:.5 r:.5 D4:.5 r:.5 | r:2 C#4:.5 r:.5 D4:.5 r:.5 | r:2 Eb4:.5 r:.5 Eb4:.5 r:.5 | r:2 D4:.25 r:.25 C#4:.25 r:.25 D4:.5 r:.5 "*2,.8);fgS.s(0,"r:1 G2:.5 r:.5 r:2 | r:1 G2:.5 r:.5 r:2 | r:1 Ab2:.5 r:.5 r:2 | r:1 G2:.5 r:.5 r:2 "*2,.8)
oca.m(8,"D5:1 Eb5:.5 D5:.5 C#5:1 D5:1 | r:4 | G5:1 F#5:.5 G5:.5 D5:2 | r:4 | Eb5:1 D5:.5 C#5:.5 D5:2",.6);kal.s(0,"r:.5 G4:.25 r:.25 Bb4:.25 r:.25 C#5:.25 r:.25 D5:.25 r:1.75 "*8,.5)
riga(tam,0,8,.25,.85,tomB='X..x..x...X..x..',tomM='....x.....x...x.');riga(bat,0,8,.25,.8,cassa='X.......X.......',side='....x..x....x...');riga(pia,0,8,.25,.55,hc='x...x...x...x...');bd.s(0,"G1:1.5 G1:1.5 r:1 | G1:1.5 G1:1.5 r:1 | Ab1:1.5 Ab1:1.5 r:1 | G1:1.5 G1:1.5 r:1 "*2,.8,tr=12);tbL.s(0,"r:4 r:4 Ab3+Eb4:3 r:1 G3+D4:3 r:1 "*2,.7,sw='>');bat.d(28,.25,.9,rull='x.x.x.x.xxxxXXXX')
S.sec('danza',8,acc=HF);ritmo(0,8,1.1);mariba(0,HF,.72);pulsa(0,HF,.88);cl.m(0,T1,.85);fg.m(2,T1,.7,tr=-12);oca.m(12,"F#5:.5 A5:.5 C6:.5 A5:.5 F#5:.5 D5:.5 F#5:1",.55);fl.m(16,T1,.7);cl.m(18,T1,.7,tr=-12);bal.m(16,TP,.65);voc.s(0,"r:3 D4:.5 r:.5 "*8,.7);fgS.s(28,"D3:.5 C3:.5 A2:.5 F#2:.5 D2:1 r:1",.85)
guerra(0,HF,8);tbL.m(0,T1,.85,tr=-12);coB.s(0,"D4+G4:4 D4+F#4:4 Eb4+G4:2 D4+F#4:6 D4+G4:4 D4+F#4:4 C4+G4:2 D4+F#4:6",.7);vS.s(0,("G5:.25 G5:.25:.7 D5:.25 D5:.25:.7 "*4+"F#5:.25 F#5:.25:.7 D5:.25 D5:.25:.7 "*4+"G5:.25 G5:.25:.7 Eb5:.25 Eb5:.25:.7 "*2+"F#5:.25 F#5:.25:.7 D5:.25 D5:.25:.7 "*6)*2,.62)
if __name__=='__main__':
    0 and print(*scontri(S,1.)[:14],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,2.4,lv=-15.5);rapporto(S,R)

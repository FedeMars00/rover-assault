from util import *
S=Song('fameterna',138)
bat=S.t('batteria',None,g=4,fx=drumbus,send={'stanza':-11},hum=.003)
pia=S.t('piatti',None,g=2,send={'stanza':-13})
tim=S.t('timpani','timp',g=-4,send={'sala':-10})
bd=S.t('basso','bas',g=-6,fx=lambda x:hp(.5*x+.5*sat(x,1.2),50),w=.2,hum=.003)
cht=S.t('chitarre','pwrM',g=2,hum=.003)
chl=S.t('chitarreL','pwr',g=-3,hum=.003)
vcs=S.t('arcate','vlcS',g=-5,pan=.35,send={'stanza':-9},hum=.004)
cbs=S.t('contrab','cbS',g=-8,pan=.1,send={'stanza':-10},hum=.004)
tb=S.t('tromboni','tbn',g=0,pan=.12,send={'sala':-10},legato=.96)
tu=S.t('tuba','tba',g=-5,send={'sala':-12},legato=.95)
co=S.t('corni','corno',g=-4,pan=-.25,send={'sala':-8},legato=1.)
vio=S.t('violini','vniS',g=-3,pan=-.35,send={'sala':-11},hum=.004)
xi=S.t('ossa','xil',g=-9,pan=-.45,send={'grotta':-10})
cor=S.t('coroO','coroO',g=-6,send={'chiesa':-8})
sta=S.t('ruggine',None,g=-9,pan=.45,send={'grotta':-12})
# furia (gruppo B)
ca=S.t('coroA','coroA',stem='B',g=-9,send={'chiesa':-7})
vt=S.t('tremoli','vniT',stem='B',g=-6,pan=-.3,send={'sala':-7})
inc=S.t('incudine',None,stem='B',g=-6,pan=.3,send={'grotta':-12})
dop=S.t('doppia',None,stem='B',g=0,fx=drumbus,hum=.002)
led=S.t('solista','lead',stem='B',g=0,send={'sala':-9})
arm=S.t('armonica','arm',stem='B',g=-3,send={'grotta':-8},fx=lambda x:hp(x,300))
# il morso: un disegno che cresce di due note a battuta, si riempie, ricomincia. fame che non finisce
MO=[38,38,39,38,42,39,45,44]
def morso(b,rip,tr=0,v=.88):
    for r in range(rip):
        for i in range(4):
            n=2*(i+1)
            for j in range(8):
                t=b+r*16+i*4+j*.5
                if j<n:
                    m=MO[j]+tr;ac=1.1 if j in(0,3,6) else .85
                    cht.n(t,.42,m,v*ac);bd.n(t,.42,m,v*ac);vcs.n(t,.3,m+12,v*ac*.9);cbs.n(t,.3,m,v*ac*.8)
                else:
                    if j==n:chl.n(t,(8-n)*.5*.95,MO[0]+tr if n<8 else 38,v*.8)if False else None
def pieno(b,n,k=1.,ride=False):
    riga(bat,b,n,.25,.92*k,cassa='X...x.x...X.x...',rull='....X.......X...');riga(pia,b,n,.25,.6*k,**({'ride':'x.x.x.x.x.x.x.x.'} if ride else {'ho':'x...x...x...x...','hc':'..x...x...x...x.'}))
def stacco(b,c='tomB'):bat.d(b,.25,.95,rull='X.xXX.xX',tomA='.x......',tomM='..x..x..',tomB='.....xX.');
# 1. morde
S.sec('morde',8,acc='D');morso(0,2)
for r in range(2):
    b=r*16
    bat.d(b,.25,.95,cassa='X...X........... X...X.X.X....... X...X.X.X...X... X.X.X.X.X.X.X.X.',rull='....X........... ....X.......X... ....X.......X... ....X...X...XxXX');bat.d(b,.25,.8,tomM='..........x.x... ................ ................ ................',tomB='............x.x. ..............X. ..............x. ................')
    pia.d(b,.25,.8,crash='X............... ................ ................ ................',hc='x.x.x........... x.x.x.x.x.x..... x.x.x.x.x.x.x.x. x.x.x.x.x.x.x.x.');tim.p(b,.25,.85,50,'X............... X............... X............... X.......X.x.X.xx');sta.d(b,.25,.6,fre='........x.......  ............x... ..............x. ................')
tu.s(0,"D2:2 r:14 D2:2 r:6 D2:3 r:1 D2:2 Eb2:2",.8);co.m(0,"r:1 r:15 r:4 A3:1.5 Bb3:.5 A3:1 D4:1 | r:4 | Eb4:4",.7);xi.s(5,"D5:.25 r:.25 D5:.25 r:.25 Eb5:.25 r:.75 r:13 D5:.25 r:.25 D5:.25 r:.25 Eb5:.25",.6)
ca.s(0,"D4+A4:4 r:12 D4+A4:8 Eb4+Bb4:4 D4+A4:4",.7);riga(dop,0,8,.25,.7,cassa='xxxxxxxxxxxxxxxx');riga(inc,0,8,.25,.7,inc='X.......X.......');vt.s(0,"D5+Eb5:16 D5+Eb5:12 A5+Bb5:4",.55)
# 2. richiama: i tromboni gridano il tema; ogni volta che dovrebbe finire riparte un semitono sopra
S.sec('richiama',12,acc='D')
G=['D','D/C','Bb','A']
def galoppo(b,n,tr=0,v=.85):
    for i in range(n):
        for j,c in enumerate('X.xxX.xxX.xxX.xx'):
            if c!='.':
                m=38+tr+({12:1,14:1,15:-2}.get(j,0) if i%4==3 else 0);cht.n(b+i*4+j*.25,.2,m,v*(1 if c=='X' else .72));bd.n(b+i*4+j*.25,.2,m,v*(1 if c=='X' else .75))
                vcs.n(b+i*4+j*.25,.2,m+12,v*(1 if c=='X' else .7))
TB="A3:1.5 Bb3:.5 A3:1 D4:1 | C#4:1.5 A3:.5 E3:2 | F3:1.5 G3:.5 C#3:2"
for k,tr in((0,0),(1,1),(2,2)):
    b=k*16;galoppo(b,4,tr);tb.m(b,TB,.9,tr=tr);co.m(b,TB,.75,tr=tr);tu.s(b,"D2:4 C#2:2 A1:2 F2:2 A1:2 A1:4",.7,tr=tr);pieno(b,4);pia.d(b,.25,.85,crash='X');stacco(b+14);cor.s(b,"D3+A3:4 C#3+A3:4 F3+A3:2 E3+A3:2 E3+G3:4",.6,tr=tr);tim.p(b,.25,.8,50,'X.......X....... X....... X....... X.......X....... X...X...XxXxXXXX')
    ca.s(b,"A4+D5:4 A4+C#5:4 A4+D5:2 G4+C#5:2 A4+C#5:4",.75,tr=tr);led.m(b,"A4:1.5 Bb4:.5 A4:1 D5:1 | C#5:1.5 A4:.5 E4:2 | F4:1.5 G4:.5 C#5:2 | r:4",.75,tr=tr)
riga(dop,0,12,.25,.6,cassa='x.xxx.xxx.xxx.xx');riga(inc,0,12,.25,.75,inc='....X.......X...')
# 3. gira: vortice. corde che girano su se' stesse, tutto stringe
S.sec('gira',8,acc='D')
V1="D5:.25 Eb5:.25 D5:.25 A4:.25 Bb4:.25 A4:.25 F#4:.25 G4:.25 A4:.25 Bb4:.25 A4:.25 F#4:.25 Eb4:.25 F#4:.25 G4:.25 A4:.25"
for i in range(8):vio.s(i*4,V1,.7+.03*i,tr=[0,0,1,0,3,1,0,-2][i]);vcs.s(i*4,"D3:.5 r:.25 D3:.25 r:.5 D3:.5 r:.25 D3:.25 r:.5 Eb3:.5 D3:.5",.8,tr=[0,0,1,0,3,1,0,-2][i])
for i in range(8):
    q=[0,0,1,0,3,1,0,-2][i]
    for j,c in enumerate('X..X..X..X..X.X.'):
        if c!='.':cht.n(i*4+j*.25,.4,38+q,.88);bd.n(i*4+j*.25,.4,38+q,.85)
    tb.n(i*4,3.6,50+q,.7,sw='<');tb.n(i*4,3.6,57+q,.65,sw='<');tu.n(i*4,3.6,38+q,.65);vt.n(i*4,4,74+q,.6);vt.n(i*4,4,81+q,.55);ca.n(i*4,4,62+q,.65);ca.n(i*4,4,69+q,.65)
riga(bat,0,8,.25,.92,cassa='X..x..X..x..X.x.',rull='....X.......X...',tomB='..x..x..x..x....');riga(pia,0,8,.25,.65,camp='x.x.x.x.x.x.x.x.');pia.d(0,.25,.85,china='X');pia.d(16,.25,.8,crash='X');tim.p(28,.25,.85,50,'xxxxxxxxXXXXXXXX');bat.d(28,.25,.9,rull='x.x.x.x.xxxxXXXX')
riga(inc,0,8,.25,.7,inc='X..X..X..X..X.X.');riga(dop,0,8,.25,.6,cassa='xxxxxxxxxxxxxxxx')
# 4. fauci: meta' tempo, il peso
S.sec('fauci',8,acc='D')
for i,(m,d) in enumerate([(38,0),(38,0),(39,0),(36,0),(38,0),(41,0),(39,0),(38,0)]):
    b=i*4;chl.n(b,2.4,m,.95);chl.n(b+2.5,.45,m,.8);chl.n(b+3,.95,m+(1 if i%2 else 0),.85);bd.n(b,2.4,m,.9);bd.n(b+2.5,.45,m,.8);bd.n(b+3,.95,m+(1 if i%2 else 0),.85);tu.n(b,2.4,m,.85);tb.n(b,2.2,m+12,.85,sw='>');tb.n(b,2.2,m+19,.8,sw='>');cor.n(b,3.8,m+12,.7);cor.n(b,3.8,m+19,.65)
    bat.d(b,.25,1.,cassa='X.....x...X.....',rull='........X.......' if i<7 else '........XxxxXXXX',tomB='............x.x.');pia.d(b,.25,.85,china='X.......',crash='........' if i%2 else 'X.......');sta.d(b,.25,.85,fre='....x.......x...')
    ca.n(b,3.8,62+(m-38),.8);ca.n(b,3.8,69+(m-38),.75);ca.n(b,3.8,74+(m-38),.7);inc.d(b,.25,.95,inc='X.......X.......',inc2='....x.......x...')
co.m(0,"A3:3 Bb3:1 A3:4 | Eb4:3 D4:1 C4:4 | A3:3 Bb3:1 A3:4 | G3:4 F#3:4",.75);vio.s(16,("D5:.25 A4:.25 "*8+"C5:.25 A4:.25 "*8+"Bb4:.25 G4:.25 "*8+"A4:.25 F#4:.25 "*8),.6)
vt.s(0,"D5:4 A5:4 Eb5:4 G5:4 D5:4 A5:4 Bb5:4 A5:4",.6);riga(dop,0,8,.25,.55,cassa='x...x...x...x.xx');arm.m(0,"D5:3 Eb5:1 D5:4 r:4 C5:4 D5:3 Eb5:1 F5:4 Eb5:4 D5:4",.7)
# 5. senza fine: tema in canone sopra il morso, e si torna da capo
S.sec('eterna',8,acc='D');morso(0,2,0,.95);pieno(0,8,1.05,True);pia.d(0,.25,.9,crash='X');pia.d(16,.25,.9,crash='X');tim.p(0,.25,.85,50,'X...............X...............X.......X.......X...X...XxXxXXXX'*2)
TC_="A3:1.5 Bb3:.5 A3:1 D4:1 | C4:1.5 A3:.5 F#3:2 | G3:1.5 F#3:.25 G3:.25 Eb3:2"
tb.m(0,TC_,.88);co.m(4,TC_,.8);vio.m(8,"A4:.5 A4:.5 A4:.5 Bb4:.5 A4:.5 A4:.5 D5:.5 D5:.5 C5:.5 C5:.5 C5:.5 A4:.5 F#4:.5 F#4:.5 F#4:.5 F#4:.5",.8);tb.m(16,TC_,.9);co.m(20,"A3:1.5 Bb3:.5 A3:1 D4:1 | C4:1.5 A3:.5 F#3:1 Eb3:1",.8);tu.s(0,"D2:14 r:2 D2:12 Eb2:2 D2:1",.7);cor.s(0,"D3+A3:16 D3+A3:12 Eb3+Bb3:4",.65)
ca.s(0,"D4+F#4+A4:16 D4+F#4+A4:12 Eb4+G4+Bb4:4",.75);riga(dop,0,8,.25,.65,cassa='xxxxxxxxxxxxxxxx');riga(inc,0,8,.25,.8,inc='X...X...X...X...');led.m(0,"D5:3 C5:1 A4:4 Bb4:2 A4:2 F#4:4 A4:3 Bb4:1 D5:4 Eb5:4 D5:4",.8);vt.s(0,"A5:16 A5:12 Bb5:4",.55)
if __name__=='__main__':
    print(*[x for x in scontri(S,.9)][:14],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,3.,lv=-13.5);rapporto(S,R)

from util import *
S=Song('numen',150)
bat=S.t('batteria',None,g=5,fx=drumbus,send={'sala':-15},hum=.003);pia=S.t('piatti',None,g=5,send={'sala':-15});tim=S.t('timpani','timp',g=-3,send={'sala':-8});tam=S.t('tamburi',None,g=1,fx=drumbus,send={'grotta':-13})
bd=S.t('basso','bas',g=-6,fx=lambda x:hp(.5*x+.45*drive(x,7),50),w=.2,hum=.003);vcS=S.t('celliS','vlcS',g=-5,pan=.3,send={'sala':-10},hum=.004);vS=S.t('violiniS','vniS',g=-4,pan=-.35,send={'sala':-9},hum=.004);cht=S.t('chitarre','pwrM',g=-2,hum=.003)
cor=S.t('coro','coroA',g=-8,send={'chiesa':-6});org=S.t('organo','org',g=-6,send={'chiesa':-9});orp=S.t('pedale','orgP',g=-7,send={'chiesa':-12});hrn=S.t('corni','corno',g=-1,pan=-.2,send={'sala':-7},legato=1.03);tb=S.t('tromboni','tbn',g=-2,pan=.15,send={'sala':-9},legato=1.02);vi=S.t('violini','vni',g=1,pan=-.3,send={'sala':-7},legato=1.05)
car=S.t('carillon','car',g=-5,pan=.1,send={'chiesa':-7});cam=S.t('campane','camp',g=-5,send={'chiesa':-8});cu=S.t('coroU','coroU',g=-10,send={'chiesa':-5});ar=S.t('arpa','arpa',g=-7,pan=.35,send={'sala':-7})
cB=S.t('coroB','coroA',stem='B',g=-8,send={'chiesa':-6});trB=S.t('trombe','trb',stem='B',g=-3,pan=.2,send={'sala':-9},legato=1.02);chl=S.t('chitarreL','pwr',stem='B',g=-3,hum=.004);dop=S.t('doppia',None,stem='B',g=2,fx=drumbus,hum=.002);vt=S.t('tremoli','vniT',stem='B',g=-7,pan=-.3,send={'sala':-7});inc=S.t('incudine',None,stem='B',g=-8,pan=.35,send={'chiesa':-9});piB=S.t('piattiB',None,stem='B',g=5,send={'sala':-14});led=S.t('solista','lead',stem='B',g=-4,send={'sala':-8});clB=S.t('clavi','clav',stem='B',g=-8,pan=.3,send={'sala':-10})
T1="A4:1.5 Bb4:.5 A4:1 D5:1 | C#5:1.5 A4:.5 E4:2 | F4:1.5 G4:.5 C#4:2";T2="D5:1.5 C5:.5 Bb4:1 F4:1 | A4:1.5 Bb4:.5 C5:2 | Bb4:1.5 A4:.5 G4:1 E4:1 | A4:2 G4:1 C#4:1"
HA="Dm A7/C# Dm/F:2 Gm:2 A7 Bb F/A Gm6 A7";HB="Dm Eb Dm Eb F Gb F A7";HC="Bb C Dm Dm/C Gm A7 Bb A7"
def motore(b,h,v=.86):
    for t,d,a in cyc(h):
        m=bass(a,33);m=m if m<45 else m-12;g=m if m>=40 else m+12
        for i,c in enumerate('X.xxX.x.X.xxX.x.'[:int(d*4)]):
            if c!='.':
                w=v if c=='X' else v*.75;bd.n(b+t+i*.25,.2,m,w);vcS.n(b+t+i*.25,.2,g+(12 if i%8==6 else 0),w);cht.n(b+t+i*.25,.22,g,w*.9)
def ritmo(b,n,k=1.):
    riga(bat,b,n,.25,.93*k,cassa='X...X.x.X...X...',rull='....X.......X..g');riga(tam,b,n,.25,.85*k,tomB='x..x..x...x..x..',tomM='............x.xx');riga(pia,b,n,.25,.62*k,hc='x.x.x.x.x.x.x.x.',ho='..x...x...x...x.');pia.d(b,.25,.85,crash='X')
def gloria(b,h,n):
    for t,d,a in cyc(h):
        m=bass(a,40);m=m if m<50 else m-12;chl.n(b+t,d*.95,m,.75);p=voic(a,None,69,4)
        for q in p:cB.n(b+t,d,q,.72)
        vt.n(b+t,d,p[-1]+12,.6)
    arp(clB,b,h,'5 4 3 2 1 2 3 4',.25,62,90,.6,.24,4);riga(dop,b,n,.25,.62,cassa='x.xxx.xxx.xxx.xx');riga(piB,b,n,.25,.6,camp='x...x...x...x...');riga(inc,b,n,.25,.72,inc='X.......X.......')
S.sec('discesa',8,acc=HA);motore(0,HA);ritmo(0,8);cor.s(0,"D4+F4+A4:4 C#4+E4+A4:4 D4+F4+A4:2 D4+G4+Bb4:2 C#4+E4+A4:4 D4+F4+Bb4:4 C4+F4+A4:4 D4+E4+Bb4:4 C#4+E4+A4:4",.8);cam.s(0,"D4:4 r:12 D4:4 r:8 A4:4",.8);arp(vS,0,HA,'0 1 2 3 4 3 2 1',.25,62,86,.7,.2,4);tb.s(0,"D3:3 r:1 C#3:3 r:1 F3:2 G3:2 A3:4 Bb3:3 r:1 A3:3 r:1 G3:3 r:1 A3:4",.8);tim.p(0,.5,.9,50,'X..x..X.');tim.p(28,.25,.9,45,'x.x.x.x.xxxxXXXX')
gloria(0,HA,8);trB.s(0,"A4:3 r:1 A4:3 r:1 A4:2 Bb4:2 C#5:4 D5:3 r:1 C5:3 r:1 Bb4:3 r:1 A4:4",.75)
S.sec('richiamo',8,acc=HA);motore(0,HA);ritmo(0,8);hrn.m(0,T1,.95);vi.m(0,T1,.9);cor.m(0,T1,.85);car.s(12,"A5:.5 C#6:.5 E6:.5 C#6:.5 A5:.5 G5:.5 E5:.5 C#5:.5",.6);vi.m(16,T2,.9);hrn.m(16,T2,.9,tr=-12);cor.s(16,"D4+F4+Bb4:4 C4+F4+A4:4 D4+E4+Bb4:4 C#4+E4+A4:4",.8);org.s(0,"D3+F3+A3:4 C#3+E3+A3:4 F3+A3:2 G3+Bb3:2 C#3+G3+A3:4 D3+F3+Bb3:4 C3+F3+A3:4 Bb2+E3+G3:4 C#3+E3+A3:4",.65);cam.s(0,"D4:8 A4:8 Bb4:8 A4:8",.6);tim.p(0,.5,.85,50,'X...x...');tim.p(12,.25,.9,45,'X..X..X.X..XXXXX')
gloria(0,HA,8);trB.m(0,T1,.9);trB.m(16,T2,.9);led.m(16,T2,.8,tr=12)
S.sec('occhi',8,acc=HB)
for t,d,a in cyc(HB):
    m=bass(a,33);g=m if m>=40 else m+12
    for x in(0,.75,1.5,2.5,3.25):bd.n(t+x,.5,m,.9);cht.n(t+x,.45,g,.9);tb.n(t+x,.4,g+12,.8);vcS.n(t+x,.3,g,.85)
    for q in voic(a,None,62,3):cor.n(t,1.4,q,.9);cor.n(t+2.5,1.4,q,.8)
    orp.n(t,3.8,m if m>=36 else m+12,.8)
arp(vS,0,HB,'0 3 1 4 2 5 3 4 2 3 1 2 0 1 2 3',.25,65,93,.75,.2,4);riga(bat,0,8,.25,.95,cassa='X..X..X...X..X..',rull='........X.......');riga(tam,0,8,.25,.9,tomB='X..X..X...X..X..',tomA='............xxxx');riga(pia,0,8,.25,.6,hc='x.x.x.x.x.x.x.x.');pia.d(0,.25,.85,china='X');pia.d(16,.25,.85,china='X');car.s(0,"A5:.5 r:.5 Bb5:.5 r:.5 A5:.5 r:1.5 "*8,.5);tim.p(28,.25,.95,45,'xxxxxxxxXXXXXXXX')
gloria(0,HB,8);trB.m(16,"C5:3 D5:1 | Db5:4 | C5:3 D5:1 | C#5:2 E5:2",.85)
S.sec('ninna nanna',8,acc=HA);car.m(0,T1,.9);car.m(16,T2,.85);cu.s(0,"D4+F4+A4:4 C#4+E4+A4:4 D4+F4+A4:2 D4+G4+Bb4:2 C#4+E4+A4:4 D4+F4+Bb4:4 C4+F4+A4:4 D4+E4+Bb4:4 C#4+E4+A4:4",.75);arp(ar,0,HA,'0 2 3 4 5 4 3 2',.5,45,77,.65,1.4);basso(bd,0,HA,'R:1.5 R:1.5:.8 5:1:.8',.8,33);riga(bat,0,8,.25,.85,cassa='X.....X...x.....',side='........X.......');riga(tam,0,8,.25,.7,tomB='..........x..x..');riga(pia,0,8,.25,.45,hc='x...x...x...x...');orp.s(0,"D2:4 C#2:4 F2:2 G2:2 A2:4 Bb2:4 A2:4 G2:4 A2:4",.6);tim.p(24,.5,.8,45,'x...x...x.x.xxxx')
arp(vt,0,HA,'2 3',2,69,88,.6,2.);riga(dop,0,8,.25,.7,cassa='X.x.X.x.X.x.X.x.',rull='....X.......X...');cB.m(0,T1,.7);cB.m(16,T2,.7);riga(piB,0,8,.25,.55,ride='x.x.x.x.x.x.x.x.');chl.s(0,"D3:3.8 r:.2 C#3:3.8 r:.2 F3:2 G3:2 A2:3.8 r:.2 Bb2:3.8 r:.2 A2:3.8 r:.2 G2:3.8 r:.2 A2:3.8",.6)
S.sec('una sola resta',8,acc=HC);motore(0,HC,.92);ritmo(0,8,1.05);vi.m(0,"D5:1.5 Eb5:.5 D5:1 F5:1 | E5:1.5 D5:.5 C5:1 G5:1 | F5:1.5 E5:.5 D5:1 A5:1 | A5:3 F5:1 | G5:1.5 A5:.5 G5:1 D5:1 | E5:1.5 G5:.5 C#5:2 | D5:1.5 E5:.5 F5:1 G5:1 | A5:2 G5:1 C#5:1",.95);hrn.m(0,"D4:1.5 Eb4:.5 D4:1 F4:1 | E4:1.5 D4:.5 C4:1 G4:1 | F4:1.5 E4:.5 D4:1 A4:1 | A4:3 F4:1 | G4:1.5 A4:.5 G4:1 D4:1 | E4:1.5 G4:.5 C#4:2 | D4:1.5 E4:.5 F4:1 G4:1 | A4:2 G4:1 C#4:1",.95);cor.s(0,"D4+F4+Bb4:4 E4+G4+C5:4 F4+A4+D5:4 F4+A4+D5:4 D4+G4+Bb4:4 E4+G4+C#5:4 D4+F4+Bb4:4 E4+G4+C#5:4",.88);org.s(0,"Bb2+F3+Bb3:4 C3+G3+C4:4 D3+A3+D4:4 C3+A3+D4:4 G2+D3+Bb3:4 A2+E3+C#4:4 Bb2+F3+D4:4 A2+E3+C#4:4",.7);cam.s(0,"D4:4 E4:4 F4:4 D4:4 G4:4 A4:4 F4:4 A4:4",.65);tim.p(0,.5,.9,46,'X.......X.......X.......X.......X.......X.......X...x...X.xxXXXX')
gloria(0,HC,8);trB.s(0,"F4+Bb4:4 G4+C5:4 A4+D5:4 A4+D5:4 G4+Bb4:4 G4+C#5:4 F4+Bb4:4 G4+C#5:4",.8);led.m(0,"D5:1.5 Eb5:.5 D5:1 F5:1 | E5:1.5 D5:.5 C5:1 G5:1 | F5:1.5 E5:.5 D5:1 A5:1 | A5:3 F5:1 | G5:1.5 A5:.5 G5:1 D5:1 | E5:1.5 G5:.5 C#5:2 | D5:1.5 E5:.5 F5:1 G5:1 | A5:4",.75)
if __name__=='__main__':
    0 and print(*scontri(S,1.2)[:14],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,3.4,lv=-13.5);rapporto(S,R)

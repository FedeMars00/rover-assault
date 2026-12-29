from util import *
S=Song('candore',176);S.bpb=3
org=S.t('organo','org',g=-3,send={'chiesa':-9},fx=lambda x:peak(x,2500,2),hum=.004);orp=S.t('pedale','orgP',g=-7,send={'chiesa':-13})
cla=S.t('clavicembalo','clavF',g=-4,pan=-.25,send={'sala':-10},hum=.003)
vi=S.t('violini','vniS',g=-3,pan=-.3,send={'sala':-9},hum=.004);vt=S.t('tremoli','vniT',g=-9,pan=-.2,send={'sala':-7});vc=S.t('celli','vlcS',g=-5,pan=.3,send={'sala':-10},hum=.004)
cor=S.t('coro','coroA',g=-4,send={'chiesa':-6});cam=S.t('campane','camp',g=-6,pan=.2,send={'chiesa':-9});glk=S.t('campanelli','glk',g=-10,pan=.35,send={'chiesa':-8})
bat=S.t('batteria',None,g=3,fx=drumbus,send={'stanza':-11},hum=.003);pia=S.t('piatti',None,g=4,send={'stanza':-12});tim=S.t('timpani','timp',g=-4,send={'sala':-9})
bd=S.t('basso','bas',g=-6,fx=lambda x:hp(.5*x+.45*drive(x,7),50),w=.2,hum=.003);hrn=S.t('corni','corno',g=-3,pan=-.15,send={'sala':-7},legato=1.02)
# accecato (B): tutto sale, raddoppia, brucia
ca=S.t('coroB','coroA',stem='B',g=-10,send={'chiesa':-6});tb=S.t('trombe','trb',stem='B',g=-4,pan=.15,send={'sala':-9});cht=S.t('chitarre','pwrM',stem='B',g=0,hum=.003);chl=S.t('chitarreL','pwr',stem='B',g=-4,hum=.003)
vt2=S.t('tremB','vniT',stem='B',g=-9,pan=-.35,send={'sala':-7});cl2=S.t('claviB','clav',stem='B',g=-7,pan=.3,send={'sala':-10});dop=S.t('doppia',None,stem='B',g=2,fx=drumbus,hum=.002);inc=S.t('incudine',None,stem='B',g=-8,pan=-.3,send={'chiesa':-9})
T1="B4:2 C5:1 | B4:1 E5:2 | D#5:2 B4:1 | F#4:3 | G4:2 A4:1 | D#4:3"
HT="Em:6 B7/D#:6 Em/G:3 B7:3 C:6 Am6:6 F#m7b5:3 B7:3 Em:3 B7:3 Em:3 B7:3"[:0]
HA="Em:3 Em:3 B7/D#:3 B7/D#:3 Em/G:3 B7/A:3 B7:3 B7:3 C:3 C:3 G/B:3 G/B:3 Am6:3 F#o7:3 B7:3 B7:3"
HB="Em:3 F:3 Em:3 F:3 G:3 Ab:3 G:3 B7:3 C:3 Db:3 C:3 E7:3 Am:3 F#o7:3 B7:3 B7:3"
HC="E:6 C#m:6 A:6 Am6:6 E/B:6 C:6 F#m7b5:6 B7:6"
def giostra(b,h,tr,pat,lo,hi,v,ac=6,step=.5):arp(tr,b,h,pat,step,lo,hi,v,step*.95,ac)
def ritmo(b,n,k=1.,ride=False):
    riga(bat,b,n,.5,.9*k,3,cassa='X....x X..x..',rull='...X.. ..gX.x');riga(pia,b,n,.5,.62*k,3,**({'ride':'x.xx.x','camp':'X.....'} if ride else {'hc':'xxxxxx','hh':'..x...'}))
def base(b,h,v=.8):basso(bd,b,h,'R:1 R:.5:.7 5:.5 8:.5 5:.5',v,28);basso(vc,b,h,'R:.5 5:.5:.8 8:.5:.8 R:.5:.9 5:.5:.8 8:.5:.8',v,40)
def tutti(b,h,n):
    arp(vt2,b,h,'3 4 5 4',1.5,70,94,.6,1.6);arp(cl2,b,h,'5 4 3 2 1 0 1 2 3 4 5 6',.25,64,96,.6,.24,4);riga(dop,b,n,.25,.6,3,cassa='x.xxx.xxx.xx');riga(inc,b,n,.5,.7,3,inc='X.....')
    for t,d,a in cyc(h):
        m=bass(a,40);m=m if m<48 else m-12
        for j in range(int(d*2)):cht.n(b+t+j*.5,.4,m,.85 if j%3==0 else .65)
S.sec('altare',16,acc=HA)
giostra(0,HA,org,'0 2 4 3 2 1',60,84,.6);basso(orp,0,HA,'R:3',.7,36);base(0,HA);giostra(0,HA,cla,'4 3 2 3 1 2',57,84,.6);ritmo(0,16);pia.d(0,.5,.8,crash='X');cam.s(0,"E4:6 r:18 E4:6",.8);cor.s(24,"G4+C5:6 G4+B4:6 E4+A4+C5:3 D#4+F#4+C5:3 D#4+F#4+B4:6",.7);tim.p(0,.5,.85,40,'X.....'*2+'......'*12+'x.x.x.xxxxxx');glk.s(24,"r:3 G5:1 C6:1 E6:1 r:3 G5:1 B5:1 D6:1 r:3 A5:1 C6:1 E6:1 D#6:3",.5)
tutti(0,HA,16);ca.s(0,"E4+B4:6 D#4+B4:6 G4+B4:3 F#4+A4:3 F#4+B4:6 G4+E5:6 G4+D5:6 A4+E5:3 A4+D#5:3 B4+D#5:6",.75);tb.s(24,"E4:6 D4:6 C4:3 C4:3 B3:6",.6)
S.sec('canto',16,acc=HA)
hrn.m(0,T1,.85);cor.m(0,T1,.8);vt.m(0,T1,.7,tr=12);cam.s(0,"E4:6 B4:12 F#4:6",.6);hrn.m(24,"E4:2 F4:1 | E4:1 C5:2 | B4:2 G4:1 | D4:3 | E4:2 F#4:1 | A4:3 | B3:6",.85)
cor.m(24,"C5:2 D5:1 | C5:1 E5:2 | D5:2 B4:1 | G4:3 | A4:2 C5:1 | D#5:3 | F#5:6",.85);giostra(0,HA,org,'0 2 1 3 2 4',57,79,.5);basso(orp,0,HA,'R:3',.7,36);base(0,HA);giostra(0,HA,vi,'0 1 2 3 2 1',64,86,.6);ritmo(0,16,1.);pia.d(0,.5,.8,crash='X');tim.p(18,.5,.85,47,'x.x.x.xxxxxx')
tutti(0,HA,16);tb.m(0,T1,.8);tb.m(24,"C5:2 D5:1 | C5:1 E5:2 | D5:2 B4:1 | G4:3 | A4:2 C5:1 | D#5:3 | B4:6",.8);ca.s(0,"E5:6 D#5:6 E5:3 F#5:3 F#5:6 G5:6 G5:6 E5:3 F#5:3 F#5:6",.7)
S.sec('schegge',16,acc=HB)
for t,d,a in cyc(HB):
    m=voic(a,None,64,4);org.n(t,.45,m[0],.9);[org.n(t,.45,q,.85) for q in m[1:]];[org.n(t+1.5,.3,q,.7) for q in m];cor.n(t,.8,m[1],.8);cor.n(t,.8,m[3],.8);cam.n(t,1.5,60+(ch(a)[0]-0)%12,.55);orp.n(t,2.6,bass(a,36),.75)
giostra(0,HB,vi,'0 1 2 3 4 5 5 4 3 2 1 0',62,90,.72,6,.25);base(0,HB,.85);giostra(0,HB,cla,'5 4 3 2 1 0',60,86,.65);riga(bat,0,16,.5,.92,3,cassa='X..x..X..x.x',rull='....X...X.X.',tomB='.....x.....x');riga(pia,0,16,.5,.7,3,camp='X..X..',hc='.xx.xx');pia.d(0,.5,.8,china='X');pia.d(24,.5,.8,china='X');tim.p(42,.25,.85,47,'x.x.xxxxXXXXXXXXXXXXXXXX')
tutti(0,HB,16)
for t,d,a in cyc(HB):chl.n(t,2.6,bass(a,40)%12+36 if bass(a,40)%12+36>=40 else bass(a,40)%12+48,.8);ca.n(t,2.8,voic(a,None,72,3)[2],.8);ca.n(t,2.8,voic(a,None,72,3)[0],.75)
S.sec('dentro la luce',16,acc=HC)
cor.s(0,"G#4+B4+E5:6 G#4+C#5+E5:6 A4+C#5+E5:6 A4+C5+F#5:6 G#4+B4+E5:6 G4+C5+E5:6 A4+C5+E5:6 A4+B4+D#5:6",.85);giostra(0,HC,org,'0 1 2 3 4 3 2 1',56,88,.55,None);basso(orp,0,HC,'R:6',.75,36);hrn.m(0,"B4:4 C#5:1 B4:1 | E5:6 | C#5:4 B4:1 A4:1 | F#4:6 | G#4:4 A4:1 B4:1 | C5:4 E5:2 | E5:3 C5:3 | B4:6",.8);giostra(0,HC,cla,'0 2 4 5 4 2',56,84,.5);cam.s(0,"E4:6 C#5:6 A4:6 A4:6 B4:6 C5:6 A4:6 B4:6",.6);vt.s(0,"E5:6 E5:6 E5:6 F#5:6 G#5:6 G5:6 A5:6 A5:6",.6)
riga(bat,0,16,.5,.8,3,cassa='X.....X..x..',side='...X.....X..');riga(pia,0,16,.5,.6,3,ride='x.xx.x');basso(bd,0,HC,'R:3 5:1.5 R:1.5',.75,28);basso(vc,0,HC,'R:1 5:.5 8:1 5:.5',.65,40);tim.p(42,.25,.85,47,'x..x..x..x..xxxxxxxxxxxx')
tutti(0,HC,16);ca.s(0,"E5:6 G#5:6 A5:6 F#5:6 G#5:6 G5:6 E5:6 F#5:6",.75);tb.s(0,"E4+G#4:6 E4+G#4:6 E4+A4:6 E4+A4:6 E4+G#4:6 E4+G4:6 E4+A4:6 D#4+A4:6",.6)
S.sec('toccata',16,acc=HA)
arp(org,0,HA,'0 1 2 3 4 5 6 5 4 3 2 1',.25,57,86,.66,.24,3);arp(cla,0,HA,'6 5 4 3 2 1 0 1 2 3 4 5',.25,57,86,.6,.24,3);basso(orp,0,HA,'R:1.5 R:1.5',.75,36);base(0,HA,.88);ritmo(0,16,1.05,True);pia.d(0,.5,.85,crash='X');pia.d(24,.5,.8,crash='X');cor.s(0,"E4+B4:6 D#4+B4:6 E4+B4:3 D#4+A4:3 D#4+B4:6 E4+C5:6 D4+B4:6 E4+C5:3 D#4+C5:3 D#4+B4:6",.7)
hrn.m(24,"B4:2 C5:1 | B4:1 E5:2 | D5:2 B4:1 | G4:3 | A4:2 F#4:1 | D#4:3 | F#4:3 | D#4:3",.85);vi.m(0,"B5:1.5 B5:1.5 E6:1.5 E6:1.5 D#6:1.5 D#6:1.5 B5:1.5 B5:1.5 G5:1.5 A5:1.5 F#5:1.5 A5:1.5 D#5:1.5 F#5:1.5 A5:1.5 B5:1.5",.7);glk.m(24,"B5:2 C6:1 | B5:1 E6:2 | D6:2 B5:1 | G5:3 | A5:2 F#5:1 | D#5:3",.55);tim.p(0,.5,.85,40,'X..x..'*14);tim.p(42,.25,.85,47,'x.x.x.x.xxxxXXXXXXXXXXXX')
tutti(0,HA,16);tb.m(24,"B4:2 C5:1 | B4:1 E5:2 | D5:2 B4:1 | G4:3 | A4:2 F#4:1 | D#4:3 | F#5:6",.85);ca.s(0,"E5:6 F#5:6 G5:3 F#5:3 B5:6 G5:6 G5:6 A5:3 A5:3 B5:6",.75)
if __name__=='__main__':
    0 and print(*scontri(S,1.)[:14],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,3.4,lv=-13.5);rapporto(S,R)

from util import *
S=Song('deriva',100)
def tremo(x):
    n=len(x);t=np.arange(n)/SR;return x*(.75+.25*np.sin(2*np.pi*100/60*4*t))[:,None].astype(np.float32)
bat=S.t('batteria',None,g=3,fx=drumbus,send={'stanza':-9,'metallo':-20},hum=.004);pia=S.t('piatti',None,g=5,send={'stanza':-11});tam=S.t('tamburi',None,g=1,fx=drumbus,send={'grotta':-13});fer=S.t('ferri',None,g=-6,pan=.4,send={'metallo':-6})
bs=S.t('basso','bas',g=-6,fx=lambda x:hp(.45*x+.55*sat(x,1.2),46),w=.2);cht=S.t('chitarre','pwr5',g=-1,hum=.004);chm=S.t('chitarreM','pwrM',g=0,hum=.003)
led=S.t('solista','lead',g=-2,pan=-.05,send={'metallo':-7,'grotta':-11},legato=1.05,fx=lambda x:peak(x,1600,2));pn=S.t('piano','pno',g=-3,pan=-.2,send={'grotta':-8},fx=lambda x:peak(x,2600,3));vc=S.t('celli','vlc',g=-5,pan=.25,send={'grotta':-8},legato=1.05);voc=S.t('voce','coroO',g=-7,send={'chiesa':-5});tr=S.t('tromba','trbM',g=-3,pan=.2,send={'grotta':-6})
arp_=S.t('chitArp','chG',g=-7,pan=-.4,send={'grotta':-9},fx=lambda x:lp(x,2600,1));org=S.t('organo','org',g=-9,send={'grotta':-9})
ca=S.t('coroB','coroA',stem='B',g=-8,send={'chiesa':-6});dop=S.t('doppia',None,stem='B',g=2,fx=drumbus,hum=.002);piB=S.t('piattiB',None,stem='B',g=6,send={'stanza':-12});vt=S.t('tremoli','vniT',stem='B',g=-7,pan=-.3,send={'sala':-7});tb=S.t('tromboni','tbn',stem='B',g=-2,pan=.15,send={'grotta':-9});tim=S.t('timpani','timp',stem='B',g=-5,send={'grotta':-10});vS=S.t('violiniS','vniS',stem='B',g=-4,pan=-.35,send={'sala':-11});inc=S.t('incudine',None,stem='B',g=-8,pan=.35,send={'metallo':-9})
# ha perso la via: il richiamo e' capovolto (dove saliva scende), la batteria va a meta' tempo e poi al doppio
T1="C5:1.5 B4:.5 C5:1 G4:1 | Ab4:1.5 C5:.5 F5:2 | E5:1.5 Db5:.5 Bb4:2"
HA="Fm Fm Db C Fm Fm Bbm C7b9";HT="Fm Fm:2 Bbm:2 C7:2 Bbm:2 C Db Ab/C Bbm C7"
def lento(b,n,k=1.):
    riga(bat,b,n,.25,.95*k,cassa='X.....X...x..... X..x..X.......x.',rull='........X....... ........X.....gg');riga(pia,b,n,.25,.6*k,ho='x...x...x...x...');riga(tam,b,n,.25,.8*k,tomB='..........x.x... ............x.x.',tomM='................ ..........x.....')
def corsa(b,n):riga(dop,b,n,.25,.75,cassa='X.x.x.x.X.x.x.x.',rull='....X.......X...');riga(piB,b,n,.25,.6,ride='x.x.x.x.x.x.x.x.');piB.d(b,.25,.8,china='X');riga(inc,b,n,.25,.65,inc='....X.......X...')
def riff(b,h,v=.88):
    for t,d,a in cyc(h):
        m=bass(a,29);g=m+12 if m+12>=40 else m+24
        for i,c in enumerate('X..x..X.x...X.x.'[:int(d*4)]):
            if c!='.':
                q=1 if i==14 else 0;bs.n(b+t+i*.25,.4,m+q,v if c=='X' else v*.8);chm.n(b+t+i*.25,.3,g+q,v if c=='X' else v*.78)
        cht.n(b+t,d*.95,g,v*.7)
def archi(b,h,v=.7):
    for t,d,a in cyc(h):
        for q in voic(a,None,62,3):ca.n(b+t,d,q,v)
        L=ladder(a,65,89)
        for i in range(int(d*4)):vS.n(b+t+i*.25,.2,L[[0,2,1,3,2,4,3,1][i%8]%len(L)],.6 if i%4 else .8)
S.sec('pozzo',8,acc=HA);riff(0,HA);lento(0,8);pia.d(0,.25,.85,china='X');led.m(6,"C5:.5 B4:.5 C5:3",.7);led.m(14,"E5:.5 F5:.5 G5:2",.7,sw='>');led.m(22,"C5:.5 B4:.5 F5:3",.75);pn.s(0,"F1+F2:4 r:4 Db2+Db3:4 C2+C3:4 "*2,.7);riga(fer,0,8,.25,.6,fre='..............x.',inc2='................'+'......x.........');voc.s(0,"F3+C4:8 F3+Db4:4 E3+C4:4 F3+C4:8 F3+Db4:4 E3+Db4:4",.6)
corsa(0,8);archi(0,HA,.6);tim.p(0,.5,.85,41,'X.....x.X.......'*4)
S.sec('capovolto',8,acc=HT);riff(0,HT,.85);lento(0,8);led.m(0,T1,.9);vc.m(0,T1,.7,tr=-12);voc.s(16,"F4+Ab4:4 Eb4+Ab4:4 F4+Bb4:4 E4+Bb4:4",.7);led.m(16,"Ab4:1.5 F4:.5 Ab4:1 Db5:1 | C5:1.5 Eb5:.5 Ab5:2 | F5:1.5 Db5:.5 Bb4:1 F4:1 | G4:2 Bb4:1 E5:1",.9);arp_.s(0,"r:3 F5:.5 C5:.5 | r:3 Ab5:.5 F5:.5 | r:8 "*1,.5);pn.s(12,"C5:.5 E5:.5 G5:.5 Bb5:.5 C6:2",.5)
corsa(0,8);archi(0,HT);tb.s(0,"F3+C4:4 F3+Ab3:2 F3+Bb3:2 E3+Bb3:2 F3+Bb3:2 E3+C4:4 Db3+Ab3:4 C3+Ab3:4 Bb2+F3:4 C3+E3:4",.75,sw='>')
S.sec('lampada',8,acc="Fm Gb Fm Gb Fm Gb Ab G7b9".replace('Gb','Gb'))
HL="Fm Gb Fm Gb Fm Gb Ab C7b9"
riff(0,HL,.92);riga(bat,0,8,.25,.95,cassa='X.x...X.x.X...x.',rull='....X.......X...');riga(pia,0,8,.25,.65,camp='X...x...X...x...');riga(tam,0,8,.25,.85,tomB='......x.......x.',tomM='...x.......x....');tr.s(0,"C5:.5 r:1.5 C5:.5 r:1.5 | Db5:.5 r:1.5 Db5:.5 r:1.5 "*3+"Eb5:.5 r:1.5 Eb5:.5 r:1.5 | E5:.5 r:1.5 G5:.5 r:1.5",.75);led.m(16,"F5:3 E5:1 | Gb5:3 F5:1 | Ab5:4 | G5:2 E5:2",.85);voc.s(0,"F4:4 Gb4:4 "*3+"Ab4:4 G4:4",.7)
corsa(0,8);archi(0,HL);vt.s(0,"F5+C6:4 Gb5+Db6:4 "*3+"Ab5+Eb6:4 G5+E6:4",.6);tim.p(28,.25,.9,48,'x.x.xxxxXXXXXXXX')
S.sec('alla deriva',8,acc="Fm");riga(bat,0,8,.25,.85,cassa='X.........x.....',side='........x.......');riga(fer,0,8,.25,.5,inc='............x...'+'................',fre='................'+'......x.........');bs.s(0,"F1:3.5 r:.5 | r:4 | Db2:3.5 r:.5 | r:4 | Bb1:3.5 r:.5 | r:4 | C2:3.5 r:.5 | C2:2 E2:2",.85);cht.s(0,"F2:3.5 r:4.5 Db3:3.5 r:4.5 Bb2:3.5 r:4.5 C3:3.5 r:4.5",.7);led.m(0,"C5:4 Ab4:3 F4:1 | F5:4 Eb5:2 Db5:2 | Db5:4 Bb4:3 F4:1 | E5:4 C5:2 G4:2",.75,sw='<>');pn.s(0,"r:2 F4:.5 C5:.5 F5:1 | r:4 | r:2 Db4:.5 Ab4:.5 F5:1 | r:4 | r:2 Bb3:.5 F4:.5 Db5:1 | r:4 | r:2 C4:.5 G4:.5 E5:1 | r:4",.6);voc.s(0,"F3+C4:8 F3+Db4:8 F3+Bb3:8 E3+Bb3:8",.6);vc.s(0,"F2:8 Db3:8 Bb2:8 C3:8",.6)
riga(dop,0,8,.25,.75,tomB='x..x..x...x..x..',cassa='X.......X.......',rull='....X.......X...');archi(0,"Fm Fm Db Db Bbm Bbm C7b9 C7b9",.65);riga(piB,0,8,.25,.55,ho='x...x...x...x...');bat.d(28,.25,.95,rull='x.x.x.x.xxxxXXXX')
S.sec('fondale',8,acc=HT);riff(0,HT,.95);lento(0,8,1.05);led.m(0,T1,.95);led.m(2,T1,.55,tr=12);tr.m(4,T1,.65);vc.m(0,T1,.8,tr=-12);pn.s(0,"F1+F2:4 F1+F2:2 Bb1+Bb2:2 C2+C3:2 Bb1+Bb2:2 C2+C3:4 Db2+Db3:4 C2+C3:4 Bb1+Bb2:4 C2+C3:4",.75);voc.s(0,"F4+C5:4 F4+Ab4:2 F4+Db5:2 E4+C5:2 F4+Db5:2 E4+C5:4 F4+Ab4:4 Eb4+C5:4 F4+Db5:4 E4+C5:4",.75);led.m(16,"F5:1.5 Eb5:.5 Db5:1 Ab4:1 | C5:1.5 Eb5:.5 Ab5:2 | Bb5:1.5 Ab5:.5 F5:1 Db5:1 | C5:2 E5:1 G5:1",.95);org.s(0,"F3+Ab3+C4:4 F3+Ab3:2 F3+Bb3+Db4:2 E3+Bb3+C4:2 F3+Bb3+Db4:2 E3+G3+C4:4 F3+Ab3+Db4:4 Eb3+Ab3+C4:4 F3+Bb3+Db4:4 E3+Bb3+C4:4",.6)
corsa(0,8);archi(0,HT,.75);tb.m(0,T1,.85,tr=-12);tim.p(0,.5,.85,41,'X..x..X.'*7);tim.p(28,.25,.9,48,'xxxxXXXXXXXXXXXX')
if __name__=='__main__':
    0 and print(*scontri(S,1.4)[:12],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,3.2,lv=-13.5);rapporto(S,R)

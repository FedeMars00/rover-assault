from util import *
S=Song('zarko',126,swing=.3)
tu=S.t('tuba','tbaS',g=-3,pan=.1,send={'stanza':-9})
pn=S.t('piano','pno',g=-6,pan=-.25,send={'stanza':-8},fx=lambda x:peak(hp(x,180),2500,3),w=.7,hum=.009)
pz=S.t('pizz','cbP',g=-4,send={'stanza':-10})
cl=S.t('clarinetto','cl',g=1,pan=.12,send={'stanza':-8,'piastra':-17},legato=.86)
cs=S.t('clarS','clS',g=-5,pan=.12,send={'stanza':-8,'piastra':-17})
tr=S.t('tromba','trbM',g=-2,pan=-.35,send={'stanza':-7,'piastra':-15},legato=.85)
xi=S.t('xilofono','xil',g=-13,pan=.45,send={'stanza':-7})
ar=S.t('mantice','armN',g=-7,pan=.3,send={'stanza':-7},fx=lambda x:lp(hp(x,250),4500,1),legato=.7)
leg=S.t('legnetti',None,g=-3,pan=.35,send={'stanza':-7})
spz=S.t('spazzole',None,g=0,pan=-.1,send={'stanza':-9})
fg=S.t('fagotto','fgS',g=-6,pan=-.1,send={'stanza':-8})
HA="C:8 G7:4 C:4 F:4 F#o7:2 C/G:2 D7:2 G7:2 C:4"
HB="Am:4 E7:4 Am:4 A7:4 Dm:4 Am:4 B7:4 E7:2 G7:2"
def zumpa(b,h,v=.75):
    for t,d,a in cyc(h):
        r=bass(a,36);f=r+7 if r+7<48 else r-5
        if a=='F#o7':f=r+6
        L=voic(a,None,60,3)
        for i in range(int(d)):
            if i%2==0:tu.n(b+t+i,.45,r if i%4==0 else f,v);pz.n(b+t+i,.5,r if i%4==0 else f,v*.8)
            else:
                for m in L:pn.n(b+t+i,.22,m,v*.72)
                for m in L[1:]:ar.n(b+t+i,.2,m+12 if m<62 else m,v*.6)
def spazz(b,n):riga(spz,b,n,.5,.7,spaz='o.x.o.x.',hc='x.xxx.xx');riga(leg,b,n,.5,.55,legn='x..x....x..x..x.')
M1="r:.5 G4:.5 G#4:.5 A4:.5 C5:1 A4:1 | G4:.5 E4:.5 r:.5 D#4:.5 E4:1 r:1 | r:.5 G4:.5 G#4:.5 A4:.5 D5:1 B4:1 | G4:.5 F4:.5 r:.5 D#4:.5 E4:1 r:1"
M2="r:.5 C5:.5 C#5:.5 D5:.5 F5:1 D5:1 | C5:.5 A4:.5 r:.5 G#4:.5 G4:1 r:1 | F#4:.5 A4:.5 C5:.5 D5:.5 B4:.5 A#4:.5 B4:.5 D5:.5 | C5:1 r:.5 G4:.5 C5:1 r:1"
S.sec('banco',8,acc=HA);zumpa(0,HA);spazz(0,8);cl.s(0,M1,.78);cl.s(16,M2,.8);xi.s(4.0,"r:2 G5:.5 E5:.5 C5:.5 r:.5",.6);xi.s(12,"r:2 B5:.5 G5:.5 E5:.5 r:.5",.6);tr.s(22,"E5:.5 D#5:.5 E5:1",.6);leg.d(28,.5,.7,cow='x.....x.')
S.sec('merce',8,acc=HA);zumpa(0,HA);spazz(0,8);tr.s(0,M1,.72,tr=0);cs.s(0,"E5:.5 r:1.5 E5:.5 r:1.5 | r:2 C5:.5 E5:.5 G5:.5 r:.5 | F5:.5 r:1.5 F5:.5 r:1.5 | r:2 C5:.5 D5:.5 E5:.5 r:.5",.6);cl.s(16,M2,.78,tr=0);tr.s(16,"r:.5 A4:.5 A#4:.5 B4:.5 D5:1 B4:1 | A4:.5 F4:.5 r:.5 F4:.5 E4:1 r:1 | D4:.5 F#4:.5 A4:.5 C5:.5 F4:.5 G4:.5 F4:.5 F4:.5 | E4:1 r:.5 E4:.5 E4:1 r:1",.6);fg.s(28,"r:1.5 G3:.5 C3:.5 r:.5 C3:.5 r:.5",.7)
S.sec('trattativa',8,acc=HB)
zumpa(0,HB,.7);riga(leg,0,8,.5,.6,clav='x..x..x...x.x...');riga(spz,0,8,.5,.55,hc='x.x.x.x.')
cl.s(0,"A3:1.5 B3:.5 C4:1 E4:1 | D4:.5 C4:.5 B3:1 G#3:2 | A3:1.5 B3:.5 C4:1 A4:1 | G4:.5 E4:.5 C#4:1 r:2 | F4:1.5 E4:.5 D4:1 A3:1 | C4:1.5 B3:.5 A3:2 | D#4:1 F#4:1 A4:1 F#4:1 | G#4:1 B4:1 r:1 G4:1",.8)
tr.s(6,"B4:.5 C5:.5 B4:1",.6);tr.s(14,"E5:.5 G5:.5 E5:.5 C#5:.5",.65);tr.s(22,"C5:.5 E5:.5 C5:1",.6);xi.s(30,"D5:.5 F5:.5 B4:.5 G4:.5",.6)
S.sec('astringuito',8,acc=HA);zumpa(0,"C:4 C:4 G7:4 C:4",.7);spazz(0,8)
fg.s(0,"C3:.5 E3:.5 G3:.5 A3:.5 C4:.5 A3:.5 G3:.5 E3:.5 | D#3:.5 E3:.5 r:.5 C3:.5 G2:1 r:1 | D3:.5 F3:.5 G3:.5 B3:.5 D4:.5 B3:.5 G3:.5 F3:.5 | D#3:.5 E3:.5 r:.5 G2:.5 C3:1 r:1",.85)
xi.s(0,"r:1 G5:.5 r:1.5 G5:.5 r:.5 | r:1 G5:.5 r:.5 E5:.5 G5:.5 C5:.5 r:.5 "*2,.5);zumpa(16,"F:4 F#o7:2 C/G:2 D7:2 G7:2 C:4",.78);cl.s(16,M2,.82);tr.s(16,M2,.6,tr=-12);xi.s(28,"C5:.5 r:.5 r:.5 G5:.5 C6:.5 r:.5 r:1",.65);leg.d(30.5,.5,.8,cow='x')
if __name__=='__main__':
    0 and print(*scontri(S)[:16],sep='\n');'-b' in __import__('sys').argv and bilancia(S);R=esci(S,2.,lv=-18.);rapporto(S,R)

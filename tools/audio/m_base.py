from util import *
S=Song('base',72)
T1="A4:1.5 Bb4:.5 A4:1 D5:1 | C#5:1.5 A4:.5 E4:2 | F4:1.5 G4:.5 C#4:2"
T2="D5:1.5 C5:.5 Bb4:1 F4:1 | A4:1.5 Bb4:.5 C5:2 | Bb4:1.5 A4:.5 G4:1 E4:1 | A4:2 G4:1 C#4:1"
HA="Dm Dm/C Bb:2 Gm:2 A7 Bb F/A Gm6 A7s:2 A7:2"
HA2="Dm A7/C# Dm/F:2 Gm:2 A7 Bb F/A Gm6 A7"
HB="F C/E Dm Bb F/A Gm7 C7s C:2 A7:2"
car=S.t('carillon','car',g=-1,send={'chiesa':-9},hum=.012)
pno=S.t('piano','pno',g=-6,send={'sala':-10},fx=lambda x:peak(x,3000,3,.7),hum=.012,w=.8)
arp_=S.t('arpa','arpa',g=-7,pan=.35,send={'sala':-7},hum=.01)
vc=S.t('cello','vlc',g=-3,pan=.2,send={'sala':-6},legato=1.06)
va=S.t('viole','vle',g=-11,pan=.3,send={'sala':-5},legato=1.05)
vi=S.t('violini','vni',g=-11,pan=-.35,send={'sala':-4},legato=1.05)
sol=S.t('flauto','fldA',g=-3,pan=-.15,send={'sala':-5},legato=1.0)
co=S.t('coro','coroU',g=-13,send={'chiesa':-4})
cali=S.t('calici','cali',g=-15,send={'chiesa':-6},pan=-.2)
cb=S.t('basso','cb',g=-8,send={'sala':-10})
gc=S.t('cuore',None,g=-8,send={'sala':-6},fx=lambda x:lp(x,400,2))
kal=S.t('kalimba','kal',g=-10,pan=-.4,send={'sala':-8})
# 0: il carillon da solo, dieci note. l'undicesima manca
S.sec('intro',5,acc='Dm')
car.m(0,T1,.62);car.n(14,.5,midi('C#4'),.25,mel=1)
cali.s(0,"D5:8 A4:8",.4);co.s(8,"D4+A3:6 C#4+A3:5",.35)
gc.d(16,.5,.5,gc='x.......');pno.n(16,4,midi('D2'),.45);pno.n(16,4,midi('A2'),.35)
# A: il pianoforte lo accompagna
S.sec('A',8,acc=HA)
arp(pno,0,HA,'0 2 3 4 3 2 1 2',.5,38,62,.42,1.1);basso(pno,0,HA,'R:4',.5,26)
car.m(0,T1,.6);pno.m(0,T1,.5);car.m(16,T2,.55);pno.m(16,T2,.55)
pads(va,16,"Bb F/A Gm6 A7s:2 A7:2",.35,57,3);cb.s(16,"Bb1:4 A1:4 G1:4 A1:4",.4);kal.d(0,.5,.4)
arp(kal,16,"Bb F/A Gm6 A7",'. . 2 . . 3 . 1',.5,62,86,.4)
# B: si apre, violoncello, speranza
S.sec('B',8,acc=HB)
vc.m(0,"C4:1.5 D4:.5 F4:2 | E4:1.5 F4:.5 G4:2 | A4:1.5 G4:.5 F4:1 D4:1 | D4:1 C4:1 Bb3:2 | C4:1.5 A3:.5 F3:2 | G3:1 A3:1 Bb3:1 D4:1 | C4:3 Bb3:1 | C4:2 C#4:2",.62,sw='<>')
arp(arp_,0,HB,'0 1 2 3 4 3 2 1',.5,48,76,.55,1.6);basso(pno,0,HB,'R:2 5:2:.7',.42,29)
pads(vi,0,HB,.3,69,3);pads(va,0,HB,.32,58,3);cb.s(0,"F1:4 E1:4 D1:4 Bb1:4 A1:4 G1:4 C2:4 C2:2 A1:2",.4)
arp(kal,16,"F/A Gm7 C7s C:2 A7:2",'. 3 . 2 . 4 . 2',.5,62,84,.4)
# A2: il tema passa al flauto dolce, sotto un battito
S.sec('A2',8,acc=HA2)
sol.m(0,T1,.6);car.m(8.0,"F5:1.5 G5:.5 C#5:2",.4);vi.m(16,T2,.5,sw='<>');sol.m(16,T2,.4)
arp(pno,0,HA2,'0 2 1 3 2 4 3 2',.5,45,67,.42,1.1);basso(pno,0,HA2,'R:4',.5,26)
pads(va,0,HA2,.36,57,3);vc.s(0,"D3:4 C#3:4 F3:2 G3:2 A3:4 Bb2:4 A2:4 G2:4 A2:4",.5);co.s(16,"Bb3+D4+F4:4 A3+C4+F4:4 Bb3+D4+E4:4 A3+C#4+E4:4",.4)
gc.d(0,.5,.42,gc='x..o....'*8)
arp(arp_,16,"Bb F/A Gm6 A7",'0 2 4 5 6 5 4 2',.5,50,80,.45,1.4)
# C: resta solo il respiro, poi si torna al carillon
S.sec('C',6,acc="Dm Dm/C Bb Gm A7s A7")
co.s(0,"D4+F4+A4:8 D4+F4+Bb4:4 D4+G4+Bb4:4 D4+E4+A4:4 C#4+E4+A4:4",.42);cali.s(0,"A5:8 F5:4 G5:4 E5:8",.4);vc.s(0,"D3:4 C3:4 Bb2:4 G2:4 A2:8",.45,sw='<>')
pno.s(0,"D2+A2:4 C2+A2:4 Bb1+F2:4 G1+D2:4 A1+E2:8",.42);pno.m(2,"r:0 A5:1 F5:5 A5:1 E5:3 r:2 D5:1 Bb4:3 r:2 D5:1 G4:1",.35);car.m(18,"E5:1 A4:2 G5:1 E5:1 C#5:1",.35)
if __name__=='__main__':
    '-b' in __import__('sys').argv and bilancia(S);R=esci(S,4.,lv=-18.5,A=lambda x:shelf(shelf(x,1800,3),5000,4));rapporto(S,R)

from inst import *
import inst
N=r'(?P<n>[A-Ga-g][#b]?-?\d)'
SI=V+'Idiophones/Struck Idiophones/';EB=V+'Aerophones/Edge-blown Aerophones/';ZI=V+'Chordophones/Zithers/';KBG=K+'black-and-green-guitars/Samples/';KBB=K+'black-and-blue-basses/Samples/'
DYN={'p':1,'mp':1.5,'mf':2,'f':3,'ff':4}
S='Strings/'
OCT=json.load(open('cache/oct.json')) if os.path.exists('cache/oct.json') else {}
DEF={
# archi
'vni':(O+S+'Violin Section/susVib/*.wav','susVib_'+N+r'_v(?P<v>\d)',dict(a=.09,r=.3,loop=True)),
'vniT':(O+S+'Violin Section/Trem/*.wav','Trem_'+N+r'_v(?P<v>\d)',dict(a=.05,r=.25,loop=True)),
'vniS':(O+S+'Violin Section/Spic/*.wav','Spic_'+N+r'_v(?P<v>\d)',dict(r=.15)),
'vniP':(O+S+'Violin Section/Pizz/*.wav','Pizz_'+N+r'_v(?P<v>\d)',dict(r=.2)),
'vle':(O+S+'Viola Section/susvib/*.wav','susvib_'+N+r'_v(?P<v>\d)',dict(a=.09,r=.3,loop=True)),
'vleT':(O+S+'Viola Section/trem/*.wav','trem_'+N+r'_v(?P<v>\d)',dict(a=.05,r=.25,loop=True)),
'vleS':(O+S+'Viola Section/spic/*.wav','spic_'+N+r'_v(?P<v>\d)',dict(r=.15)),
'vlc':(O+S+'Cello Section/susvib/*.wav','susvib_'+N+r'_v(?P<v>\d)',dict(a=.08,r=.3,loop=True)),
'vlcT':(O+S+'Cello Section/trem/*.wav','trem_'+N+r'_v(?P<v>\d)',dict(a=.05,r=.25,loop=True)),
'vlcS':(O+S+'Cello Section/spic/*.wav','spic_'+N+r'_v(?P<v>\d)',dict(r=.15)),
'vlcP':(O+S+'Cello Section/pizzT/*.wav','pizzT_'+N+r'_v(?P<v>\d)',dict(r=.25)),
'cb':(O+S+'Solo Contrabass/SusVib/*.wav','SusVib_'+N+r'_v(?P<v>\d)',dict(a=.08,r=.3,loop=True)),
'cbP':(O+S+'Solo Contrabass/Pizz/*.wav','Pizz_'+N+r'_v(?P<v>\d)',dict(r=.25)),
'cbS':(O+S+'Solo Contrabass/Spic/*.wav','Spic_'+N+r'_v(?P<v>\d)',dict(r=.15)),
'vln':(O+S+'Solo Violin/Arco Vib/*.wav','ArcoVib_'+N+r'_(?P<v>\w+)\.',dict(a=.06,r=.22,loop=True,vmap=DYN)),
'vlnS':(O+S+'Solo Violin/spic/*.wav','spic_'+N+r'_v(?P<v>\d)',dict(r=.12)),
'arpa':(O+S+'Harp/*.wav','KSHarp_'+N+'_',dict(r=.5)),
'arpaF':(V+'Chordophones/Composite Chordophones/Folk Harp/*.wav','Normal_'+N+r'_v(?P<v>\d)',dict(r=.4)),
'arco':(K+'meatbass/Samples/arco/*.wav',N+r'_vl(?P<v>\d)',dict(a=.04,r=.2,loop=True)),
'bpz':(K+'meatbass/Samples/pizz/*.wav',N+r'_vl(?P<v>\d)',dict(r=.2)),
# fiati
'corno':(O+'Brass/F Horn/sus/*.wav','sus_'+N+r'_v(?P<v>\d)',dict(a=.05,r=.25,loop=True)),
'tbn':(O+'Brass/Tenor Trombone/sus/*.wav','sus_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.2,loop=True)),
'tbnS':(O+'Brass/Tenor Trombone/stac/*.wav','stac_'+N+r'_v(?P<v>\d)',dict(r=.15)),
'tba':(O+'Brass/Tuba/sus/*.wav','sus_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.2,loop=True)),
'tbaS':(O+'Brass/Tuba/stac/*.wav','stac_'+N+r'_v(?P<v>\d)',dict(r=.15)),
'trb':(O+'Brass/Trumpet/susvib/*.wav','susvib_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.2,loop=True)),
'trbM':(O+'Brass/Trumpet/harmonM-sus/*.wav','sus_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.2,loop=True)),
'fg':(O+'Woodwinds/Bassoon/vib/*.wav','Bassoon_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.15,loop=True)),
'fgS':(O+'Woodwinds/Bassoon/stac/*.wav','Bassoon_'+N+r'_v(?P<v>\d)',dict(r=.1)),
'cl':(O+'Woodwinds/Clarinet/susLong/*.wav','susLong_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.15,loop=True)),
'clS':(O+'Woodwinds/Clarinet/stac/*.wav','stac_'+N+r'_v(?P<v>\d)',dict(r=.1)),
'fl':(O+'Woodwinds/Flute/susvib/*.wav','susvib_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.18,loop=True)),
'ob':(O+'Woodwinds/Oboe/Vib/*.wav','Vib_'+N+r'_v(?P<v>\d)',dict(a=.03,r=.18,loop=True)),
'fldA':(EB+'Baroque Alto Recorder/SusVib/*.wav','SusVib_'+N,dict(a=.02,r=.12,loop=True)),
'fldB':(EB+'Baroque Bass Recorder/SusVib/*.wav','SusVib_'+N,dict(a=.02,r=.15,loop=True)),
'oca':(EB+'Ocarina, Typical/Sustains/SusVib/*.wav','SusVib_'+N,dict(a=.02,r=.12,loop=True)),
'org':(EB+'Pipe Organ/Loud/*.wav','Man3Open_'+N,dict(a=.02,r=.25,loop=True)),
'orgQ':(EB+'Pipe Organ/Quiet/*.wav','Man3Quiet_'+N,dict(a=.03,r=.3,loop=True)),
'orgP':(EB+'Pipe Organ/Loud Pedal/*.wav','Pedal_'+N,dict(a=.02,r=.25,loop=True)),
'orgR':(EB+'Renaissance Organ/Full/*.wav','Room_'+N,dict(a=.01,r=.15,loop=True)),
'arm':(V+'Aerophones/Free Aerophones/Harmonica-Hohner-Special20-C/Sustains/Vib/*.wav','Vib_'+N,dict(a=.02,r=.12,loop=True)),
'armN':(V+'Aerophones/Free Aerophones/Harmonica-Hohner-Special20-C/Sustains/Normal/*.wav','_'+N+r'\.',dict(a=.02,r=.12,loop=True)),
# tasti e corde
'pno':(ZI+'Upright Piano, Knight/Sustains/*.wav',r'vl(?P<v>\d)_rr\d_'+N,dict(r=.35)),
'gran':(ZI+'Grand Piano, Kawai/Sustains/*.wav',None,dict(r=.4)),
'clav':(ZI+'Harpsichord, French/Sustains/*.wav','Normal_'+N,dict(r=.12)),
'clavF':(ZI+'Harpsichord, Flemish/Sustains/Low/*.wav',None,dict(r=.12)),
'salt':(ZI+'Psaltery, Bowed and Plucked/Pluck/*.wav','Psaltery_'+N,dict(r=.4)),
'saltA':(ZI+'Psaltery, Bowed and Plucked/LongBow/*.wav','Psaltery_'+N,dict(a=.05,r=.4,loop=True)),
'dan':(ZI+'Dan Tranh/Normal/*.wav','^'+N+r'_(?P<v>\w+?)_',dict(r=.3,vmap=DYN)),
'danT':(ZI+'Dan Tranh/Tremolo/*.wav','^'+N,dict(r=.3)),
'danV':(ZI+'Dan Tranh/Vibrato/*.wav','^'+N,dict(r=.3)),
'strum':(V+'Chordophones/Composite Chordophones/Strumstick/Finger/*.wav',None,dict(r=.3)),
'chS':(KBG+'black/stac/*.wav','staccato_'+N,dict(r=.05,trim=True)),
'ch':(KBG+'black/ord/*.wav','twang_'+N+r'_(?P<v>\w+?)_',dict(r=.12,vmap=DYN)),
'chG':(KBG+'green/ord/*.wav','twang_'+N+r'_(?P<v>\w+?)_',dict(r=.15,vmap=DYN)),
'bas':(KBB+'darkblack/reg/*.wav','darkblack_'+N+r'_(?P<v>\w+?)_',dict(r=.08,vmap=DYN)),
'basS':(KBB+'darkblack/stac/*.wav','darkblack_'+N,dict(r=.05)),
'basB':(KBB+'babyblue/reg/*.wav','babyblue_'+N+r'_(?P<v>\w+?)_',dict(r=.08,vmap=DYN)),
# percussioni intonate
'glk':(SI+'Glockenspiel/*.wav',r'glock_(?P<v>\w+)_'+N,dict(r=.6,vmap={'soft':1,'quiet':1,'medium':2,'med':2,'loud':3})),
'mar':(SI+'Marimba/*.wav','Outrigger_'+N+r'_(?P<v>\w+?)_',dict(r=.3,vmap={'soft':1,'med':2,'loud':3})),
'xil':(SI+'Xylophone/Medium Mallets/*.wav',None,dict(r=.2)),
'vibB':(SI+'Vibraphone/Bowed/*.wav','bowed_'+N,dict(a=.1,r=.6,loop=True)),
'vib':(SI+'Vibraphone/Soft Mallets/*.wav',None,dict(r=.5)),
'bal':(SI+'Balafon/Traditional Mallet/*.wav','tradM_'+N+r'_vl(?P<v>\d)',dict(r=.2)),
'chime':(SI+'Hand Chimes/*.wav','sus_'+N,dict(r=.6)),
'camp':(SI+'Tubular Bells 1/*.wav','chimes_'+N+r'_(?P<v>\w+)_rr',dict(r=1.,vmap={'pp':1,'p':1,'mf':2,'f':3,'ff':4,'fff':4,'mp':2})),
'kal':(V+'Idiophones/Plucked Idiophones/Kalimba, Kenya/*.wav','MainSpirit_'+N,dict(r=.4)),
'kalT':(V+'Idiophones/Plucked Idiophones/Kalimba, Tanzania/*.wav','Main_'+N,dict(r=.4)),
'mbi':(V+'Idiophones/Plucked Idiophones/Mbira dzaVadzimu Nyamaropa, Zimbabwe, Low B/*.wav',None,dict(r=.4)),
'cali':(V+'Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow/*.wav','glass\\d_'+N,dict(a=.25,r=.8,loop=True)),
'tim':None,
}
_I={}
def I(k):
    if k not in _I:
        p,rx,kw=DEF[k];rx=rx or r'(?:^|[_ -])'+N+r'(?:[_ .-]|$)';_I[k]=Inst(p,rx,oct=OCT.get(k,0),**kw);_I[k].nome=k
    return _I[k]
if __name__=='__main__':
    from collections import Counter
    out={}
    for k in DEF:
        if not DEF[k]:continue
        try:x=I(k)
        except Exception as e:print(k,'ERR',str(e)[:150]);continue
        C=Counter();dv=[]
        ks=list(x.keys)
        for n in ks:
            f=x.z[n][sorted(x.z[n])[-1]][0];d=tune(f,n);sc=inst._tn[os.path.relpath(f,R)][1];b=max(sc,key=lambda q:q[0]);C[b[1]]+=1;dv.append(d)
        dv=np.array(dv);print(f"{k:6s} note {len(ks):3d} {ks[0]}-{ks[-1]} strati {len(x.vs)} ottava {dict(C)} scarto med {np.median(dv):+.2f} max {np.abs(dv).max():.2f} >.35: {int((np.abs(dv)>.35).sum())}",flush=True)
        _wc.clear() if False else None
    savetune()

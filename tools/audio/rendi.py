"""rende gli effetti: python3 rendi.py [nome|pacchetto ...]"""
import sys,importlib,time
from fx import *
import fx
for m in('sfx_a','sfx_b','sfx_c','sfx_d','sfx_s'):
    if os.path.exists(m+'.py'):importlib.import_module(m)
os.makedirs('fxout',exist_ok=True)
def rendi(nm):
    g=G[nm];o=[]
    for i in range(g['n']):
        dsp_seed(nm,i);x=cura(g['fn'](i),g['lv']+corr(nm,g),g['st']);sf.write(f'fxout/{nm}~{i}.wav',x,SR,subtype='FLOAT');o.append(x)
    return o
def corr(nm,g):
    """i momenti grandi stanno 6-7 dB sopra la musica, non 10"""
    S={'ev_start':0,'ev_charge':0,'ev_boom':0,'ev_mile':0,'ev_done':0,'male':0,'maleF':-5,'cuore':5,'para':0,'allarme':4,'fulmine':-3,'fulmineS':-2.5,'ventaglio':-2,'perforante':-1.5,'sonico':-1,'gelS':-1,'f_fly1':-6,'f_fly2':-4,'f_fly3':-5,'r_ign':-4,'r_boost':-5}
    if nm in S:return S[nm]
    if nm[:3]=='amb' or re.match(r'[ve]\d_',nm):return 0
    if nm[:7]=='b_morte':return -6.5
    if g['p'][0]=='p' or nm[:2]=='b_':return -4.5
    if nm in('erutta','surge','boomG','maleF','muori','nonAncora','rg_blast'):return -3
    return -2.5 if g['st'] else 0
def dsp_seed(nm,i):
    import dsp;dsp.rng.bit_generator.state=np.random.default_rng(hash_(nm)+i).bit_generator.state
if __name__=='__main__':
    q=sys.argv[1:];t=0
    for nm in G:
        if q and nm not in q and G[nm]['p'] not in q:continue
        try:o=rendi(nm)
        except Exception as e:print('ERR',nm,repr(e)[:160]);continue
        t+=sum(len(x)/SR for x in o);print(f"{nm:12s} x{len(o)} {len(o[0])/SR:.2f}s picco {np.abs(o[0]).max():.2f} liv {livello(o[0]):.0f} {bands(o[0])}")
    print('totale',round(t,1),'s');json.dump({k:{a:b for a,b in v.items() if a!='fn'} for k,v in G.items()},open('fxout/indice.json','w'))

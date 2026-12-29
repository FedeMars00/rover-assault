import importlib,sys
from util import *
import m_luoghi
for f in ['m_base','m_robigo','m_zarko','b_fameterna','m_manes','b_candore','m_persona','b_dilago','m_favilla','b_deriva','m_augura','b_numen']:
    try:S=importlib.import_module(f).S
    except AssertionError as e:print(f,'GRIGLIA',e);continue
    for n,b in S.secs:
        for t in S.T.values():
            for x in t.ev.get(n,[]):
                if x[0]>=b-1e-6:print(f,n,t.name,'nota oltre la fine',x[0],b);break

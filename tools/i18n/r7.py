import sys;sys.path.insert(0,'/home/claude/tools/i18n');from ap import apply
apply('/home/claude/rover-assault/src/src_arena.js',[
("toast('Cerchio rosso sotto di te: cambia corsia!','warn')","toast($t('Cerchio rosso sotto di te: cambia corsia!','Red circle under you: switch lanes!'),'warn')"),
("banner('Scudo attivo','Distruggi i nuclei')","banner($t('Scudo attivo','Shield up'),$t('Distruggi i nuclei','Destroy the cores'))"),
("banner(B.name,b.vt?'Variante: '+b.vt:B.sub)","banner(B.name,b.vt?$t('Variante: ','Variant: ')+b.vt:B.sub)"),
("banner('Scudo distrutto','')","banner($t('Scudo distrutto','Shield down'),'')"),
("banner('Furia!',B.name)","banner($t('Furia!','Rage!'),B.name)"),
("banner('Boss sconfitto',BOSS[c.pl].name)","banner($t('Boss sconfitto','Boss defeated'),BOSS[c.pl].name)"),
])

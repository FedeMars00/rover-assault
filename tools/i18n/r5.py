import sys;sys.path.insert(0,'/home/claude/tools/i18n');from ap import apply
apply('/home/claude/rover-assault/game.js',[
("toast('Nuova voce nel bestiario: '+bxInfo(id).name,'good')","toast($t('Nuova voce nel bestiario: ','New bestiary entry: ')+bxInfo(id).name,'good')"),
("toast('Dossier completo: '+i.name,'good')","toast($t('Dossier completo: ','Dossier complete: ')+i.name,'good')"),
("x.fillStyle='#ff9a2a';x.fillText('DA ZARKO',128,34);x.shadowBlur=4;x.shadowColor='#ffc83d';x.fillStyle='#fff0c8';x.fillText('DA ZARKO',128,34);","const tt=$t('DA ZARKO','ZARKO’S');x.fillStyle='#ff9a2a';x.fillText(tt,128,34);x.shadowBlur=4;x.shadowColor='#ffc83d';x.fillStyle='#fff0c8';x.fillText(tt,128,34);"),
(" draw();try{document.fonts.load('700 36px \"Chakra Petch\"').then(draw,()=>{})}catch(e){}"," draw();r.signDraw=draw;try{document.fonts.load('700 36px \"Chakra Petch\"').then(draw,()=>{})}catch(e){}"),
])

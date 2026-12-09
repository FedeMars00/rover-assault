import sys;sys.path.insert(0,'/home/claude/tools/i18n');from ap import apply
apply('/home/claude/rover-assault/game.js',[
("c.textContent='VIA!';","c.textContent=$t('VIA!','GO!');"),
("banner(PL.name,`Giro 1 · ${WV.n}`,1)","banner(PL.name,`${$t('Giro','Loop')} 1 · ${WV.n}`,1)"),
("const OPTL={mus:()=>'MUSICA '+(SV.mus?'SÌ':'NO'),sfx:()=>'SUONI '+(SV.sfx?'SÌ':'NO'),fx:()=>'EFFETTI VISIVI '+(SV.fx?'SÌ':'NO'),eco:()=>'FPS '+(SV.eco?'30':'60'),side:()=>'ARMI: '+(armRight()?'A DESTRA':'A SINISTRA'),vib:()=>'VIBRAZIONE '+(SV.vib===0?'NO':'SÌ')};",
 "const YN=v=>v?$t('SÌ','ON'):$t('NO','OFF');\nconst OPTL={mus:()=>$t('MUSICA ','MUSIC ')+YN(SV.mus),sfx:()=>$t('SUONI ','SOUND ')+YN(SV.sfx),fx:()=>$t('EFFETTI VISIVI ','VISUAL EFFECTS ')+YN(SV.fx),eco:()=>'FPS '+(SV.eco?'30':'60'),side:()=>$t('ARMI: ','WEAPONS: ')+(armRight()?$t('A DESTRA','RIGHT'):$t('A SINISTRA','LEFT')),vib:()=>$t('VIBRAZIONE ','VIBRATION ')+YN(SV.vib!==0),lang:()=>EN?'LANGUAGE: ENGLISH':'LINGUA: ITALIANO'};"),
("ui('oVis').textContent='VISTA '+(SV.vis==='nitida'?'NITIDA':'RETINO');","ui('oVis').textContent=$t('VISTA ','VIEW ')+(SV.vis==='nitida'?$t('NITIDA','SHARP'):$t('RETINO','DITHER'));"),
("h.textContent=(SV.eco?'30 FPS: consuma meno batteria. ':'60 FPS: massima fluidità. ')+(SV.fx?'Effetti visivi completi.':'Effetti visivi ridotti: niente scossoni, meteo e particelle decorative.')}",
 "h.textContent=(SV.eco?$t('30 FPS: consuma meno batteria. ','30 FPS: saves battery. '):$t('60 FPS: massima fluidità. ','60 FPS: maximum smoothness. '))+(SV.fx?$t('Effetti visivi completi.','Full visual effects.'):$t('Effetti visivi ridotti: niente scossoni, meteo e particelle decorative.','Reduced visual effects: no screen shake, weather or decorative particles.'))}"),
("toast(SV.vis==='nitida'?'Vista nitida: meno retinatura, più dettaglio':'Vista Retino: stile pieno')","toast(SV.vis==='nitida'?$t('Vista nitida: meno retinatura, più dettaglio','Sharp view: less dither, more detail'):$t('Vista Retino: stile pieno','Dither view: full style'))"),
("toast(SV.eco?'30 FPS: meno consumo di batteria':'60 FPS: massima fluidità','good')","toast(SV.eco?$t('30 FPS: meno consumo di batteria','30 FPS: lower battery use'):$t('60 FPS: massima fluidità','60 FPS: maximum smoothness'),'good')"),
("toast(SV.fx?'Effetti visivi attivi':'Effetti visivi ridotti: restano quelli utili per giocare','good')","toast(SV.fx?$t('Effetti visivi attivi','Visual effects on'):$t('Effetti visivi ridotti: restano quelli utili per giocare','Visual effects reduced: only the ones you need to play remain'),'good')"),
(" else if(o==='vib'){"," else if(o==='lang'){setLang(EN?'it':'en');return}\n else if(o==='vib'){"),
])

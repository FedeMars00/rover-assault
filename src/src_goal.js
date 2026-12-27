//@@DATA
/* COMPLETAMENTO FINO AL 111% (6.1.0, richiesta utente: il rover e' il numero 11). 100 punti di scoperta + 11 di bravura.
   CPW: peso di ogni voce della scoperta (somma 100); go = dove porta il tocco. Le soglie le decide cpCats. */
const CPW=[
 {k:'pl',w:10,c:0xffb000,go:'pl',n:['Pianeti completati','Planets completed','Planetas completados']},
 {k:'asc',w:10,c:0xff6a3d,go:'pl',n:['Boss ascesi battuti','Ascended bosses beaten','Jefes ascendidos vencidos']},
 {k:'bx',w:18,c:0x7dffb0,go:'bx',n:['Bestiario: schede complete','Bestiary: complete dossiers','Bestiario: fichas completas']},
 {k:'it',w:14,c:0x00e5ff,go:'ar',n:['Oggetti e armi trovati','Items and weapons found','Objetos y armas encontrados']},
 {k:'cb',w:10,c:0xc6a8ff,go:'ar',n:['Combinazioni scoperte','Combos discovered','Combinaciones descubiertas']},
 {k:'tf',w:8,c:0x9ad86a,go:'ar',n:['Trasformazioni del rover','Rover transformations','Transformaciones del rover']},
 {k:'w10',w:8,c:0xffd27a,go:'ar',n:['Armi portate al Lv.10','Weapons taken to Lv.10','Armas llevadas al Lv.10']},
 {k:'ul',w:8,c:0xff8ae0,go:'ar',n:['Sblocchi coi nuclei','Core unlocks','Desbloqueos con núcleos']},
 {k:'zk',w:6,c:0xff9a2a,go:'ar',n:['Oggetti diversi comprati da Zarko','Different items bought from Zarko','Objetos distintos comprados a Zarko']},
 {k:'rv',w:4,c:0x8ab8ff,go:'ha',n:['Rover e corse intere','Rovers and full runs','Rovers y partidas completas']},
 {k:'cz',w:4,c:0xffc83d,go:'ar',n:['Premi del Casinò','Casino prizes','Premios del Casino']},
];
const CPZK=30;/* comprare TUTTI gli oggetti da Zarko vorrebbe dire centinaia di corse: ne bastano trenta diversi */
//@@CODE
/* ================= COMPLETAMENTO =================
 SV.w10 armi portate al Lv.10, SV.zb oggetti comprati da Zarko, SV.br bravura {b0..b4 boss del pianeta senza farsi colpire, a0..a4 ascesi, all corsa intera}. Il resto si legge dal salvataggio. */
SV.w10=SV.w10||{};SV.zb=SV.zb||{};SV.br=SV.br||{};
const cpN=(o,L)=>{let n=0;for(const k of L)if(o&&o[k])n++;return n},CPL=[0,1,2,3,4];
/* bestiario a tre gradini (richiesta utente): incontrato, ucciso, ucciso k volte (scheda intera) */
const cpBx=id=>{const r=SV.bx[id],q=bxInfo(id);return !r?0:r.k>=q.k?3:r.k>0?2:1};
let cpAll=null;const cpIds=()=>cpAll||(cpAll=CPL.flatMap(bxList));
function cpCats(){let st=0,dn=0;const B=cpIds();for(const id of B){const s=cpBx(id);st+=s;if(s===3)dn++}
 const W=WORDER.filter(k=>k!=='drone'),R0=AORDER.filter(k=>k!=='telaio'),cb=SV.cbd||{},U=Object.keys(RKU),zb=Object.keys(SV.zb).filter(k=>RGI[k]).length;
 const v={pl:[cpN(SV.imp,CPL),5],asc:[cpN(SV.ascW,CPL),5],bx:[dn,B.length,st/(B.length*3)],it:[rgFound(0)+rgFound(1),rgFound(2)],cb:[RGC.filter(c=>cb[c.a+'+'+c.b]).length,RGC.length],tf:[cpN(SV.tfd,Object.keys(RGF)),Object.keys(RGF).length],
  w10:[cpN(SV.w10,W),W.length],ul:[U.filter(rkOpen).length,U.length],zk:[Math.min(CPZK,zb),CPZK],/* undici: cinque rover da sbloccare e sei corse intere, una per rover */rv:[R0.filter(k=>SV.armors[k]!=null).length+AORDER.filter(k=>SV.rw[k]).length,11],cz:[cpN(SV.cp,Object.keys(CZP)),5]};
 return CPW.map(c=>({c,n:v[c.k][0],t:v[c.k][1],f:v[c.k][2]!=null?v[c.k][2]:v[c.k][0]/v[c.k][1]}))}
const cpSkill=()=>Object.keys(SV.br).filter(k=>SV.br[k]).length;
function cpPct(L){let s=0,all=true;for(const q of L||cpCats()){s+=q.c.w*q.f;if(q.f<1)all=false}return (all?100:Math.min(99,Math.floor(s+1e-6)))+cpSkill()}
/* bravura: chiamata quando il boss del pianeta cade (rkBoss) e a corsa vinta (rgWin) */
function cpBr(k,t){if(SV.br[k])return;SV.br[k]=1;save();setTimeout(()=>{toast(t+' · +1%','good');SND.unlock()},2600)}
function cpBoss(){if(RX.bh||!run)return;const p=SV.planet,n=BOSS[p].name;if(run.asc)cpBr('a'+p,$t(`${n} asceso senza farti colpire`,`Ascended ${n} without getting hit`,`${n} ascendido sin que te toquen`));else cpBr('b'+p,$t(`${n} senza farti colpire`,`${n} without getting hit`,`${n} sin que te toquen`))}
function cpWin(){if(run&&!run.hq)cpBr('all',$t('Un pianeta intero senza farti colpire','A whole planet without getting hit','Un planeta entero sin que te toquen'))}
/* traguardo piu' vicino: quello con la frazione piu' alta tra cose che si possono fare subito */
function cpNext(){let b=null;const put=(f,t,go)=>{if(f<1&&(!b||f>b.f))b={f,t,go}};
 for(const id of cpIds()){const r=SV.bx[id];if(!r)continue;const q=bxInfo(id);if(r.k<q.k)put(r.k/q.k,`${$t('Scheda di','Dossier:','Ficha de')} ${q.name} ${r.k}/${q.k}`,'bx')}
 {const id=AORDER.find(k=>SV.armors[k]==null);if(id)put(.32,rgT(RV[id].t),'ha');else{const w=AORDER.find(k=>!SV.rw[k]);if(w)put(.4,$t(`Corsa intera con ${ARMORS[w].name}`,`Full run with ${ARMORS[w].name}`,`Partida completa con ${ARMORS[w].name}`),'pl')}}
 if(rkCan())put(.6,$t('Hai nuclei da spendere','You have cores to spend','Tienes núcleos para gastar'),'ar');
 const p=CPL.find(i=>!(SV.imp&&SV.imp[i]));if(p!=null)put(.35+.5*ptBest(p)/100,$t(`Batti ${BOSS[p].name} su ${PLANETS[p].name}`,`Beat ${BOSS[p].name} on ${PLANETS[p].name}`,`Vence a ${BOSS[p].name} en ${PLANETS[p].name}`),'pl');
 else{const a=CPL.find(i=>!(SV.ascW&&SV.ascW[i]));if(a!=null)put(.5,$t(`Batti ${BOSS[a].name} asceso`,`Beat ascended ${BOSS[a].name}`,`Vence a ${BOSS[a].name} ascendido`),'pl')}
 if(!b){const s=CPL.find(i=>!SV.br['b'+i]);if(s!=null)put(.2,$t(`Batti ${BOSS[s].name} senza farti colpire`,`Beat ${BOSS[s].name} without getting hit`,`Vence a ${BOSS[s].name} sin que te toquen`),'pl')}
 return b}
/* barra: dieci tacche da 10 punti piu' undici tacche sottili di bravura */
function cpBar(L){const k=cpSkill();let s=0;for(const q of L)s+=q.c.w*q.f;return `<span class="cpB"><i class="m"><b style="transform:scaleX(${(Math.min(100,s)/100).toFixed(3)})"></b></i><i class="x">${Array.from({length:11},(_,i)=>`<u class="${i<k?'f':''}"></u>`).join('')}</i></span>`}
function cpHub(){const L=cpCats(),n=cpNext(),p=cpPct(L),el=ui('hCp');el.innerHTML=`<span class="cpT"><b>${p}<em>%</em></b><span><small>${$t('COMPLETAMENTO','COMPLETION','COMPLETADO')}</small><u>${p>=111?$t('Undici su undici. Non resta niente.','Eleven out of eleven. Nothing left.','Once de once. No queda nada.'):n?n.t:$t('Resta solo la bravura','Only skill is left','Solo queda la destreza')}</u></span></span>${cpBar(L)}`;
 el.setAttribute('aria-label',`${$t('Completamento','Completion','Completado')} ${p}%`)}
function cpRender(){objRender();const L=cpCats(),p=cpPct(L),B=SV.br,nm=i=>i<SV.planets?BOSS[i].name:'???',row=(ok,t)=>`<div class="cps${ok?' ok':''}"><i></i><span>${t}</span></div>`;
 ui('cpV').innerHTML=`<div class="cpH"><b>${p}<em>%</em></b><span>${$t('Con tutto scoperto arrivi a 100. Gli ultimi undici si prendono senza farsi colpire.','Discover everything to reach 100. The last eleven take not getting hit.','Con todo descubierto llegas a 100. Los últimos once se ganan sin que te toquen.')}</span></div>${cpBar(L)}`+
 L.map(q=>`<button type="button" class="cpR${q.f>=1?' ok':''}" data-go="${q.c.go}" style="--c:${hex(q.c.c)}"><span><b>${$t(...q.c.n)}</b><i><u style="transform:scaleX(${q.f.toFixed(3)})"></u></i></span><em>${q.n}/${q.t}</em></button>`).join('')+
 `<p class="cth">${$t('BRAVURA · SENZA FARSI COLPIRE','SKILL · WITHOUT GETTING HIT','DESTREZA · SIN QUE TE TOQUEN')} <em>${cpSkill()}/11</em></p><div class="cpG">`+CPL.map(i=>row(B['b'+i],nm(i))+row(B['a'+i],nm(i)+' '+$t('asceso','ascended','ascendido'))).join('')+row(B.all,$t('Un pianeta intero','A whole planet','Un planeta entero')).replace('cps','cps w')+'</div>'}
/* fine corsa: quanto e' salita la percentuale */
function cpOver(r){const p=cpPct(),a=r&&r.cp0;if(a==null||p<=a)return '';const m=p>=111&&a<111?$t('Rover Assault completato al 111%. Il numero undici ti saluta.','Rover Assault completed at 111%. Number eleven salutes you.','Rover Assault completado al 111%. El número once te saluda.'):a<100&&p>=100?$t('Hai superato il 100%. Restano solo le prove di bravura.','You’ve passed 100%. Only the skill challenges remain.','Has superado el 100%. Solo quedan las pruebas de destreza.'):'';
 return `<span class="cpO">${$t('Completamento','Completion','Completado')} <b>${a}% ▸ ${p}%</b></span>${m?`<br>${m}`:''}`}
/* ---------- GIOCA: parte subito se il rover e' gia' su quel pianeta; mappa e volo solo quando si cambia (scelta approvata, 27 dicembre 2026) ---------- */
function hubPlay(){if(state!=='menu'||GX.warp)return;audio();const rs=SV.rs&&!SV.rs.dead?SV.rs:null;if(rs&&SV.planet!==rs.pl)SV.planet=rs.pl;
 if(SV.here!=null&&gxHere()===SV.planet&&!(SV.kw&&SV.kw.pl!==SV.planet)){SND.rocketAt&&SND.home('whoosh');startRun();return}
 mNav('pl');setTimeout(()=>{if(state==='menu'&&GX.on)gxLaunch()},650)}
ui('hGo').addEventListener('click',hubPlay);
/* ---------- premio da portare in corsa: un tocco passa al successivo ---------- */
function hubPz(){const el=ui('hPz'),L=Object.keys(CZP).filter(k=>SV.cp[k]);if(!L.length){el.hidden=true;return}el.hidden=false;const I=SV.pf&&SV.cp[SV.pf]?CZP[SV.pf]:null;
 el.style.setProperty('--ic',I?hex(I.col):'#6a7484');el.innerHTML=`<span class="ic">${I?rgIcon(I.ic):'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</span><small>${I?rgT(I.n):$t('Nessun premio','No prize','Ningún premio')}</small>`;el.setAttribute('aria-label',$t('Premio da portare in corsa: ','Prize to carry: ','Premio para llevar: ')+(I?rgT(I.n):$t('nessuno','none','ninguno')))}
ui('hPz').addEventListener('click',()=>{audio();const L=['',...Object.keys(CZP).filter(k=>SV.cp[k])],i=L.indexOf(SV.pf||'');SV.pf=L[(i+1)%L.length];save();SND.home('toggle');hubPz();retrig(ui('hPz'),'pop');if(SV.pf)hgPulse(CZP[SV.pf].col)});
/* ---------- trofei: due mensole appese nell'hangar, boss battuti a sinistra e premi del casino' a destra. Si ricostruiscono solo quando cambia qualcosa ---------- */
function hgTro(){if(!HNG.ok)return;const b=CPL.filter(i=>SV.imp&&SV.imp[i]),z=Object.keys(CZP).filter(k=>SV.cp[k]),key=b.join('')+'|'+b.filter(i=>SV.ascW&&SV.ascW[i]).join('')+'|'+z.join();const r=HNG.r;if(r.trK===key)return;r.trK=key;
 if(r.tro){HNG.sc.remove(r.tro);r.tro.traverse(o=>{if(o.isMesh&&o.userData.own)o.geometry.dispose()})}const g=r.tro=new THREE.Group();HNG.sc.add(g);
 const mt=r.trM||(r.trM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,flatShading:true,roughness:.7,metalness:.1})),ml=r.trL||(r.trL=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,fog:false}));
 const shelf=(sd,n)=>{const q=new THREE.Group();q.position.set(sd*HGS.x,0,HGS.z);q.rotation.y=-sd*.22;g.add(q);const st=new THREE.Group();q.add(st);const rows=n>3?2:1;for(let k=0;k<rows;k++){const y=HGS.y[k];P('box',MS(0x1b2029),1.5,.06,.42,0,y-.04,0,st);P('box',MS(0xd99a1a),1.5,.03,.02,0,y-.04,.22,st)}for(const s of[-1,1])P('box',MS(0x4c5563),.03,6,.03,s*.7,HGS.y[rows-1]+2.96,0,st);if(rows>1)for(const s of[-1,1])P('box',MS(0x4c5563),.03,HGS.y[1]-HGS.y[0],.03,s*.7,(HGS.y[0]+HGS.y[1])/2,0,st);return q},
 at=(o,k,n)=>{const row=k<3?0:1,m=row?n-3:Math.min(3,n),i=row?k-3:k;o.position.set((i-(m-1)/2)*.48,HGS.y[row],0)};
 if(b.length){const q=shelf(-1,b.length);b.forEach((i,k)=>{const o=new THREE.Group();at(o,k,b.length);o.scale.setScalar(SV.ascW&&SV.ascW[i]?.215:.19);q.add(o);const a=wmPart('h_trofei','t'+i),e=wmPart('h_trofei','t'+i+'_g',1);if(a)o.add(new THREE.Mesh(a,mt));if(e)o.add(new THREE.Mesh(e,ml));if(SV.ascW&&SV.ascW[i]){/* asceso battuto: corona d'ambra alla base */P('cyl',GL(0xffb000),2.5,.08,1.5,0,.02,0,o)}})}
 if(z.length){const q=shelf(1,z.length);z.forEach((id,k)=>{const o=new THREE.Group(),m=new THREE.Group();at(o,k,z.length);q.add(o);RGD[id](m);const bx=new THREE.Box3().setFromObject(m),s=bx.getSize(new THREE.Vector3()),c=bx.getCenter(new THREE.Vector3()),f=.36/Math.max(s.x,s.y,s.z,.01);m.position.set(-c.x,-bx.min.y,-c.z);o.add(m);o.scale.setScalar(f)})}
 /* mensole ferme: posizioni cotte nella geometria e una mesh per materiale, senza ombre */
 g.updateMatrixWorld(true);const ms=[];g.traverse(o=>{if(o.isMesh&&o.visible)ms.push(o)});g.clear();for(const o of ms){const m=new THREE.Mesh(o.geometry.clone().applyMatrix4(o.matrixWorld),o.material);m.renderOrder=o.renderOrder;g.add(m)}mergeLeaves(g);g.traverse(o=>{if(o.isMesh)o.userData.own=1})}
const HGS={x:1.5,z:-3.2,y:[2.22,2.8]};

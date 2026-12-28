//@@DATA
/* COMPLETAMENTO FINO AL 111% (6.1.0, richiesta utente: il rover e' il numero 11). 100 punti di scoperta + 11 punti stile.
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
 SV.w10 armi portate al Lv.10, SV.zb oggetti comprati da Zarko, SV.br punti stile {b0..b4 boss del pianeta senza farsi colpire, a0..a4 ascesi, all pianeta intero}. Il resto si legge dal salvataggio. */
SV.w10=SV.w10||{};SV.zb=SV.zb||{};SV.br=SV.br||{};
const cpN=(o,L)=>{let n=0;for(const k of L)if(o&&o[k])n++;return n},CPL=[0,1,2,3,4];
/* dopo la prima vittoria il pianeta resta asceso: chi ha gia' battuto l'asceso senza farsi colpire riceve anche il punto normale, altrimenti irraggiungibile (vecchi salvataggi) */
for(const i of CPL)if(SV.br['a'+i])SV.br['b'+i]=1;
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
/* punti stile: chiamata quando il boss del pianeta cade (rkBoss) e a corsa vinta (rgWin) */
function cpBr(ks,t){const n=ks.filter(k=>!SV.br[k]);if(!n.length)return;for(const k of n)SV.br[k]=1;save();const c=n.length;CPQ.push(t+' · '+(c>1?$t(`+${c} punti stile`,`+${c} style points`,`+${c} puntos de estilo`):$t('+1 punto stile','+1 style point','+1 punto de estilo')))}
/* gli avvisi aspettano la fine della tappa e si leggono durante il volo (o sulla schermata finale): alla morte del boss la coda dei messaggi e' ferma e scadevano prima di comparire.
   .fly li tiene visibili anche nelle sequenze di volo, che nascondono l'interfaccia */
const CPQ=[];
function cpSay(){if(!CPQ.length)return;const L=CPQ.splice(0),b=ui('toasts');let t=900;b.classList.add('fly');for(const m of L){setTimeout(()=>{toast(m,'good');SND.unlock()},t);t+=rdDur(m)+350}setTimeout(()=>b.classList.remove('fly'),t)}
function cpBoss(){CPQ.length=0;if(RX.bh||!run)return;const p=SV.planet,n=BOSS[p].name;if(run.asc)/* vale anche come vittoria normale, se quel punto manca */cpBr(['a'+p,'b'+p],$t(`${n} asceso senza farti colpire`,`Ascended ${n} without getting hit`,`${n} ascendido sin que te toquen`));else cpBr(['b'+p],$t(`${n} senza farti colpire`,`${n} without getting hit`,`${n} sin que te toquen`))}
function cpWin(){if(run&&!run.hq)cpBr(['all'],$t('Un pianeta intero senza farti colpire','A whole planet without getting hit','Un planeta entero sin que te toquen'));cpSay()}
/* traguardo piu' vicino: quello con la frazione piu' alta tra cose che si possono fare subito */
function cpNext(){let b=null;const put=(f,t,go)=>{if(f<1&&(!b||f>b.f))b={f,t,go}};
 for(const id of cpIds()){const r=SV.bx[id];if(!r)continue;const q=bxInfo(id);if(r.k<q.k)put(r.k/q.k,`${$t('Scheda di','Dossier:','Ficha de')} ${q.name} ${r.k}/${q.k}`,'bx')}
 {const id=AORDER.find(k=>SV.armors[k]==null);if(id)put(.32,rgT(RV[id].t),'ha');else{const w=AORDER.find(k=>!SV.rw[k]);if(w)put(.4,$t(`Corsa intera con ${ARMORS[w].name}`,`Full run with ${ARMORS[w].name}`,`Partida completa con ${ARMORS[w].name}`),'pl')}}
 if(rkCan())put(.6,$t('Hai nuclei da spendere','You have cores to spend','Tienes núcleos para gastar'),'ar');
 const p=CPL.find(i=>!(SV.imp&&SV.imp[i]));if(p!=null)put(.35+.5*ptBest(p)/100,$t(`Batti ${BOSS[p].name} su ${PLANETS[p].name}`,`Beat ${BOSS[p].name} on ${PLANETS[p].name}`,`Vence a ${BOSS[p].name} en ${PLANETS[p].name}`),'pl');
 else{const a=CPL.find(i=>!(SV.ascW&&SV.ascW[i]));if(a!=null)put(.5,$t(`Batti ${BOSS[a].name} asceso`,`Beat ascended ${BOSS[a].name}`,`Vence a ${BOSS[a].name} ascendido`),'pl')}
 if(!b){const s=CPL.find(i=>!SV.br['b'+i]);if(s!=null)put(.2,$t(`Batti ${BOSS[s].name} senza farti colpire`,`Beat ${BOSS[s].name} without getting hit`,`Vence a ${BOSS[s].name} sin que te toquen`),'pl')}
 return b}
/* barra: dieci tacche da 10 punti piu' undici tacche sottili dei punti stile */
function cpBar(L){const k=cpSkill();let s=0;for(const q of L)s+=q.c.w*q.f;return `<span class="cpB"><i class="m"><b style="transform:scaleX(${(Math.min(100,s)/100).toFixed(3)})"></b></i><i class="x">${Array.from({length:11},(_,i)=>`<u class="${i<k?'f':''}"></u>`).join('')}</i></span>`}
function cpHub(){const L=cpCats(),n=cpNext(),p=cpPct(L),el=ui('hCp');el.innerHTML=`<span class="cpT"><b>${p}<em>%</em></b><span><small>${$t('COMPLETAMENTO','COMPLETION','COMPLETADO')}</small><u>${p>=111?$t('Undici su undici. Non resta niente.','Eleven out of eleven. Nothing left.','Once de once. No queda nada.'):n?n.t:$t('Restano solo i punti stile','Only style points are left','Solo quedan los puntos de estilo')}</u></span></span>${cpBar(L)}`;
 el.setAttribute('aria-label',`${$t('Completamento','Completion','Completado')} ${p}%`)}
function cpRender(){objRender();const L=cpCats(),p=cpPct(L),B=SV.br,nm=i=>i<SV.planets?BOSS[i].name:'???',row=(ok,t)=>`<div class="cps${ok?' ok':''}"><i></i><span>${t}</span></div>`;
 ui('cpV').innerHTML=`<div class="cpH"><b>${p}<em>%</em></b><span>${$t('Con tutto scoperto arrivi a 100. Gli ultimi undici si prendono senza farsi colpire.','Discover everything to reach 100. The last eleven take not getting hit.','Con todo descubierto llegas a 100. Los últimos once se ganan sin que te toquen.')}</span></div>${cpBar(L)}`+
 L.map(q=>`<button type="button" class="cpR${q.f>=1?' ok':''}" data-go="${q.c.go}" style="--c:${hex(q.c.c)}"><span><b>${$t(...q.c.n)}</b><i><u style="transform:scaleX(${q.f.toFixed(3)})"></u></i></span><em>${q.n}/${q.t}</em></button>`).join('')+
 `<p class="cth">${$t('PUNTI STILE · SENZA FARSI COLPIRE','STYLE POINTS · WITHOUT GETTING HIT','PUNTOS DE ESTILO · SIN DAÑOS')} <em>${cpSkill()}/11</em></p><div class="cpG">`+CPL.map(i=>row(B['b'+i],nm(i))+row(B['a'+i],nm(i)+' '+$t('asceso','ascended','ascendido'))).join('')+row(B.all,$t('Un pianeta intero','A whole planet','Un planeta entero')).replace('cps','cps w')+'</div>'}
/* fine corsa: quanto e' salita la percentuale */
function cpOver(r){const p=cpPct(),a=r&&r.cp0;if(a==null||p<=a)return '';const m=p>=111&&a<111?$t('Rover Assault completato al 111%. Il numero undici ti saluta.','Rover Assault completed at 111%. Number eleven salutes you.','Rover Assault completado al 111%. El número once te saluda.'):a<100&&p>=100?$t('Hai superato il 100%. Restano solo i punti stile.','You’ve passed 100%. Only style points are left.','Has superado el 100%. Solo quedan los puntos de estilo.'):'';
 return `<span class="cpO">${$t('Completamento','Completion','Completado')} <b>${a}% ▸ ${p}%</b></span>${m?`<br>${m}`:''}`}
/* ---------- GIOCA: il volo e l'atterraggio si vedono SEMPRE, anche se il rover e' gia' su quel pianeta (richiesta utente, 27 dicembre 2026; prima si partiva subito). Un tocco salta il volo ---------- */
function hubPlay(){if(state!=='menu'||GX.warp)return;audio();const rs=SV.rs&&!SV.rs.dead?SV.rs:null;if(rs&&SV.planet!==rs.pl)SV.planet=rs.pl;mNav('pl',true);gxLaunch();PP.fade=1;PP.fadeG=0}
/* ---------- il sistema Cardo nella home: striscia coi cinque pianeti. I pianeti sono i modelli della mappa, fotografati una volta (HSY.im) e poi solo ricopiati: niente disegno continuo.
   La mappa si costruisce qui, a home ferma, cosi' GIOCA parte senza inceppi ---------- */
const HSY={im:null,n:-1,k:'',w:0};
const HSB=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function hsyShot(){const N=46,sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(23,1,.1,60),rt=new THREE.WebGLRenderTarget(N,N),px=new Uint8Array(N*N*4),l=new THREE.DirectionalLight(0xffffff,1.5),old=renderer.getRenderTarget(),cc=new THREE.Color(),ca=renderer.getClearAlpha();renderer.getClearColor(cc);
 l.position.set(-3,3.2,4);sc.add(l,new THREE.AmbientLight(0xffffff,.3));cam.position.set(0,1.3,7.4);cam.lookAt(0,0,0);
 HSY.im=GX.pl.map((o,i)=>{const p=o.S.position.clone(),s=o.S.scale.x;sc.add(o.S);o.S.position.set(0,0,0);o.S.scale.setScalar(1);o.S.updateMatrixWorld(true);plFace(o,cam.position,9,0);renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear();renderer.render(sc,cam);renderer.readRenderTargetPixels(rt,0,0,N,N,px);
  GX.sc.add(o.S);o.S.position.copy(p);o.S.scale.setScalar(s);const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),d=x.createImageData(N,N);
  for(let y=0;y<N;y++)for(let q=0;q<N;q++){const a=((N-1-y)*N+q)*4,b=(y*N+q)*4;if(px[a+3]<90)continue;const t=(HSB[(y&3)*4+(q&3)]/15-.5)*30,R3=[0,1,2].map(j=>255*Math.pow(px[a+j]/255,1/2.2)),g=(R3[0]+R3[1]+R3[2])/3;/* sei gradini per colore, retinati, un po' piu' saturi: come nel gioco */for(let j=0;j<3;j++)d.data[b+j]=clamp(Math.round((g+(R3[j]-g)*1.5+t)/42)*42,0,255);d.data[b+3]=255}
  x.putImageData(d,0,0);return c});
 renderer.setRenderTarget(old);renderer.setClearColor(cc,ca);rt.dispose();HSY.n=SV.planets}
function hubSys(){const c=ui('hSy');if(!c)return;if(HSY.n!==SV.planets&&!HSY.w){HSY.w=1;setTimeout(()=>{HSY.w=0;if(state!=='menu'||MV.v!=='hub')return;if(!GX.ok)gxBuild();else if(GX.pls!==SV.planets)gxPlanets();hsyShot();HSY.k='';hubSys()},700)}
 const rs=SV.rs&&!SV.rs.dead?SV.rs:null,cur=rs?rs.pl:SV.planet,nw=[0,1,2,3,4].map(i=>i<SV.planets&&i!==cur&&i!==gxHere()&&!ptBest(i)&&!(SV.imp&&SV.imp[i])),key=[SV.planets,cur,nw,HSY.n,EN,ESD].join();if(HSY.k===key)return;HSY.k=key;
 const x=c.getContext('2d'),W=340,H=50,r=pvRng(77),X=i=>Math.round((i+.5)*W/5),Y=i=>25+(i&1?2:-1);x.clearRect(0,0,W,H);
 for(let k=0;k<60;k++){x.fillStyle=k%7?'#3a4a6a':'#9fd0f0';x.fillRect(r()*W|0,r()*H|0,1,1)}
 for(let i=0;i<4;i++)for(let k=X(i)+25;k<X(i+1)-22;k+=5){x.fillStyle=i+1<SV.planets?'#00e5ff':'#3a4a6a';x.fillRect(k,Math.round(lerp(Y(i),Y(i+1),(k-X(i))/(W/5))),2,1)}
 for(let i=0;i<5;i++){const a=X(i),b=Y(i);if(HSY.im){x.globalAlpha=i<SV.planets?1:.42;x.drawImage(HSY.im[i],a-23,b-23);x.globalAlpha=1}else{x.fillStyle=i<SV.planets?hex(PLANETS[i].orb):'#1c2a4a';x.beginPath();x.arc(a,b,14,0,7);x.fill()}
  if(i===cur){x.fillStyle='#00e5ff';for(const s of[-1,1])for(const t of[-1,1]){x.fillRect(a+s*27-(s<0?0:6),b+t*22-(t>0?1:0),7,2);x.fillRect(a+s*27-(s<0?0:1),b+t*22-(t>0?6:0),2,7)}}}
 ui('hSyN').innerHTML=PLANETS.map((p,i)=>`<i class="${i===cur?'on':nw[i]?'nw':i>=SV.planets?'lk':''}">${i<=SV.planets?p.name:'???'}</i>`).join('');
 const n=nw.some(Boolean);ui('hPlB').classList.toggle('nw',n);ui('hSyT').textContent=$t('SISTEMA CARDO','CARDO SYSTEM');ui('hSyG').textContent=n?$t('NUOVO ▸','NEW ▸','NUEVO ▸'):$t('ESPLORA ▸','EXPLORE ▸','EXPLORAR ▸');
 ui('hPc').textContent=$t(`${SV.planets} di 5`,`${SV.planets} of 5`,`${SV.planets} de 5`)}
/* dalla striscia si entra sulla vista d'insieme: tutti i pianeti in una volta, poi un tocco per avvicinarsi */
ui('hPlB').addEventListener('click',()=>{if(state==='menu')setTimeout(()=>{if(state==='menu'&&GX.on&&!GX.warp&&!GX.ov)gxOv(true,true)},0)});
ui('hGo').addEventListener('click',hubPlay);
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

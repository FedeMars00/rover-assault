//@@DATA
/* RUGGINE (5.9.0, richiesta utente; il funzionamento e' un'idea di Claude): secondo effetto che puo' uscire quando un'arma evolve, accanto al Gelo.
   I colpi arrugginiscono il nemico (le croste salgono dal basso, si vedono). A ruggine piena la corazza cade a pezzi: da li' prende piu' danni,
   e le piastre restano a terra. Passandoci sopra diventano corazza del rover, si vedono addosso e saltano via quando ti colpiscono. */
const WRUS={n:['Ruggine','Rust'],d:['I colpi corrodono. A ruggine piena la corazza cade: raccogli le piastre, diventano la tua','Your shots corrode. Fully rusted, armor falls off: pick up the plates and wear them'],ic:'M12 3l8 4v6c0 4-3.500 7-8 8-4.500-1-8-4-8-8V7zM8 9l3 2-2 3 4 1M15 8l-1 3 3 2'};
const GRU={blaster:.26,fulmine:.42,gatling:.12,perforante:.5,ventaglio:.14,aculei:.07,ricerca:.42,sonico:.5},RUV=2.5,RUM=25;/* scudo per piastra, massimo */
//@@CODE
const RU={cr:null,pl:null,rg:null,L:[],n:0,sh:0,t:0},RUC=[0xa04a22,0xc8642a,0x7a3216,0xb8561e].map(c=>new THREE.Color(c)),RUO=new THREE.Object3D();
const wfkR=id=>{const b=(SV.weapons[id]||{}).b;return !!b&&(b[5]===3||b[10]===3)};
/* quale effetto propone un pianeta: Robigo la ruggine, Manes il gelo, gli altri uno dei due */
const wfkFx=id=>{const g=GCH[id]&&!wfkG(id),r=GRU[id]&&!wfkR(id);if(!g&&!r)return 0;if(g&&r)return SV.planet===0?3:SV.planet===1?2:Math.random()<.5?2:3;return g?2:3};
function ruHit(e,wid){if(e.dead||e.d.crate||e.d.nuc||e.ruS>0)return;const big=flRm(e),m=Math.max(.6,(e.d.r||.5)*1.5);e.ru=(e.ru||0)+GRU[wid]/m*(big?.35:1);
 if(e.ru>=1)ruStrip(e,big)}
/* la corazza cade: scoppio di piastre, il nemico resta scoperto (per sempre se piccolo, 4 secondi se e' un boss o una creatura grossa) */
function ruStrip(e,big){e.ru=0;e.ruS=big?4:1e9;e.pu=1.3;fx.debris(e.x,e.y+.6,e.z+.3,[0xd98a30,0x5a3a2a,0xb8702a],SV.fx?14:7,6,.24,{sq:[1.3,.25,1.1]});fx.smoke(e.x,e.y+.4,e.z,0x8a4a26,3,.45);SND.shot('rugF',e.x,1);if(e.z>-14)shake(.07);
 ruDrop(e,big?4:(e.d.r||.5)>=.7?3:2)}
function ruDrop(e,n){for(let i=0;i<n&&RU.L.length<18;i++){const x=clamp(e.x+rnd(-1.5,1.5),-XMAX,XMAX);RU.L.push({x:e.x,y:e.y+.6,z:e.z+.3,vx:(x-e.x)/.55,vy:rnd(5,7),vz:-S*.7+rnd(-2,1)/* volano in avanti: c'e' il tempo di andarle a prendere */,t:0,r:rnd(0,6),g:0,s:rnd(.85,1.15)})}}
function ruKill(e){if(!(e.ru>.4)||e.d.crate||e.d.nuc)return;fx.debris(e.x,e.y+.4,e.z,[0xd98a30,0x5a3a2a],5,4,.16);if(Math.random()<.5)ruDrop(e,1)}
/* quanto fa male a chi e' scoperto */
const ruK=e=>e.ruS>0?(flRm(e)?1.25:1.5):1;
/* altezza vera del modello (piedi e testa rispetto alla sua origine), misurata una volta */
const RUB=new THREE.Box3();function ruBox(m){let b=m.userData.rub;if(!b){RUB.setFromObject(m);const y=m.position.y;b=m.userData.rub=[clamp(RUB.min.y-y,-3,0),clamp(RUB.max.y-y,.4,4)]}return b}
function ruTick(dt){const L=RU.L;let any=L.length>0||RU.n>0;
 for(const e of enemies){if(e.ruS>0&&e.ruS<1e8){e.ruS-=dt;any=true}if(e.ru>0||e.rg>0&&!e.dead)any=true}
 /* lo scudo cala: le piastre addosso saltano via */
 const want=Math.min(RU.n,Math.ceil(Math.max(0,shield)/RUV));if(want<RU.n){fx.debris(R.x,1,.2,[0xd98a30,0xb8702a,0x5a3a2a],(RU.n-want)*2,6,.2,{sq:[1.3,.25,1.1]});SND.shot('rugF',R.x,.6);RU.n=want}
 if(!any){if(RU.pl&&RU.pl.visible)RU.pl.visible=RU.cr.visible=RU.rg.visible=false;return}
 if(!RU.pl){const mk=(g,m,n)=>{const o=new THREE.InstancedMesh(g,m,n);o.frustumCulled=false;o.setColorAt(0,RUC[0]);scene.add(o);return o},rm=()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:.85,metalness:.1,flatShading:true,emissive:0x2a0e04,opacity:ZMK}/* marcatore: tavolozza calda fissa, senno' su Manes o Persona la ruggine cadrebbe sul rosso del pericolo */);
  RU.cr=mk(GEO.dode,rm(),160);const pg=new THREE.CylinderGeometry(.5,.62,.22,5);RU.pl=mk(pg,rm(),40);RU.pl.castShadow=true;const g=new THREE.RingGeometry(.4,.52,16);g.rotateX(-Math.PI/2);RU.rg=mk(g,new THREE.MeshBasicMaterial({color:0x00e5ff,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),18)}
 /* croste sui nemici: salgono dai piedi alla testa con la ruggine (anche quella dell'oggetto Spora di ruggine) */
 let i=0;for(const e of enemies){const u=Math.max(e.ru||0,(e.rg||0)/10);if(e.dead||!(u>.04)||!e.m.visible||e.z>4||e.z<-46)continue;const r=e.d.r||.5,bb=ruBox(e.m),H=bb[1]-bb[0],n=Math.min(flRm(e)?16:10,Math.ceil(u*(flRm(e)?16:10)));
  for(let k=0;k<n&&i<160;k++){const a=k*2.4+(e.bx||0)*3,h=(k+.5)/(flRm(e)?16:10),w=r*(.8-.5*Math.abs(h-.4)),s=Math.min(.8,r)*(.34+.22*((k*37)%10)/10)*Math.min(1,(u*10-k)*1.4+.3);RUO.position.set(e.x+Math.cos(a)*w,e.m.position.y+bb[0]+h*H*.86,e.z+Math.abs(Math.sin(a))*w*.8+r*.12);RUO.rotation.set(a,k,h*3);RUO.scale.set(s*1.25,s*.8,s);RUO.updateMatrix();RU.cr.setMatrixAt(i,RUO.matrix);RU.cr.setColorAt(i++,RUC[k&3])}}
 RU.cr.count=i;RU.cr.visible=i>0;if(i){RU.cr.instanceMatrix.needsUpdate=true;RU.cr.instanceColor.needsUpdate=true}
 /* piastre a terra: rimbalzano, scorrono con la strada, il rover le attira quando ci passa vicino */
 let j=0,q=0;for(let k=L.length-1;k>=0;k--){const o=L[k];o.t+=dt;if(!o.g){o.vy-=20*dt;o.y+=o.vy*dt;o.x=clamp(o.x+o.vx*dt,-XMAX-.4,XMAX+.4);o.z+=(o.vz+S)*dt;o.r+=dt*7;if(o.y<.12){o.y=.12;o.g=1;SND.shot('rugP',o.x,.35)}}else o.z+=S*dt;
   const dx=R.x-o.x,dz=-o.z,d=Math.hypot(dx,dz);if(o.t>.35&&d<2.5&&!dying){const f=(1-d/2.5)*26+7;o.x+=dx/d*Math.min(d,f*dt);o.z+=dz/d*Math.min(d,f*dt);o.y=damp(o.y,.9,8,dt);
    if(d<.6){L.splice(k,1);ruTake();continue}}
   if(o.z>5){L.splice(k,1);continue}
   RUO.position.set(o.x,o.y+(o.g?.12+Math.sin(T*3+o.r)*.05:0),o.z);RUO.rotation.set(o.g?.35:o.r,o.r+(o.g?T*1.6:0),0);RUO.scale.set(o.s*.62,o.s*.8,o.s*.55);RUO.updateMatrix();RU.pl.setMatrixAt(j,RUO.matrix);RU.pl.setColorAt(j++,RUC[k&3]);
   if(o.g){RUO.position.y=.05;RUO.rotation.set(0,0,0);RUO.scale.setScalar(1+.12*Math.sin(T*6+o.r));RUO.updateMatrix();RU.rg.setMatrixAt(q++,RUO.matrix)}}
 /* piastre addosso al rover: sui fianchi e davanti, una per volta */
 for(let k=0;k<RU.n;k++){const sd=k%2?1:-1,row=k>>1;RUO.position.set(R.x+sd*(row<4?.66:.24),row<4?.62+.1*(row%2):1.02,row<4?-.55+row*.37:-.62+(row-4)*.2);RUO.rotation.set(row<4?0:-.7,k*1.3,row<4?-sd*1.35:0);RUO.scale.set(.42,.5,.42);RUO.updateMatrix();RU.pl.setMatrixAt(j,RUO.matrix);RU.pl.setColorAt(j++,RUC[k&3])}
 RU.pl.count=j;RU.pl.visible=j>0;RU.rg.count=q;RU.rg.visible=q>0;if(j){RU.pl.instanceMatrix.needsUpdate=true;RU.pl.instanceColor.needsUpdate=true}if(q)RU.rg.instanceMatrix.needsUpdate=true}
function ruTake(){fx.spark(R.x,.9,0,0xc8642a,6,4,{scroll:0});SND.shot('rugP',R.x,1);HAPT.play&&HAPT.play([8]);if(shield<RUM){shield=Math.min(RUM,shield+RUV);RU.n=Math.min(10,RU.n+1);R.pu=1}}
function ruClear(){RU.L.length=0;RU.n=0;if(RU.pl)RU.pl.visible=RU.cr.visible=RU.rg.visible=false}

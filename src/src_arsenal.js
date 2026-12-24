//@@DATA
Object.assign(WEAPONS,{
 criogeno:{name:'Criogeno',pl:1,price:1000,wear:.1,rep:1.6,col:0x9ff3ff,rate:.11,dmg:5,desc:'Getto di schegge di ghiaccio: rallenta e congela'},
 fulmine:{name:'Fulmine',pl:1,price:1400,wear:.25,rep:2,col:0xfff07a,rate:.46,dmg:26,desc:'Scarica che percorre tutta la corsia e salta da un nemico all’altro'},
 acido:{name:'Acido',pl:2,price:2000,wear:.05,rep:2.2,col:0xc6ff3d,rate:.1,dmg:4,desc:'Getto continuo che macchia di acido tutta la corsia'},
 boomerang:{name:'Lanciatestate',pl:2,price:2400,wear:.38,rep:2.2,col:0xffb000,rate:1.55,dmg:54,desc:'Bombe ad area, poi testate nucleari a cinque corsie'},
 aculei:{name:'Aculei',pl:2,price:2600,wear:.05,rep:1.8,col:0xd8ff3c,rate:.07,dmg:9,desc:'Mitraglia di spine a cadenza altissima'},
 mine:{name:'Mine',pl:2,price:3000,wear:.3,rep:2.6,col:0xff2a2a,rate:.9,dmg:75,desc:'Mine di prossimità lanciate sulle corsie'},
 fiamma:{name:'Lanciafiamme',pl:3,price:4200,wear:.06,rep:2.6,col:0xff6a00,rate:.055,dmg:5,desc:'Getto di fuoco corto che incendia i nemici'},
 meteora:{name:'Meteora',pl:3,price:5200,wear:.4,rep:3,col:0xff3c1a,rate:1.15,dmg:95,desc:'Richiama rocce infuocate sui bersagli vicini'},
 doppietta:{name:'Doppietta',pl:3,price:4600,wear:.3,rep:2.6,col:0xffd27a,rate:.75,dmg:18,desc:'Rosa di pallettoni che respinge i nemici'},
 gatling:{name:'Gatling',pl:3,price:6000,wear:.04,rep:3,col:0xffee55,rate:.16,dmg:10,desc:'Più tieni premuto, più le canne girano'},
 buconero:{name:'Buco nero',pl:4,price:9000,wear:.45,rep:3.6,col:0xa020ff,rate:1.6,dmg:44,desc:'Sfera di vuoto che risucchia e stritola'},
 prisma:{name:'Prisma',pl:4,price:11000,wear:.04,rep:3.4,col:0xff7ae0,rate:.09,dmg:20,desc:'Raggio continuo che si rifrange sui bersagli'},
 sonico:{name:'Onda sonica',pl:4,price:10000,wear:.3,rep:3.2,col:0x00ffd0,rate:.8,dmg:62,desc:'Onda larga che respinge e cancella i proiettili'},
 cristallo:{name:'Cristallo',pl:4,price:12500,wear:.18,rep:3.4,col:0xd8b8ff,rate:.3,dmg:40,desc:'Schegge che esplodono in frammenti all’impatto'},
});
//@@CODE
/* ================= ARSENALE ESTESO ================= */
const AX={spin:0,spinT:0,alt:false,gn:0,pc:0,zones:[],zpool:[]};
Object.assign(ICON,{
 criogeno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>',
 fulmine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 5 13h6l-1 9 8-11h-6z"/></svg>',
 acido:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3c3 4.5 5 7.3 5 10a5 5 0 0 1-10 0c0-2.7 2-5.5 5-10z"/><circle cx="19" cy="5" r="1.5"/><circle cx="5.5" cy="6" r="1"/></svg>',
 boomerang:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M9 5h6l3 5v8l-3 3H9l-3-3v-8zM9 5V2M15 5V2M6 14h12"/><path d="M10 10h4"/></svg>',
 aculei:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20 17 7M9 21 20 10M3 15 14 4"/><path d="m17 7 3-3M20 10l2-2M14 4l2-2"/></svg>',
 mine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="14" r="5"/><path d="M12 9V6M7 14H4M20 14h-3M8.5 10.5l-2-2M15.5 10.5l2-2"/><circle cx="12" cy="4" r="1"/></svg>',
 fiamma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6z"/></svg>',
 meteora:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="15" cy="15" r="4.5"/><path d="M11.5 11.5 4 4M14 10 9.5 3M10 14 3 9.5"/></svg>',
 doppietta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="8" width="12" height="3.5" rx="1"/><rect x="3" y="13" width="12" height="3.5" rx="1"/><path d="M18 7.5h.5M19.5 12h.5M18 16.5h.5"/></svg>',
 gatling:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="12" r="5.5"/><circle cx="9" cy="9.3" r=".9"/><circle cx="9" cy="14.7" r=".9"/><circle cx="6.3" cy="12" r=".9"/><circle cx="11.7" cy="12" r=".9"/><path d="M15 12h6"/></svg>',
 buconero:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M3 12c2-5 7-7 12-5M21 12c-2 5-7 7-12 5"/></svg>',
 prisma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 18 18H4z"/><path d="M1 12h6M15 11l7-4M15.5 13l6.5 1M16 15l5 5"/></svg>',
 sonico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h2M8 7c2 3 2 7 0 10M12 5c3 4 3 10 0 14M16 3c4 5 4 13 0 18"/></svg>',
 cristallo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2 17 9 12 22 7 9z"/><path d="M7 9h10M12 2v20"/></svg>',
});
Object.assign(EVOTXT,{
 criogeno:{5:'Cono più ampio: cinque schegge',10:'I nemici congelati esplodono in frammenti'},
 fulmine:{5:'La scarica rimbalza su cinque nemici',10:'Sette rimbalzi e nemici storditi'},
 acido:{5:'Macchie più larghe e durature',10:'Doppio getto: le macchie rallentano i nemici'},
 boomerang:{5:'Mini-nuke: esplosione più ampia',10:'Nuke: fungo atomico e due onde su cinque corsie'},
 aculei:{5:'Doppia fila di spine',10:'Spine velenose'},
 mine:{5:'Due mine per lancio',10:'Mine a grappolo'},
 fiamma:{5:'Getto più lungo',10:'Fiamma più larga, bruciatura raddoppiata'},
 meteora:{5:'Tre meteore per richiamo',10:'Quattro meteore che lasciano lava'},
 doppietta:{5:'Nove pallettoni',10:'Pallettoni incendiari'},
 gatling:{5:'Doppia canna rotante',10:'Traccianti esplosivi'},
 buconero:{5:'Risucchio più ampio e lungo',10:'Collasso devastante'},
 prisma:{5:'Il raggio si divide in due',10:'Il raggio si divide in tre'},
 sonico:{5:'Onda più larga',10:'Onda su tutta la carreggiata'},
 cristallo:{5:'Cinque frammenti per impatto',10:'I frammenti si spezzano ancora'},
});
const axLv=id=>(SV.weapons[id]||{lvl:1}).lvl;
const axOk=e=>!e.dead&&!e.inv&&e.w>=.5;
function axTargets(n,zmin,zmax){return enemies.filter(e=>axOk(e)&&!e.d.crate&&e.z>(zmin||-30)&&e.z<(zmax||-3)).sort((a,b)=>b.z-a.z).slice(0,n)}
function axSeg(x1,y1,z1,x2,y2,z2,col,w,life){const m=efxNew('beam',col),l=Math.hypot(x2-x1,y2-y1,z2-z1)||.01;m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);efxAdd(m,life,(m,u)=>{const k=1-u;m.scale.set(w*k+.004,w*k+.004,l);m.material.opacity=k},false)}
function axBolt(x1,y1,z1,x2,y2,z2,col,w){
 const n=6,pts=[[x1,y1,z1]];for(let i=1;i<n;i++){const u=i/n,j=.42*Math.sin(u*Math.PI);pts.push([lerp(x1,x2,u)+rnd(-j,j),lerp(y1,y2,u)+rnd(-j,j)*.7,lerp(z1,z2,u)+rnd(-.2,.2)])}pts.push([x2,y2,z2]);
 for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];axSeg(a[0],a[1],a[2],b[0],b[1],b[2],col,.16*w,.16);axSeg(a[0],a[1],a[2],b[0],b[1],b[2],0xffffff,.05*w,.1)}
 if(Math.random()<.7){const k=rint(1,n-1),a=pts[k];axSeg(a[0],a[1],a[2],a[0]+rnd(-1,1),a[1]+rnd(-.3,.6),a[2]+rnd(-1,1),col,.06*w,.12)}}
function axDot(e,dps,t,col,wid){if(e.dead)return;if(!e.dot||e.dot.dps<=dps)e.dot={dps,t,col,wid,acc:e.dot?e.dot.acc:0};else e.dot.t=Math.max(e.dot.t,t)}
function axStatus(e,dt,vz){
 if(e.slow>0){e.slow-=dt;vz*=.4;if(Math.random()<dt*9)FXG.add({x:e.x+rnd(-.4,.4),y:e.y+rnd(0,.8),z:e.z+rnd(-.3,.3),vx:0,vy:-.4,vz:0,life:.5,s0:.08,s1:0,c:CC(0xdff6ff),scroll:1})}
 if(e.dot){const d=e.dot;d.t-=dt;d.acc+=dt;if(Math.random()<dt*16)FXG.add({x:e.x+rnd(-.35,.35),y:e.y+rnd(0,.7),z:e.z+rnd(-.3,.3),vx:0,vy:rnd(1,2.2),vz:0,drag:1,life:rnd(.25,.45),s0:.1,s1:0,c:CC(Math.random()<.5?d.col:0xffffff),scroll:1});
  if(d.acc>=.25){d.acc-=.25;hitE(e,d.dps*.25,d.wid)}if(d.t<=0)e.dot=null}
 if(e.zcd>0)e.zcd-=dt;
 if(e.kb>.05){if(e.d.boss)e.kb=0;/* i boss non arretrano: spinti oltre la portata non si potevano piu' colpire */if(e.z>-42)e.z-=e.kb*dt;e.kb=damp(e.kb,0,5,dt)}
 return vz;
}
function axTint(e,m){const b=m.userData.b.emissive;if(e.fl>0)b.setRGB(.9,.85,.8);else if(e.slow>0)b.setRGB(.06,.24,.34);else if(e.dot){const c=CC(e.dot.col);b.setRGB(c.r*.3,c.g*.3,c.b*.3)}else if(e.sh)b.setRGB(.18,.02,.3);else if(e.elite)b.setRGB(.28,.2,0);else b.setRGB(0,0,0)}
/* zone a terra: pozze acide e lava */
const AXZG=new THREE.CylinderGeometry(1,1,.04,20);
function axZone(kind,x,z,r,life,dps,col,wid){let m=AX.zpool.pop();if(!m){m=new THREE.Group();const a=new THREE.Mesh(AXZG,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));const b=new THREE.Mesh(GEO.ring,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}));b.rotation.x=-Math.PI/2;m.add(a,b);scene.add(m)}
 m.visible=true;m.children[0].material.color.setHex(col).multiplyScalar(.55);m.children[1].material.color.setHex(col).multiplyScalar(HDR);m.position.set(x,.03,z);
 AX.zones.push({kind,x,z,r,life,t:0,dps,col,wid,m,acc:0})}
function axZonesUpd(dt){const sc=phase==='run'||phase==='toArena'?S:0;
 for(let i=AX.zones.length-1;i>=0;i--){const q=AX.zones[i];q.t+=dt;q.z+=sc*dt;q.acc+=dt;const u=q.t/q.life,k=u<.12?E.outB(u/.12):1;
  q.m.position.z=q.z;q.m.children[0].scale.set(q.r*k,1,q.r*k);q.m.children[0].material.opacity=.75*(1-E.inC(u));q.m.children[1].scale.setScalar(q.r*k*(1+.06*Math.sin(q.t*9)));q.m.children[1].material.opacity=.9*(1-u);
  if(Math.random()<dt*q.r*14){const a=rnd(0,6.28),rr=Math.sqrt(Math.random())*q.r;FXG.add({x:q.x+Math.cos(a)*rr,y:.05,z:q.z+Math.sin(a)*rr,vx:0,vy:rnd(.6,1.6),vz:0,life:rnd(.3,.6),s0:rnd(.06,.12),s1:0,c:CC(Math.random()<.3?0xffffff:q.col),scroll:1})}
  if(q.acc>=.2){q.acc-=.2;for(const e of enemies)if(axOk(e)&&!e.d.crate&&e.y<1.6&&!(e.zcd>0)&&Math.hypot(e.x-q.x,e.z-q.z)<q.r+e.d.r*.5){e.zcd=.19;hitE(e,q.dps*.2,q.wid);if(q.kind==='lava')axDot(e,q.dps*.5,1.2,0xff6a00,q.wid)}}
  if(q.t>=q.life||q.z>8){q.m.visible=false;AX.zpool.push(q.m);AX.zones.splice(i,1)}}}
function axTick(dt){ACD.update(dt);
 if(AX.spinT>0)AX.spinT-=dt;else AX.spin=Math.max(0,AX.spin-dt*1.1);
 if(R.wm&&R.wm.children[0]&&R.wm.children[0].userData.spin)R.wm.children[0].userData.spin.rotation.z+=dt*(2+AX.spin*46);
 axZonesUpd(dt);
}
function axClear(sh){if(sh)for(const s of sh)if(s.mk){s.mk.parent&&s.mk.parent.remove(s.mk);(efxPool.ring||(efxPool.ring=[])).push(s.mk);s.mk=null}for(const q of AX.zones){q.m.visible=false;AX.zpool.push(q.m)}AX.zones.length=0;AX.spin=0;AX.spinT=0;ACD.clear()}
/* proiettili: forme */
const AXB={
 /* scheggia di ghiaccio: punta centrale + due schegge laterali, guaina e scia */
 i(g,col){P('oct',SHOT.hot(0xdff6ff),.12,.12,.62,0,0,0,g);for(const s of[-1,1])P('oct',GL(0xdff6ff),.06,.06,.3,s*.08,0,.12,g).rotation.y=s*.4;P('oct',ADDM(col),.3,.3,.86,0,0,0,g);SHOT.tail(g,col,.18,.7,.35)},
 /* globo acido: gelatina con riflesso e tre gocce che gli orbitano attorno */
 g(g,col){P('sph',GL(col),.34,.34,.34,0,0,0,g);P('sph',ADDM(col),.62,.62,.62,0,0,0,g);P('sph',GL(0xffffff),.1,.1,.1,.08,.1,-.08,g);const o=new THREE.Group();g.add(o);for(let i=0;i<3;i++){const a=i*2.094;P('sph',GL(col),.1,.1,.1,Math.cos(a)*.3,Math.sin(a)*.3,0,o)}g.userData.rz=o;g.userData.rzs=9},
 nb(g,col){const dk=MS(0x30363c);P('cyl6',dk,.42,.62,.42,0,0,0,g).rotation.x=Math.PI/2;P('cone',M(0x79824a),.42,.3,.42,0,0,-.43,g).rotation.x=-Math.PI/2;P('cyl6',GL(col),.46,.08,.46,0,0,-.18,g).rotation.x=Math.PI/2;for(let i=0;i<4;i++){const t=i*Math.PI/2;P('box',dk,.18,.05,.22,Math.cos(t)*.23,Math.sin(t)*.23,.27,g).rotation.z=t}g.userData.bl=P('ico',GL(0xfff0a0),.12,.12,.12,0,0,-.59,g)},
 /* aculeo: stelo e punta conica, guaina sottile, scia */
 n(g,col){P('box',SHOT.hot(col),.04,.04,.5,0,0,0,g);P('cone',SHOT.hot(col),.07,.22,.07,0,0,-.36,g).rotation.x=-Math.PI/2;P('box',ADDM(col),.11,.11,.7,0,0,0,g);SHOT.tail(g,col,.09,.6,.3)},
 mn(g,col){P('cyl6',MS(0x23262d),.62,.16,.62,0,0,0,g);P('cyl6',M(col),.5,.06,.5,0,.1,0,g);g.userData.light=P('sph',ADDM(0xff2a2a),.18,.18,.18,0,.18,0,g);for(let i=0;i<4;i++){const a=i*1.571;P('box',MS(0x5a5d66),.06,.12,.06,Math.cos(a)*.3,.12,Math.sin(a)*.3,g)}},
 /* fiamma: nucleo bianco caldo dentro due lingue additive */
 fl(g,col){P('ico',ADDM(0xff6a00),.55,.55,.55,0,0,0,g);P('ico',ADDM(0xffb000),.32,.32,.32,0,0,0,g);P('sph',GL(0xfff2b0),.13,.13,.13,0,0,0,g)},
 mt(g,col){P('dode',MS(0x2a1a17),.62,.62,.62,0,0,0,g);P('ico',ADDM(0xff6a00),.86,.86,.86,0,0,.05,g);P('ico',ADDM(0xffb000),.5,.5,.5,0,0,0,g)},
 /* pallettone: sfera incandescente con scia corta */
 k(g,col){P('sph',SHOT.hot(col),.14,.14,.14,0,0,0,g);P('sph',ADDM(col),.3,.3,.3,0,0,0,g);SHOT.tail(g,col,.12,.55,.08)},
 h(g,col){P('sph',new THREE.MeshBasicMaterial({color:0x000000}),1.1,1.1,1.1,0,0,0,g);const r=new THREE.Group();g.add(r);const a=P('tor',new THREE.MeshBasicMaterial({color:col}),2.1,2.1,.6,0,0,0,r);a.rotation.x=Math.PI/2.4;P('tor',new THREE.MeshBasicMaterial({color:0xff7ae0}),1.5,1.5,.6,0,0,0,r).rotation.x=Math.PI/2.4;P('tor',GL(0xff00d8),2.6,2.6,.4,0,0,0,r).rotation.set(Math.PI/2,0,.6);g.userData.spin=r},
 w(g,col){if(!GEO.arc){GEO.arc=new THREE.TorusGeometry(1,.07,4,28,Math.PI*.62);GEO.arc.rotateZ(Math.PI/2-Math.PI*.31);GEO.arc.rotateX(-Math.PI/2);GEO.arc.translate(0,0,1)}
  const a=new THREE.Mesh(GEO.arc,ADDM(col));g.add(a);const b=new THREE.Mesh(GEO.arc,ADDM(0xffffff));b.scale.set(.96,.5,.96);b.position.z=.12;g.add(b);const c=new THREE.Mesh(GEO.arc,ADDM(col));c.scale.set(1.04,1.6,1.04);c.position.z=-.25;g.add(c)},
 /* cristallo: prisma con cuore bianco, tre frammenti che gli girano attorno, scia */
 c(g,col){P('oct',GL(col),.24,.24,.72,0,0,0,g);P('oct',SHOT.hot(col),.1,.1,.5,0,0,-.05,g);P('oct',ADDM(col),.46,.46,1.05,0,0,0,g);const o=new THREE.Group();g.add(o);for(let i=0;i<3;i++){const a=i*2.094;P('oct',GL(0xffffff),.05,.05,.16,Math.cos(a)*.24,Math.sin(a)*.24,.1,o)}g.userData.rz=o;g.userData.rzs=6;SHOT.tail(g,col,.26,.9,.4)},
 c2(g,col){P('oct',GL(col),.13,.13,.38,0,0,0,g);P('box',ADDM(col),.2,.2,.5,0,0,0,g);SHOT.tail(g,col,.12,.45,.2)},
};
/* traiettoria a parabola condivisa (acido, mine) */
function axLob(s,dt){s.u+=dt/s.dur;const u=Math.min(1,s.u);s.x=lerp(s.sx,s.tx,u);s.z=lerp(s.sz,s.tz,u);s.y=lerp(s.y0||.8,.15,u)+s.h*Math.sin(Math.PI*u);s.m.rotation.x+=dt*9;s.m.rotation.z+=dt*5;
 if(Math.random()<.8)FXG.add({x:s.x,y:s.y,z:s.z,vx:rnd(-.3,.3),vy:rnd(-.3,.3),vz:0,life:.25,s0:.12,s1:0,c:CC(s.col),scroll:0});
 if(u>=1)return s.land(s)!==false;return false}
function axAcidLand(s){const L=s.L,r=L>=5?1.6:1.15;
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<r+e.d.r)hitE(e,s.dmg,s.wid);
 axZone('acid',s.x,s.z,r,L>=5?3.4:2.5,s.dmg*1.7,s.col,s.wid);
 fx.flash(s.x,.4,s.z,s.col,2,.2);fx.ring(s.x,.06,s.z,s.col,r*1.3,.35);fx.spark(s.x,.3,s.z,s.col,14,6);for(let i=0;i<10;i++)FXG.add({x:s.x,y:.2,z:s.z,vx:rnd(-3,3),vy:rnd(3,6),vz:rnd(-3,3),g:16,life:rnd(.4,.7),s0:.14,s1:0,c:CC(s.col),scroll:1});
 SND.ax('acid',s.x,s.z)}
/* gittata minima nell'arena: le armi corte (fiamma, doppietta, criogeno, mine) arrivano sempre al boss o, prima di lui, al nemico piu' vicino:
   torrette e occhi stanno fermi in fondo e senza questo l'ondata non finiva mai. 0 = fuori dall'arena */
function axBD(){if(phase!=='arena'&&!(PT.foe&&foAlive()))return 0;let d=1e9;for(const e of enemies){if(!axOk(e)||e.d.crate)continue;const q=Math.max(0,-e.z-e.d.r*.5);if(e.d.boss)return q;if(q<d)d=q}return d>40?0:d}
function axMineLand(s){s.fn=axMine;s.arm=.35;s.life=7.5;s.y=.1;s.m.rotation.set(0,rnd(0,6),0);fx.ring(s.x,.06,s.z,0xff2a2a,1.2,.3);fx.smoke(s.x,.2,s.z,PL.dust,3,.4);SND.ax('mineSet',s.x,s.z);return false}
function axMine(s,dt){if(phase==='run'||phase==='toArena')s.z+=S*dt;s.arm-=dt;s.t2=(s.t2||0)+dt;const L=s.m.userData.light;if(L)L.scale.setScalar(s.arm>0?.08:(Math.sin(s.t2*(s.life<2?30:10))>0?.26:.08));
 let go=s.life<.05||s.z>3;if(s.arm<=0&&!go)for(const e of enemies)if(axOk(e)&&!e.d.crate&&e.y<1.8&&Math.hypot(e.x-s.x,e.z-s.z)<1.1+e.d.r){go=true;break}
 if(!go)return false;
 const r=2+.06*s.L;explode(s.x,.3,s.z,0xff2a2a,1.1,{debris:[0x23262d,0xff2a2a,PL.edge]});fx.ring(s.x,.06,s.z,0xffffff,r,.3);fx.decal(s.x,s.z,r*.8,4);shake(.12);SND.boom(s.x,s.z,1);
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<r+e.d.r)hitE(e,s.dmg,s.wid);
 if(s.L>=10){const sx=s.x,sz=s.z,dm=s.dmg*.35,wid=s.wid;for(let i=0;i<4;i++){const a=i*1.571+rnd(-.3,.3),bx=sx+Math.cos(a)*1.9,bz=sz+Math.sin(a)*1.9;setTimeout(()=>{if(state!=='play')return;explode(bx,.25,bz,0xff6a00,.55);SND.boom(bx,bz,.5);for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-bx,e.z-bz)<1.2+e.d.r)hitE(e,dm,wid)},120+i*70)}}
 return true}
function axFlame(s,dt){const k=1-s.life/s.l0;s.vx*=Math.exp(-1.2*dt);s.vz*=Math.exp(-1.2*dt);s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=dt*.7;s.m.scale.setScalar(.3+k*(s.wide?1.7:1.3));s.m.rotation.x+=dt*4;s.m.rotation.y+=dt*6;
 if(Math.random()<.55)FXG.add({x:s.x+rnd(-.2,.2),y:s.y+rnd(-.2,.2),z:s.z,vx:rnd(-.5,.5),vy:rnd(.5,1.6),vz:s.vz*.3,drag:2,life:rnd(.15,.3),s0:.14+k*.1,s1:0,c:CC(k<.4?0xffee55:k<.75?0xff6a00:0xff2a2a),scroll:0});
 if(k>.6&&Math.random()<.18)FXS.add({x:s.x,y:s.y+.2,z:s.z,vx:0,vy:1.2,vz:0,drag:1,life:.6,s0:0,s1:.3,ease:E.bell,vr:2,c:CC(0x3d3f46),scroll:1});
 const rr=.25+k*.6;for(const e of enemies){if(!axOk(e)||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<e.d.r+rr&&Math.abs(e.z-s.z)<e.d.r+rr){s.hit.add(e);hitE(e,s.dmg,s.wid);if(!e.d.crate)axDot(e,s.burn,2.2,0xff6a00,s.wid)}}
 return false}
/* Lanciatestate: VFX low poly dal pool, un solo danno per nemico per esplosione. */
function axNukeCloud(x,z,L){
 const big=L>=10,k=big?1.35:.82,life=big?1.12:.84;
 const puff=(dx,y,dz,sx,sy,sz,col)=>{const m=efxNew('fire',col);m.position.set(x+dx*k,.16,z+dz*k);m.rotation.set(0,rnd(0,6.28),0);
  efxAdd(m,life,(m,u)=>{const g=E.outC(Math.min(1,u*2.7)),grow=.2+.8*g;m.position.y=.16+y*k*g;m.scale.set(sx*k*grow,sy*k*grow,sz*k*grow);m.material.opacity=(1-E.inC(u))*.82;m.material.color.setRGB(lerp(1,.26,u)*HDR,lerp(.8,.19,u)*HDR,lerp(.28,.12,u)*HDR)},true)};
 puff(0,.65,0,.68,1.35,.68,0xff9a32);puff(0,1.55,0,.72,1.75,.72,0xffb43d);puff(0,2.4,0,1.1,1.3,1.1,0xffd05a);
 puff(0,3.05,0,2.25,1.3,2.25,0xffc15a);
 for(let i=0;i<6;i++){const t=i*Math.PI/3;puff(Math.cos(t)*.83,2.85,Math.sin(t)*.83,1.25,.95,1.25,0xff9b3b)}
}
function axNukeLand(s){
 const big=s.L>=10,mini=s.L>=5,r=s.rad,col=mini?0xffbe53:0xff8738;
 explode(s.x,.28,s.z,col,big?1.65:mini?1.3:.85,{ring:false,debris:[PL.ground,PL.edge,0x434047]});
 fx.ring(s.x,.06,s.z,0xffe6a0,r,big?.29:.34);
 if(big){const m=efxNew('ring',0xff8a32);m.position.set(s.x,.09,s.z);m.rotation.x=-Math.PI/2;efxAdd(m,.43,(m,u)=>{const v=clamp((u-.22)/.78,0,1);m.scale.setScalar(.05+r*E.outC(v));m.material.opacity=u<.22?0:.9*(1-v)},true)}
 if(mini)axNukeCloud(s.x,s.z,s.L);
 fx.decal(s.x,s.z,r*.66,4);shake(big?.24:mini?.16:.09);fovKick=big?1.8:1;SND.boom(s.x,s.z,big?1.55:mini?1.15:.8,big);
 for(const e of enemies){if(!axOk(e))continue;const d=Math.hypot(e.x-s.x,e.z-s.z);if(d>r+e.d.r*.5)continue;const f=clamp(1-d/r,0,1);hitE(e,s.dmg*(mini?1.18:1)*(.58+.42*f),s.wid)}
}
function axMeteor(s,dt){
 if(s.dl>0){s.dl-=dt;s.m.visible=false;if(s.dl<=0){s.m.visible=true;SND.ax('meteorFall',s.tx,s.tz)}return false}
 const t=s.tg;if(t&&!t.dead){s.tx=t.x;s.tz=t.z}
 s.u+=dt/s.dur;const u=Math.min(1,s.u),e2=u*u;s.x=lerp(s.sx,s.tx,e2);s.z=lerp(s.sz,s.tz,e2);s.y=lerp(16,.3,e2);s.m.rotation.x+=dt*7;s.m.rotation.y+=dt*5;
 if(s.mk){s.mk.position.set(s.tx,.06,s.tz);s.mk.scale.setScalar(1.6*(1.15-.35*u));s.mk.material.opacity=.45+.45*Math.abs(Math.sin(u*Math.PI*5))}
 for(let i=0;i<2;i++)FXG.add({x:s.x+rnd(-.2,.2),y:s.y+rnd(0,.4),z:s.z+rnd(-.2,.2),vx:rnd(-.6,.6),vy:rnd(1,3),vz:rnd(-.6,.6),drag:2,life:rnd(.3,.5),s0:.2,s1:0,c:CC(pick([0xff6a00,0xffb000,0xff2a2a])),scroll:0});
 if(Math.random()<.5)FXS.add({x:s.x,y:s.y+.3,z:s.z,vx:0,vy:.6,vz:0,drag:1,life:.9,s0:0,s1:.5,ease:E.bell,vr:2,c:CC(0x3d3f46),scroll:1});
 if(u<1)return false;
 const r=1.8;if(s.mk){const mk=s.mk;s.mk=null;efxAdd(mk,.15,(m,u)=>{m.material.opacity=1-u},true)}
 explode(s.x,.4,s.z,0xff6a00,1.25,{debris:[0x2a1a17,0xff6a00,PL.edge]});fx.ring(s.x,.06,s.z,0xffffff,r*1.4,.35);fx.decal(s.x,s.z,r,5);shake(.16);fovKick=1.2;SND.boom(s.x,s.z,1.2,true);
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<r+e.d.r)hitE(e,s.dmg,s.wid);
 if(s.L>=10)axZone('lava',s.x,s.z,1.3,2.4,s.dmg*.5,0xff6a00,s.wid);
 return true}
function axHole(s,dt){
 s.t2=(s.t2||0)+dt;s.vz=damp(s.vz,-2*s.kv,1.4,dt);s.z+=s.vz*dt;s.y=damp(s.y,1.1,3,dt);const g=Math.min(1,s.t2*3.5),k=E.outB(g)*(1+.06*Math.sin(s.t2*20))*(s.big?1.2:1);s.m.scale.setScalar(Math.max(.01,k));if(s.m.userData.spin)s.m.userData.spin.rotation.y+=dt*5
 s.acc=(s.acc||0)+dt;const tick=s.acc>=.2;if(tick)s.acc-=.2;
 for(const e of enemies){if(!axOk(e))continue;const dx=s.x-e.x,dz=s.z-e.z,d=Math.hypot(dx,dz),pr=e.d.boss?s.pr+e.d.r*.6:s.pr;if(d>pr)continue;const f=(1-d/pr)*(e.d.r>.85?.5:1);
  if(!e.d.crate){const px=dx*dt*2.6*f,pz=dz*dt*2.2*f;e.x+=px;e.bx=(e.bx||e.x)+px;e.z+=pz}if(tick)hitE(e,s.dmg*.5,s.wid)}
 for(let i=0;i<3;i++){const a=rnd(0,6.28),r=s.pr*rnd(.5,1);FXG.add({x:s.x+Math.cos(a)*r,y:s.y+rnd(-.6,.6),z:s.z+Math.sin(a)*r,vx:-Math.cos(a)*r*2.6+Math.sin(a)*3,vy:0,vz:-Math.sin(a)*r*2.6-Math.cos(a)*3,life:.38,s0:.08,s1:.02,c:CC(Math.random()<.5?s.col:0xff00d8),scroll:0})}
 if(s.life>dt*1.5)return false;
 const R2=s.pr*.85,dm=s.dmg*(s.big?6:3.5);explode(s.x,s.y,s.z,s.col,1.4,{ring:false});fx.ring(s.x,.06,s.z,s.col,R2*1.5,.5);fx.ring(s.x,s.y,s.z,0xffffff,R2,.3);fx.flash(s.x,s.y,s.z,0xffffff,4,.18);shake(.22);hitstop=Math.max(hitstop,.04);PP.ca=Math.max(PP.ca,.8);SND.ax('collapse',s.x,s.z);
 for(const e of enemies)if(axOk(e)&&Math.hypot(e.x-s.x,e.z-s.z)<R2+e.d.r){hitE(e,dm,s.wid);e.kb=6}
 return true}
function axWave(s,dt){s.z+=s.vz*dt;s.kt+=dt;const g=Math.min(1,s.kt*5),sx=s.w/1.7*(.55+.45*g);s.m.scale.set(sx,1+s.kt*.8,1.1);s.y=damp(s.y,.9,4,dt);
 if(Math.random()<.9)for(let i=0;i<2;i++){const a=rnd(-.31,.31)*Math.PI;FXG.add({x:s.x+Math.sin(a)*sx,y:s.y+rnd(-.2,.2),z:s.z+1-Math.cos(a)*1.1,vx:0,vy:0,vz:0,life:.22,s0:.12,s1:0,c:CC(Math.random()<.4?0xffffff:s.col),scroll:0})}
 for(const e of enemies){if(!axOk(e)||s.hit.has(e))continue;if(Math.abs(e.x-s.x)<s.w/2+e.d.r*.5&&Math.abs(e.z-s.z)<.8+e.d.r){s.hit.add(e);hitE(e,s.dmg,s.wid);if(!e.d.crate)e.kb=Math.max(e.kb||0,9/(1+e.d.r));fx.spark(e.x,e.y+.4,e.z,s.col,6,6)}}
 for(let i=eshots.length-1;i>=0;i--){const q=eshots[i];if(Math.abs(q.x-s.x)<s.w/2+.3&&Math.abs(q.z-s.z)<1.1){fx.flash(q.x,q.y,q.z,s.col,1,.15);fx.spark(q.x,q.y,q.z,0xffffff,5,4);put(q.k,q.m);eshots.splice(i,1);SND.ax('cancel',q.x,q.z)}}
 return s.z<-52}
function axFreeze(s,e){if(e.dead||e.d.crate)return;e.slow=Math.max(e.slow||0,1.4);e.frz=(e.frz||0)+1;
 if(e.frz>=7){e.frz=0;hitE(e,s.dmg*4,s.wid);fx.debris(e.x,e.y+.4,e.z,[0xdff6ff,0x9ff3ff,0xffffff],10,4,.12);fx.flash(e.x,e.y+.4,e.z,0x9ff3ff,1.6,.2);SND.ax('shatter',e.x,e.z);
  if(axLv('criogeno')>=10){for(const o of enemies)if(o!==e&&axOk(o)&&Math.hypot(o.x-e.x,o.z-e.z)<2.2){hitE(o,s.dmg*2.5,s.wid);o.slow=2}fx.ring(e.x,.06,e.z,0x9ff3ff,2.4,.35);for(let i=0;i<8;i++){const a=i*.785;axSeg(e.x,e.y+.4,e.z,e.x+Math.cos(a)*1.8,e.y+.3,e.z+Math.sin(a)*1.8,0xdff6ff,.08,.18)}}}}
function axPoison(s,e){if(!e.d.crate)axDot(e,s.dmg*1.3,2,0x8ad62a,s.wid)}
function axKnock(s,e){if(e.d.crate)return;e.kb=Math.max(e.kb||0,7/(1+e.d.r));if(s.inc)axDot(e,s.dmg*1.6,2,0xff6a00,s.wid)}
function axShatter(s,e){const max=s.L>=10?2:1;fx.flash(s.x,s.y,e.z,0xffffff,.9,.12);SND.ax('crystal',s.x,e.z);if(s.gen>=max)return;
 const n=s.gen?2:(s.L>=5?5:3),z0=e.z-e.d.r-.15;for(let i=0;i<n;i++){const a=n===1?0:(i/(n-1)-.5)*1.1+rnd(-.08,.08),v=24;addShot('c2',s.col,s.x,s.y,z0,Math.sin(a)*v,-Math.cos(a)*v,s.dmg*(s.gen?.5:.42),s.wid,{onHit:axShatter,gen:s.gen+1,L:s.L,skip:e,life:.55})}
 for(let i=0;i<6;i++)FXG.add({x:s.x,y:s.y,z:z0,vx:rnd(-4,4),vy:rnd(-1,3),vz:rnd(-4,1),g:8,life:.35,s0:.1,s1:0,str:2,c:CC(s.col),scroll:1})}
function axLaneHit(x,z0,skip){let b=null;for(const e of enemies){if(!axOk(e)||e===skip||e.z>z0||e.z<-46)continue;if(Math.abs(e.x-x)<e.d.r+.22&&(!b||e.z>b.z))b=e}return b}
function axRay(px,pz,dx,dz,skip,maxT){let b=null,bt=maxT;for(const e of enemies){if(!axOk(e)||e===skip)continue;const ex=e.x-px,ez=e.z-pz,t=ex*dx+ez*dz;if(t<=0||t>=bt)continue;if(Math.abs(ex*dz-ez*dx)<e.d.r+.25){bt=t;b=e}}return[b,bt]}
/* FULMINE: scariche a nastro rivolte alla camera (anima chiara + alone del colore dell'arma), percorso spezzato rifatto
   ogni 40 ms (crepitio). Tutte le scariche in DUE mesh dinamiche (2 draw call), pool fisso, niente allocazioni per fotogramma.
   amp>0 = scarica di corsia: ampiezza costante (resta nella corsia), larghezza che cresce un po' in lontananza (si legge fino in fondo). */
const ZAP=(()=>{/* + contorno scuro sotto (fusione normale, mezza opacita'): la scarica si legge anche sulla neve */const N=24,P=40,B=[],tn=new V3(),vw=new V3(),sd=new V3(),cc=new THREE.Color(),cg=new THREE.Color(),u=new V3(),v=new V3(),d=new V3(),WH=new THREE.Color(0xffffff);
 const idx=[];for(let b=0;b<N;b++)for(let i=0;i<P-1;i++){const a=(b*P+i)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 let glow=null,core=null,shade=null,live=0,dirty=false;const DK=new THREE.Color(0x140f26);
 const mk=sh=>{const g=new THREE.BufferGeometry(),n=N*P*2*3;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n),3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n),3).setUsage(THREE.DynamicDrawUsage));g.setIndex(idx);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:sh?.5:1,blending:sh?THREE.NormalBlending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
  m.frustumCulled=false;m.renderOrder=sh?1:2;m.visible=false;scene.add(m);return m};
 for(let i=0;i<N;i++)B.push({on:false,pts:Array.from({length:P},()=>new V3()),A:new V3(),B:new V3(),n:P,jag:.3,amp:0,w:.1,life:.2,t:0,rt:0,col:new THREE.Color(),sc:1});
 function path(b){const n=b.n;d.subVectors(b.B,b.A);const L=d.length()||1;u.set(-d.z,0,d.x);if(u.lengthSq()<1e-6)u.set(1,0,0);u.normalize();v.crossVectors(d,u).normalize();
  const amp=b.amp||b.jag*L*.5;let ou=0,ov=0;
  for(let i=0;i<P;i++){if(i>=n){b.pts[i].copy(b.B);continue}const k=i/(n-1),ta=b.amp?Math.min(1,k*16,(1-k)*16):Math.sin(k*Math.PI);ou=ou*.55+rnd(-1,1);ov=ov*.55+rnd(-1,1);
   b.pts[i].copy(b.A).addScaledVector(d,k).addScaledVector(u,ou*amp*ta).addScaledVector(v,ov*amp*ta*.7)}}
 function ribbon(m,bi,b,wk,col,f){const pa=m.geometry.attributes.position,ca=m.geometry.attributes.color,cp=camera.position,o=bi*P*2,n=b.n;
  for(let i=0;i<P;i++){const j=o+i*2;if(!b.on||i>=n){pa.setXYZ(j,0,-50,0);pa.setXYZ(j+1,0,-50,0);ca.setXYZ(j,0,0,0);ca.setXYZ(j+1,0,0,0);continue}
   const p=b.pts[i],pa0=b.pts[Math.max(0,i-1)],pb=b.pts[Math.min(n-1,i+1)];tn.subVectors(pb,pa0);vw.subVectors(cp,p);sd.crossVectors(tn,vw);
   const L=sd.length()||1,k=i/(n-1),ww=b.w*wk*(b.amp?(.45+.55*Math.min(1,k*12))*(1+.5*k):(.35+.65*Math.min(1,k*5))*(1-.5*k*k));sd.multiplyScalar(ww/L);
   pa.setXYZ(j,p.x+sd.x,p.y+sd.y,p.z+sd.z);pa.setXYZ(j+1,p.x-sd.x,p.y-sd.y,p.z-sd.z);ca.setXYZ(j,col.r*f,col.g*f,col.b*f);ca.setXYZ(j+1,col.r*f,col.g*f,col.b*f)}}
 return{
  bolt(ax,ay,az,bx,by,bz,col,o){let b=null;for(const x of B)if(!x.on){b=x;break}if(!b){b=B[0];for(const x of B)if(x.t/x.life>b.t/b.life)b=x}
   b.on=true;b.A.set(ax,ay,az);b.B.set(bx,by,bz);b.col.setHex(col);b.w=o.w||.08;b.life=o.life||.2;b.jag=o.jag||.3;b.amp=o.amp||0;b.n=Math.max(2,Math.min(P,o.n||12));b.sc=o.sc==null?1:o.sc;b.t=0;b.rt=.04;path(b);live++;return b},
  update(dt,S){if(!live)return;live=0;for(const b of B){if(!b.on)continue;b.t+=dt;if(b.t>=b.life){b.on=false;dirty=true;continue}live++;
   const dz=S*dt*b.sc;if(dz){b.A.z+=dz;b.B.z+=dz;for(const p of b.pts)p.z+=dz}b.rt-=dt;if(b.rt<=0){b.rt=.04;path(b)}}},
  sync(){if(!live&&!dirty)return;if(!glow){shade=mk(1);glow=mk();core=mk()}dirty=false;
   for(let i=0;i<N;i++){const b=B[i];let f=0;if(b.on){const q=b.t/b.life;f=(Math.random()<.16?.45:1)*(1-q*q)}
    cg.copy(b.col).multiplyScalar(HG*.24);cc.copy(WH).lerp(b.col,.45).multiplyScalar(HG*.95);ribbon(shade,i,b,1.9*f,DK,1);ribbon(glow,i,b,2.8,cg,f);ribbon(core,i,b,1,cc,f)}
   for(const m of[shade,glow,core]){m.geometry.attributes.position.needsUpdate=true;m.geometry.attributes.color.needsUpdate=true;m.visible=live>0}},
  clear(){for(const b of B)b.on=false;dirty=live>0;live=0},
  get n(){return live},hit:new Set(),ln:[],st:[]}})();
/* ACIDO: getto continuo di gocce (2 InstancedMesh: goccia luminosa + contorno scuro sul retro, si legge su ogni suolo) che
   arrivano fino in fondo alla corsia e lasciano macchie corrosive a terra (1 InstancedMesh con shader: macchia irregolare
   da texture fatta una volta, bordo scuro, centro acceso, bolle, si asciuga). Pool fissi, niente allocazioni per fotogramma. */
const ACD=(()=>{const NG=56,NS=110,G=[],SP=[],D=new THREE.Object3D(),v=new V3();let gm=null,go=null,sm=null,ns=0,bub=0,tick=0;
 for(let i=0;i<NG;i++)G.push({on:false,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,t:0,T:1,big:false,dmg:0,wid:'',L:1,col:0});
 for(let i=0;i<NS;i++)SP.push({on:false,x:0,z:0,r:.5,t:0,life:2,dps:0,wid:'',L:1,rot:0,sd:0});
 const tex=()=>{const N=64,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),d=x.createImageData(N,N),B=[];
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  B.push([0,.05,.26]);for(let i=0;i<6;i++){const a=i*1.047+r()*.6,q=.2+r()*.2;B.push([Math.cos(a)*q,Math.sin(a)*q*1.25,.13+r()*.12])}
  for(let i=0;i<14;i++){const a=r()*6.28,q=.5+r()*.4;B.push([Math.cos(a)*q*.85,Math.sin(a)*q,.025+r()*.045])}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const px=(i+.5)/N*2-1,py=(j+.5)/N*2-1;let f=0;for(const b of B){const dx=px-b[0],dy=py-b[1];f+=b[2]*b[2]/(dx*dx+dy*dy+.002)}
   const a=Math.max(0,Math.min(1,(f-.9)*3)),ed=Math.max(0,Math.min(1,(f-.9)*.9)),o=(j*N+i)*4;d.data[o]=255;d.data[o+1]=Math.round(ed*255);d.data[o+2]=0;d.data[o+3]=Math.round(a*255)}
  x.putImageData(d,0,0);return new THREE.CanvasTexture(c)};
 function mk(){const sg=new THREE.SphereGeometry(.5,8,6);
  gm=new THREE.InstancedMesh(sg,new THREE.MeshBasicMaterial({color:0xffffff}),NG);go=new THREE.InstancedMesh(sg,new THREE.MeshBasicMaterial({color:0x0f2406,side:THREE.BackSide}),NG);
  for(const m of[gm,go]){m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m)}
  const pg=new THREE.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);const aF=new THREE.InstancedBufferAttribute(new Float32Array(NS),1),aS=new THREE.InstancedBufferAttribute(new Float32Array(NS),1);
  aF.setUsage(THREE.DynamicDrawUsage);pg.setAttribute('aF',aF);pg.setAttribute('aS',aS);
  sm=new THREE.InstancedMesh(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
   uniforms:{map:{value:tex()},c:{value:new THREE.Color()},k:{value:1},t:{value:0}},
   vertexShader:'attribute float aF;attribute float aS;varying vec2 vU;varying float vF;varying float vS;void main(){vU=uv;vF=aF;vS=aS;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',
   fragmentShader:'uniform sampler2D map;uniform vec3 c;uniform float k,t;varying vec2 vU;varying float vF;varying float vS;void main(){vec4 m=texture2D(map,vU);float a=m.a*smoothstep(0.,.25,vF);if(a<.02)discard;'+
    'float e=m.g;vec2 q=vU*7.+vS*13.;float b=smoothstep(.82,.97,sin(q.x+t*2.1+vS*6.)*sin(q.y-t*1.7));vec3 dk=c*.16;vec3 col=mix(dk,c*(.45+.45*vF),smoothstep(.25,.85,e))+(c*.5+.35)*b*vF;col=mix(col,dk,smoothstep(.4,.05,e)*.8);gl_FragColor=vec4(col*k,a*(.7+.25*vF));}'}),NS);
  sm.count=0;sm.frustumCulled=false;sm.renderOrder=1;sm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(sm)}
 function splat(x,z,r,life,dps,wid,L,col){if(!sm)mk();let s=null;for(const q of SP)if(!q.on){s=q;break}if(!s){s=SP[0];for(const q of SP)if(q.t/q.life>s.t/s.life)s=q}
  s.on=true;s.x=x;s.z=z;s.r=r;s.t=0;s.life=life;s.dps=dps;s.wid=wid;s.L=L;s.rot=rnd(0,6.28);s.sd=Math.random();sm.material.uniforms.c.value.setHex(col)}
 function land(g,hit){const big=hit||g.big;splat(g.x,g.z,(g.L>=5?.7:.55)*(big?1.3:1)*rnd(.85,1.15),g.L>=5?3:2.2,g.dmg*(g.L>=5?2.4:2),g.wid,g.L,g.col);
  if(SV.fx||Math.random()<.5)for(let i=0;i<(hit?6:3);i++)SG.add({x:g.x,y:.12,z:g.z,vx:rnd(-2,2),vy:rnd(1.5,3.5),vz:rnd(-2,2),g:14,drag:1,life:rnd(.2,.36),s0:rnd(.05,.09),s1:0,c:CC(g.col),k:.8,scroll:1})}
 return{
  shoot(x,y,z,tx,tz,o){if(!gm)mk();let g=null;for(const q of G)if(!q.on){g=q;break}if(!g)return;
   const d=Math.hypot(tx-x,tz-z),big=!!o.big,T=big?.25+d/24:.06+d/40,h=big?rnd(1.8,2.8):rnd(.25,.6),y1=.06;
   g.on=true;g.big=big;g.x=x;g.y=y;g.z=z;g.T=T;g.t=0;g.g=8*h/(T*T);g.vx=(tx-x)/T;g.vz=(tz-z)/T;g.vy=(y1-y)/T+g.g*T/2;g.dmg=o.dmg;g.wid=o.wid;g.L=o.L;g.col=o.col;
   gm.material.color.setHex(o.col).multiplyScalar(HG*.6)},
  update(dt){if(!gm)return;const sc=phase==='run'||phase==='toArena'?S:0;let n=0;tick+=dt;
   for(const g of G){if(!g.on)continue;g.t+=dt;g.x+=g.vx*dt;g.z+=g.vz*dt;g.vy-=g.g*dt;g.y+=g.vy*dt;let hit=null;
    if(!g.big||g.vy<0)for(const e of enemies){if(!axOk(e)||e.d.crate&&g.big)continue;const r=(e.d.r||.5)+.18;if(Math.abs(e.x-g.x)<r&&Math.abs(e.z-g.z)<r+.25&&g.y<e.y+1.5){hit=e;break}}
    if(hit){hitE(hit,g.dmg,g.wid);if(g.L>=10)hit.slow=Math.max(hit.slow||0,.35);g.x=hit.x;g.z=hit.z+(hit.d.r||.5)*.6;land(g,true);g.on=false;continue}
    if(g.t>=g.T||g.y<=.05){land(g,false);g.on=false;continue}
    if(Math.random()<dt*(SV.fx?18:7))SG.add({x:g.x+rnd(-.08,.08),y:g.y,z:g.z,vx:g.vx*.25+rnd(-.6,.6),vy:g.vy*.2-.5,vz:g.vz*.25,g:6,drag:2,life:rnd(.16,.28),s0:rnd(.07,.12),s1:0,c:CC(g.col),k:.55});
    const sp=Math.hypot(g.vx,g.vy,g.vz),st=1+Math.min(1.6,sp*.035);D.position.set(g.x,g.y,g.z);v.set(g.x+g.vx,g.y+g.vy,g.z+g.vz);D.lookAt(v);D.scale.set(.25,.25,.25*st);D.updateMatrix();
    gm.setMatrixAt(n,D.matrix);D.scale.multiplyScalar(1.35);D.updateMatrix();go.setMatrixAt(n,D.matrix);n++}
   gm.count=go.count=n;if(n){gm.instanceMatrix.needsUpdate=true;go.instanceMatrix.needsUpdate=true}
   if(!sm)return;const aF=sm.geometry.attributes.aF,aS=sm.geometry.attributes.aS;let m=0;const dmgT=tick>=.2;if(dmgT)tick-=.2;bub-=dt;
   for(const s of SP){if(!s.on)continue;s.t+=dt;s.z+=sc*dt;if(s.t>=s.life||s.z>6){s.on=false;continue}const u=s.t/s.life,f=1-u*u,gr=s.t<.12?.55+.45*E.outB(s.t/.12):1;
    if(dmgT)for(const e of enemies){if(!axOk(e)||e.d.crate||e.y>1.4)continue;if(Math.abs(e.x-s.x)<s.r+(e.d.r||.5)*.5&&Math.abs(e.z-s.z)<s.r+(e.d.r||.5)*.5&&!(e.acT>0)){e.acT=.19;hitE(e,s.dps*.2,s.wid);if(s.L>=10)e.slow=Math.max(e.slow||0,.3)}}
    if(bub<=0&&SV.fx&&Math.random()<.3){bub=.05;SG.add({x:s.x+rnd(-s.r,s.r)*.6,y:.06,z:s.z+rnd(-s.r,s.r)*.6,vx:0,vy:rnd(.3,.8),vz:0,life:rnd(.25,.45),s0:.0001,s1:rnd(.07,.12),ease:E.bell,c:CC(0xe8ff9a),k:.6,scroll:1})}
    D.position.set(s.x,.035,s.z);D.rotation.set(0,s.rot,0);D.scale.set(s.r*2.2*gr,1,s.r*2.2*gr);D.updateMatrix();sm.setMatrixAt(m,D.matrix);aF.setX(m,f);aS.setX(m,s.sd);m++}
   sm.count=m;if(m){sm.instanceMatrix.needsUpdate=true;aF.needsUpdate=true;aS.needsUpdate=true}sm.material.uniforms.t.value+=dt;sm.material.uniforms.k.value=1;
   for(const e of enemies)if(e.acT>0)e.acT-=dt},
  clear(){for(const g of G)g.on=false;for(const s of SP)s.on=false;if(gm){gm.count=go.count=0;sm.count=0}},
  get n(){let a=0,b=0;for(const g of G)if(g.on)a++;for(const s of SP)if(s.on)b++;return[a,b]},k:0}})();
/* fuoco */
const AXF={
 criogeno(o){const bd=axBD(),n=o.L>=5?5:3,sp=o.L>=5?.3:.2;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2*sp+rnd(-.05,.05),v=rnd(22,27);addShot('i',o.W.col,o.x,o.y,o.z,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg,o.id,{life:Math.max(rnd(.4,.5),bd/v),onHit:axFreeze})}
  for(let i=0;i<3;i++)FXG.add({x:o.x,y:o.y,z:o.z-.3,vx:rnd(-3,3),vy:rnd(-.5,1),vz:-rnd(8,16),drag:3,life:.35,s0:.12,s1:0,c:CC(i?0xdff6ff:0x9ff3ff),scroll:0});SND.shot('criogeno',o.x,o.L)},
 fulmine(o){/* scarica di corsia: corre lungo la corsia fino in fondo e colpisce chi incontra, poi salta ai vicini (stessi bersagli totali e stesso calo di danno di prima) */
  const hops=o.L>=10?7:o.L>=5?5:3,X=clamp(o.x,-XMAX,XMAX),y0=o.y,z0=o.z-.55,ZE=-46,col=o.W.col,hit=ZAP.hit,ln=ZAP.ln,st=ZAP.st;hit.clear();ln.length=0;st.length=0;let dmg=o.st.dmg,left=hops;
  for(const e of enemies){if(!axOk(e)||e.inv||e.z>z0||e.z<ZE+1)continue;if(Math.abs(e.x-X)<(e.d.r||.5)+.42)ln.push(e)}ln.sort((a,b)=>b.z-a.z);
  /* due filamenti intrecciati lungo la corsia + traccia luminosa sul fondo stradale + scintille che restano a terra */
  ZAP.bolt(X,y0,z0,X,.8,ZE,col,{w:.075,life:.3,amp:.26,n:40,sc:0});ZAP.bolt(X,y0,z0,X,.8,ZE,col,{w:.03,life:.22,amp:.5,n:40,sc:0});
  SG.beam(X,.05,z0-.4,X,.05,ZE,col,.16,.3,.3);
  for(let z=z0-2;z>ZE+2;z-=rnd(2.2,3.6))SG.add({x:X+rnd(-.25,.25),y:.07,z,vx:rnd(-.6,.6),vy:rnd(.6,2.2),vz:0,g:7,drag:1,life:rnd(.18,.34),s0:rnd(.05,.09),s1:0,c:CC(col),k:.9,scroll:1});
  for(let i=0;i<3;i++){const z=rnd(ZE+6,z0-3),y=lerp(y0,.8,(z0-z)/(z0-ZE));ZAP.bolt(X,y,z,X+rnd(-1.3,1.3),y+rnd(-.5,1.1),z+rnd(-1.6,1.6),col,{w:.035,life:.14,jag:.55,n:8,sc:0})}
  /* bocca: croce di luce e lampo; in fondo alla corsia: la scarica si schianta all'orizzonte */
  SG.cross(o.x,y0,z0,0xffffff,.8,.16,.14,1);SG.flash(o.x,y0,z0,col,1.1,.12);SG.flash(X,.8,ZE,col,2.4,.26);SG.cross(X,.8,ZE,col,2.4,.28,.28,.7);
  const strike=e=>{hit.add(e);const ty=e.y+.45;SG.flash(e.x,ty,e.z,col,1.2,.14);sgSpark(e.x,ty,e.z,col,6,5);
   ZAP.bolt(e.x+rnd(-.5,.5),ty+rnd(.2,.6),e.z+rnd(-.4,.4),e.x+rnd(-.5,.5),ty-rnd(.2,.5),e.z+rnd(-.4,.4),0xffffff,{w:.03,life:.12,jag:.6,n:6});
   hitE(e,dmg,o.id);if(o.L>=10)e.slow=Math.max(e.slow||0,.8);dmg*=.86;left--};
  for(const e of ln){if(left<=0)break;strike(e);if(!e.d.crate)st.push(e)}
  /* corsia vuota: un ramo parte dalla scarica e va a prendere il nemico piu' vicino */
  if(!st.length&&left>0){const t=nearest(X,o.z,-1);if(t&&t.z>-30&&!hit.has(t)){const bz=Math.min(z0-.5,t.z+1.4),by=lerp(y0,.8,(z0-bz)/(z0-ZE));ZAP.bolt(X,by,bz,t.x,t.y+.45,t.z,col,{w:.09,life:.24,jag:.3,n:14});strike(t);st.push(t)}}
  /* salti: dal nemico gia' colpito piu' vicino a quello nuovo (rete che si allarga) */
  while(left>0&&st.length){let bs=null,bt=null,bd=5.5;for(const e of enemies){if(!axOk(e)||e.inv||hit.has(e)||e.d.crate)continue;for(const s of st){const dd=Math.hypot(e.x-s.x,e.z-s.z);if(dd<bd){bd=dd;bs=s;bt=e}}}
   if(!bt)break;ZAP.bolt(bs.x,bs.y+.45,bs.z,bt.x,bt.y+.45,bt.z,col,{w:.08,life:.22,jag:.32,n:14});strike(bt);st.push(bt)}
  lightX(X,1.4,-4,col,2.6);PP.ca=Math.max(PP.ca,.3);SND.shot('fulmine',o.x,o.L)},
 acido(o){/* getto continuo lungo la corsia: gocce basse e veloci (si fermano sul primo nemico) e, una su tre, gocce alte che
  scavalcano e ricadono piu' lontano: le macchie arrivano fino in fondo alla corsia. Lv.10: due getti affiancati */
  const X=clamp(o.x,-XMAX,XMAX),k=ACD.k=(ACD.k+1)%997,xs=o.L>=10?[X-.42,X+.42]:[X];
  for(let i=0;i<xs.length;i++){const u=((k*.618034+i*.5)%1),big=k%3===0,tz=-5-u*41,tx=clamp(xs[i]+rnd(-.28,.28),-XMAX,XMAX);
   ACD.shoot(o.x+(xs[i]-X)*.3,o.y-.04,o.z-.35,tx,tz,{dmg:o.st.dmg,wid:o.id,L:o.L,col:o.W.col,big})}
  SG.add({x:o.x,y:o.y,z:o.z-.5,vx:rnd(-.5,.5),vy:rnd(0,.6),vz:-rnd(2,4),drag:3,life:.18,s0:.14,s1:0,c:CC(o.W.col),k:.7});
  if(k%3===0)SND.shot('acido',o.x,o.L)},
 boomerang(o){const big=o.L>=10,mini=o.L>=5,tg=nearest(o.x,-13,-5),dur=big?.74:mini?.64:.52,rad=big?4.65:mini?2.75+.09*(o.L-5):1.55+.12*(o.L-1);
  const tx=big?0:tg?clamp(tg.x,-XMAX,XMAX):o.x,tz=tg?clamp(tg.z+(tg.d.ground?S*dur*.55:0),-24,-5):-12;
  const s=addShot('nb',o.W.col,o.x,o.y,o.z,0,0,o.st.dmg*o.cm,o.id,{fn:axLob,sx:o.x,sz:o.z,tx,tz,u:0,dur,h:big?4.1:3.1,y0:o.y,life:2,land:axNukeLand,L:o.L,rad});s.m.scale.setScalar(big?1.65:mini?1.3:1);
  fx.marker(tx,tz,o.W.col,rad,dur);fx.smoke(o.x,o.y,o.z,0x74706b,3,.32);R.rc.v+=5;SND.shot(o.id,o.x,o.L);return o.st.rate*(big?1.85:mini?1.42:1)},
 aculei(o){AX.alt=!AX.alt;const xs=o.L>=5?[o.x-.15,o.x+.15]:[o.x+(AX.alt?.08:-.08)];for(const x of xs){const a=rnd(-.05,.05);addShot('n',o.W.col,x,o.y,o.z,Math.sin(a)*36,-Math.cos(a)*36,o.st.dmg,o.id,{life:1.4,onHit:o.L>=10?axPoison:null})}SND.shot('aculei',o.x,o.L);if(Math.random()<.25)casing()},
 mine(o){const bd=axBD(),n=o.L>=5?2:1,li=LANES.reduce((b,v,i)=>Math.abs(v-o.x)<Math.abs(LANES[b]-o.x)?i:b,0);for(let i=0;i<n;i++){const l=clamp(li+(n>1?(i?1:-1):0)+(n>1&&li===0?1:0)-(n>1&&li===4?1:0),0,4);
   addShot('mn',o.W.col,o.x,o.y,o.z,0,0,o.st.dmg,o.id,{fn:axLob,sx:o.x,sz:o.z,tx:LANES[l],tz:bd>12?rnd(-bd-.6,-bd+1.6):rnd(-13,-9),u:0,dur:.45,h:2,y0:o.y,life:9,land:axMineLand,L:o.L})}SND.shot('mine',o.x,o.L)},
 fiamma(o){const sp=o.L>=10?.2:.13,bd=axBD();for(let i=0;i<2;i++){const a=rnd(-sp,sp),v=Math.max(rnd(22,26),bd*rnd(1.95,2.2)),life=bd>11?.76:o.L>=5?.62:.5;/* la fiamma rallenta (attrito 1,2): per arrivare al boss parte piu' veloce */addShot('fl',0xff6a00,o.x,o.y-.05,o.z-.2,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg,o.id,{fn:axFlame,life,l0:life,hit:new Set(),burn:o.st.dmg*(o.L>=10?8:4),wide:o.L>=10})}
  LM.intensity=1.2;SND.shot('fiamma',o.x,o.L)},
 meteora(o){const n=o.L>=10?4:o.L>=5?3:2,ts=axTargets(n,-28,-4);for(let i=0;i<n;i++){const tg=ts[i]||null,tx=tg?tg.x:LANES[rint(0,4)],tz=tg?tg.z:rnd(-20,-10),mk=efxNew('ring',0xff3c1a);mk.rotation.x=-Math.PI/2;mk.position.set(tx,.06,tz);
   addShot('mt',o.W.col,tx-5+rnd(-2,2),16,tz-9,0,0,o.st.dmg,o.id,{fn:axMeteor,tg,tx,tz,sx:tx-5+rnd(-2,2),sz:tz-9,u:0,dur:.6,dl:.2+i*.16,life:4,mk,L:o.L})}
  fx.flash(o.x,o.y+.6,o.z,o.W.col,1.6,.25);for(let i=0;i<8;i++)FXG.add({x:o.x,y:o.y+.4,z:o.z,vx:rnd(-1,1),vy:rnd(8,12),vz:rnd(-1,0),life:.5,s0:.14,s1:0,str:2,c:CC(0xff6a00),scroll:0});SND.shot('meteora',o.x,o.L)},
 doppietta(o){const bd=axBD(),n=o.L>=5?9:7;for(let i=0;i<n;i++){const a=rnd(-.26,.26),v=rnd(27,33);addShot('k',o.W.col,o.x+rnd(-.1,.1),o.y,o.z,Math.sin(a)*v,-Math.cos(a)*v,o.st.dmg,o.id,{life:Math.max(rnd(.38,.5),bd/v),onHit:axKnock,inc:o.L>=10})}
  R.rc.v+=9;shake(.08);fovKick=2;LM.intensity=1.8;fx.smoke(o.x,o.y,o.z-.6,0xcfd5dc,4,.45,{scroll:0});casing();casing();SND.shot('doppietta',o.x,o.L)},
 gatling(o){AX.spin=Math.min(1,AX.spin+.07);AX.spinT=.22;AX.alt=!AX.alt;AX.gn++;const x=o.x+(o.L>=5?(AX.alt?.14:-.14):0),a=rnd(-.035,.035)*(1+AX.spin),tr=o.L>=10&&AX.gn%5===0;
  addShot('b',tr?0xff6a00:o.W.col,x,o.y,o.z,Math.sin(a)*34,-Math.cos(a)*34,o.st.dmg*(tr?2:1),o.id,tr?{ex:1.3}:null);if(Math.random()<.6)casing();SND.shot('gatling',o.x,o.L,AX.spin);
  return lerp(o.st.rate,o.st.rate*.27,AX.spin)},
 buconero(o){const kv=clamp(axBD()/11,1,1.8);/* arriva al bersaglio dell'arena e ci resta sopra */addShot('h',o.W.col,o.x,o.y+.3,o.z-.6,0,-13*kv,o.st.dmg,o.id,{fn:axHole,kv,life:o.L>=5?2.8:2.3,pr:o.L>=5?4.2:3.2,big:o.L>=10});R.rc.v+=8;shake(.06);PP.ca=Math.max(PP.ca,.4);SND.shot('buconero',o.x,o.L)},
 prisma(o){const cols=[0xff7ae0,0x00e5ff,0xffee55];AX.pc=(AX.pc+1)%3;const col=cols[AX.pc],tg=axLaneHit(o.x,-1,null),z1=tg?tg.z:-46,w=o.L>=10?.3:.22;
  fx.beam(o.x,o.y,o.z-.3,z1,col,w*1.5,.1);fx.beam(o.x,o.y,o.z-.3,z1,0xffffff,w*.5,.09);
  if(tg){hitE(tg,o.st.dmg,o.id);fx.flash(tg.x,o.y,tg.z,col,1.1,.08);if(Math.random()<.5)fx.spark(tg.x,o.y,tg.z+.3,col,3,4);
   const ns=o.L>=10?3:o.L>=5?2:0;for(let k=0;k<ns;k++){const a=ns===2?(k?.36:-.36):(k-1)*.42,dx=Math.sin(a),dz=-Math.cos(a),[e2,t]=axRay(tg.x,tg.z,dx,dz,tg,18),c2=cols[(AX.pc+k+1)%3];
    axSeg(tg.x,o.y,tg.z,tg.x+dx*t,o.y,tg.z+dz*t,c2,w*.7,.1);if(e2){hitE(e2,o.st.dmg*.55,o.id);fx.flash(e2.x,o.y,e2.z,c2,.8,.08)}}}
  SND.shot('prisma',o.x,o.L)},
 sonico(o){const w=o.L>=10?8.6:o.L>=5?4.4:2.8;addShot('w',o.W.col,o.L>=10?0:o.x,o.y-.1,o.z-.4,0,-24,o.st.dmg,o.id,{fn:axWave,life:1.3,hit:new Set(),w,kt:0});R.rc.v+=7;shake(.08);fovKick=2.2;PP.ca=Math.max(PP.ca,.35);fx.ring(o.x,.06,-.5,o.W.col,2.5,.35);SND.shot('sonico',o.x,o.L)},
 cristallo(o){addShot('c',o.W.col,o.x,o.y,o.z,0,-31,o.st.dmg,o.id,{onHit:axShatter,gen:0,L:o.L});SND.shot('cristallo',o.x,o.L)},
};
/* modelli 3D delle armi */
const AXM={
 criogeno(g,m){P('box',m.body,.7,.48,1,0,0,0,g);const t=P('cyl',m.glow,.32,.78,.32,0,.42,.12,g);t.rotation.x=Math.PI/2;for(const z of[-.2,.44])P('cyl',m.dark,.38,.07,.38,0,.42,z,g).rotation.x=Math.PI/2;
  P('cyl',m.dark,.2,.5,.2,0,0,-.7,g).rotation.x=Math.PI/2;P('cone',m.acc,.44,.36,.44,0,0,-1.05,g).rotation.x=Math.PI/2;for(let i=0;i<4;i++){const a=i*1.571+.785;P('box',m.acc,.04,.2,.26,Math.cos(a)*.28,Math.sin(a)*.28,-.55,g).rotation.z=a}P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 fulmine(g,m){P('box',m.body,.62,.5,1.1,0,0,0,g);P('cyl',m.dark,.12,1.2,.12,0,.05,-.7,g).rotation.x=Math.PI/2;for(let i=0;i<4;i++)P('tor',m.glow,.4,.4,.4,0,.05,-.25-i*.2,g);
  for(const s of[-1,1]){P('box',m.dark,.08,.1,.7,s*.24,.05,-1.05,g);P('sph',m.glow,.13,.13,.13,s*.24,.05,-1.42,g)}P('box',m.dark,.22,.45,.3,0,-.4,.3,g);P('box',m.acc,.5,.08,.5,0,.3,.1,g)},
 acido(g,m){P('box',m.body,.8,.45,.9,0,0,0,g);P('sph',m.glow,.62,.62,.62,0,.48,.12,g);P('tor',m.dark,.66,.66,.66,0,.48,.12,g).rotation.x=Math.PI/2;P('cyl',m.dark,.34,.6,.34,0,0,-.7,g).rotation.x=Math.PI/2;P('cyl',m.acc,.42,.1,.42,0,0,-1,g).rotation.x=Math.PI/2;
  P('box',m.glow,.06,.14,.06,.1,-.12,-1.02,g);P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 boomerang(g,m){WDES.boomerang(g,m,m.L||1)},
 aculei(g,m){P('box',m.body,.6,.46,.9,0,0,0,g);for(let i=0;i<3;i++){const a=i*2.094;P('cyl',m.dark,.08,1.2,.08,Math.cos(a)*.11,Math.sin(a)*.11+.04,-.85,g).rotation.x=Math.PI/2}P('cyl6',m.acc,.34,.16,.34,0,.04,-.4,g).rotation.x=Math.PI/2;
  for(let i=0;i<6;i++){const a=i*1.047;P('cone',m.glow,.08,.18,.08,Math.cos(a)*.3,Math.sin(a)*.3,.05,g).rotation.z=a-Math.PI/2}P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 mine(g,m){P('box',m.body,.9,.55,.9,0,0,0,g);P('cyl',m.dark,.5,.7,.5,0,.15,-.55,g).rotation.x=-.25;for(let i=0;i<3;i++)P('cyl6',m.acc,.44,.08,.44,0,.36+i*.1,.2,g);P('sph',m.glow,.12,.12,.12,0,.58,.2,g);for(const s of[-1,1])P('box',m.dark,.1,.4,.1,s*.36,-.45,.3,g)},
 fiamma(g,m){P('box',m.body,.6,.42,.9,0,.05,0,g);for(const s of[-1,1])P('cyl',m.acc,.26,.9,.26,s*.26,-.28,.1,g).rotation.x=Math.PI/2;P('cyl',m.dark,.16,1.1,.16,0,.08,-.9,g).rotation.x=Math.PI/2;P('cyl',m.dark,.26,.14,.26,0,.08,-1.42,g).rotation.x=Math.PI/2;
  P('sph',m.glow,.1,.1,.1,0,-.06,-1.4,g);P('box',m.dark,.06,.18,.4,0,.32,-.2,g)},
 meteora(g,m){P('box',m.body,.8,.4,.8,0,0,0,g);P('cyl',m.dark,.08,.8,.08,0,.5,0,g);const d=P('cone',m.acc,.9,.3,.9,0,.95,-.1,g);d.rotation.x=Math.PI+.4;P('sph',m.glow,.16,.16,.16,0,.88,-.25,g);P('box',m.dark,.14,.14,.7,0,0,-.6,g);P('box',m.glow,.06,.06,.2,0,0,-.98,g)},
 doppietta(g,m){P('box',m.body,.7,.45,.8,0,0,.15,g);for(const s of[-1,1])P('cyl',m.dark,.2,1.5,.2,s*.13,.06,-.75,g).rotation.x=Math.PI/2;P('box',m.acc,.5,.22,.36,0,-.1,-.6,g);P('box',m.dark,.24,.5,.3,0,-.42,.4,g);P('box',m.glow,.36,.04,.04,0,.2,-1.48,g)},
 gatling(g,m){P('box',m.body,.8,.55,.8,0,0,.2,g);const sp=new THREE.Group();sp.position.z=-.55;g.add(sp);for(let i=0;i<6;i++){const a=i*1.047;P('cyl',m.dark,.1,1.3,.1,Math.cos(a)*.17,Math.sin(a)*.17,-.2,sp).rotation.x=Math.PI/2}for(const z of[-.1,-.75])P('cyl6',m.acc,.5,.08,.5,0,0,z,sp).rotation.x=Math.PI/2;
  g.userData.spin=sp;P('box',m.dark,.3,.3,.5,0,.4,.25,g);P('box',m.glow,.2,.05,.3,0,.56,.25,g)},
 buconero(g,m){P('box',m.body,.7,.5,.9,0,0,.15,g);const r=P('tor',m.glow,1.1,1.1,1.1,0,.05,-.6,g);P('tor',m.acc,.8,.8,.8,0,.05,-.6,g).rotation.y=Math.PI/2;P('sph',new THREE.MeshBasicMaterial({color:0x000000}),.42,.42,.42,0,.05,-.6,g);
  for(const s of[-1,1])P('box',m.dark,.08,.08,.7,s*.4,.05,-.35,g);P('box',m.dark,.22,.45,.3,0,-.4,.35,g)},
 prisma(g,m){if(!GEO.cyl3)GEO.cyl3=new THREE.CylinderGeometry(.5,.5,1,3);P('box',m.body,.6,.42,1,0,0,0,g);const c=P('cyl3',m.glow,.56,1.1,.56,0,.38,-.25,g);c.rotation.x=Math.PI/2;for(const z of[-.7,-.95])P('tor',m.acc,.36,.36,.36,0,.05,z,g);P('sph',m.glow,.16,.16,.16,0,.05,-1.05,g);P('box',m.dark,.22,.45,.3,0,-.4,.25,g)},
 sonico(g,m){P('box',m.body,.7,.6,.8,0,0,.2,g);const h=P('cone',m.dark,1.2,.9,1.2,0,.05,-.55,g);h.rotation.x=Math.PI/2;for(let i=0;i<3;i++)P('tor',m.glow,.5+i*.3,.5+i*.3,.5+i*.3,0,.05,-.25-i*.22,g);P('sph',m.acc,.3,.3,.3,0,.05,-.2,g);P('box',m.dark,.22,.45,.3,0,-.45,.35,g)},
 cristallo(g,m){P('box',m.body,.6,.4,.9,0,0,.1,g);P('oct',m.glow,.4,.4,1.3,0,.1,-.7,g);for(const s of[-1,1]){const o=P('oct',m.acc,.18,.18,.6,s*.32,.2,-.4,g);o.rotation.z=s*.3}P('oct',m.glow,.2,.5,.2,0,.5,.05,g);P('box',m.dark,.22,.45,.3,0,-.4,.3,g)},
};

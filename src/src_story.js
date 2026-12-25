//@@DATA
/* STORIA (4.5.0, richieste utente): animazione d'inizio (diapositive su uno schermo dell'hangar) e animazione finale. Testi: [secondo, IT, EN] */
const STL=[
 [[0,'C’era un mondo. Ha bruciato tutta la sua essenza, e si è ammalato.','There was a world. It burned all its essence, and fell sick.'],
  [3.7,'Allora ha mandato undici rover nel buio. Ognuno per la sua strada.','So it sent eleven rovers into the dark. Each one its own way.'],
  [7.3,'L’ultimo ha visto una luce, lontano.','The last one saw a light, far away.'],
  [10.3,'E l’ha seguita.','And followed it.']],
 [[10,'L’equilibrio della galassia è stato ripristinato.','The balance of the galaxy has been restored.'],
  [15.2,'Il segnale è partito. L’Undici deve restare.','The signal is on its way. Eleven must stay.']]];
//@@CODE
/* ================= STORIA =================
 INIZIO (k=0): si svolge nell'hangar vero. La camera parte a tutto schermo su un monitor verticale del muro dove scorrono quattro diapositive (STD, canvas 2D 180x320 a 20 fotogrammi al secondo:
 il mondo malato, gli undici rover, la luce, l'arrivo con la navicella, che e' l'hangar stesso), poi indietreggia (STZ) finche' si vedono il rover e l'oblo'. 17 secondi, tocco = diapositiva dopo.
 Fuori dall'oblo' (stHangar/stOut) c'e' Numen piccolo tra le altre luci, mai spiegato (richiesta utente), e ogni tanto passa qualcosa: asteroidi, un cargo, una cometa, Zarko col chiosco.
 FINALE (k=1): battuto Numen asceso, premendo HANGAR il rover vola nello spazio (scena FIN), la camera gli gira attorno, entra nei suoi occhi, nero, segnale radio e una frase.
 STO.on: 0 chiusa, 1 inizio, 2 finale. L'inizio si vede una volta (SV.sto bit 4; 1 e 2 erano delle scene vecchie); entrambe si riaprono dalle opzioni. Nei test non partono da sole (navigator.webdriver, salvo window.__sto). Orologio di prova window.__stT */
const STO={on:0,t:0,i:-1,ct:0,bg:{},end:null,W:180,H:320,cv:null,x:null,p:new THREE.Vector3(),q:new THREE.Quaternion(),q1:new THREE.Quaternion(),v:new THREE.Vector3(),fin:0,ty:0};
const STZ=13,STEND=17;
const STP=[0xd9773a,0x8fc7ef,0x7ccf4a,0xff6a2a,0x8a68ec];
function stRng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
/* fondale: cielo sfumato a retino e stelle fisse, disegnato una volta per scena */
function stBack(id,a,b,n,y0){if(STO.bg[id])return STO.bg[id];const c=document.createElement('canvas');c.width=STO.W;c.height=STO.H;const x=c.getContext('2d'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],r=stRng(id.length*991+7);
 x.fillStyle=a;x.fillRect(0,0,STO.W,STO.H);x.fillStyle=b;for(let y=y0;y<STO.H;y++){const v=(y-y0)/190*16;for(let i=0;i<STO.W;i++)if(B[(y&3)*4+(i&3)]<v-1)x.fillRect(i,y,1,1)}
 for(let i=0;i<n;i++){x.fillStyle=r()<.25?'#d8dde3':'#4c5563';x.fillRect(r()*STO.W|0,r()*STO.H|0,1,1)}return STO.bg[id]=c}
const stQ=(c,x,y,w,h)=>{STO.x.fillStyle=c;STO.x.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function stDisc(cx,cy,r,c,d,lx){const x=STO.x;for(let y=-r;y<=r;y++){const w=Math.sqrt(r*r-y*y)|0;x.fillStyle=d;x.fillRect(cx-w|0,cy+y|0,w*2,1);const s=w*lx;x.fillStyle=c;x.fillRect(cx-w|0,cy+y|0,Math.max(0,w+s),1);const n=Math.min(6,r/6|0);x.fillStyle=d;for(let k=0;k<n;k++)if((y+k)&1&&w>r*.3)x.fillRect((cx+s|0)-1-k,cy+y|0,1,1)}}
function stStar(cx,cy,r,c,w){if(r<1){stQ(c,cx,cy,1,1);return}for(let i=0;i<=r;i++){const k=Math.max(1,Math.round(w*Math.pow(1-i/r,2.2)));stQ(c,cx-(k>>1),cy-i,k,1);stQ(c,cx-(k>>1),cy+i,k,1);stQ(c,cx-i*.8,cy-(k>>1),1,k);stQ(c,cx+i*.8,cy-(k>>1),1,k)}}
/* navicella-hangar vista da dietro e di lato: scafo tozzo, oblo' tondo acceso, due motori */
function stShip(x,y,s,t){const q=(c,a,b,w,h)=>stQ(c,x+a*s,y+b*s,Math.max(1,w*s),Math.max(1,h*s));const f=3+2*Math.sin(t*31);q('#ff6a00',-15,15,7,f+4);q('#ff6a00',8,15,7,f+4);q('#ffb000',-13.500,15,4,f);q('#ffb000',9.5,15,4,f);
 q('#0d1016',-22,-9,44,20);q('#4c5563',-20,-8,40,17);q('#7d8794',-20,-8,40,2);q('#2f3642',-20,4,40,5);q('#4c5563',-13,-15,26,8);q('#7d8794',-13,-15,26,2);q('#2f3642',-17,9,11,6);q('#2f3642',6,9,11,6);q('#ffb000',-20,1,40,1);
 if(s>.35){for(let i=-6;i<=6;i++){const w=Math.sqrt(37-i*i);q('#0d1016',-w,-1+i*.9,w*2,1.2)}for(let i=-4;i<=4;i++){const w=Math.sqrt(18-i*i);q('#00e5ff',-w,-1+i*.9,w*2,1.2)}q('#1f6f8a',-1,-1,3,4)}else q('#00e5ff',-3,-3,6,6)}
const STD=[
 /* il mondo malato: ciminiere, smog che scorre, finestre che si spengono */
 t=>{const x=STO.x;x.drawImage(stBack('male','#1b2029','#6a3a1e',0,20),0,0);stDisc(126,74,19,'#ff6a00','#6a3a1e',.9);for(let k=0;k<4;k++)stQ('#6a3a1e',104,66+k*7,46,2);
  const r=stRng(23);for(let L=0;L<3;L++){const c=['#3a2a20','#1b2029','#0d1016'][L],y0=196+L*26;for(let i=0,px=-6;px<186;i++){const w=10+r()*16,h=34+r()*(78-L*14),st=r()<.4;stQ(c,px,y0-h,w,200);if(st){stQ(c,px+w*.3,y0-h-22,4,24);for(let k=0;k<6;k++){const v=(t*.22+k/6+i*.13)%1,s=3+v*13;stQ(k&1?'#3a2a20':'#4c5563',px+w*.3+v*30-s/2,y0-h-22-v*46,s,s*.62)}}
    for(let a=3;a<w-3;a+=4)for(let b=5;b<h-4;b+=7){const T0=.5+r()*5;if(r()<.55&&(t<T0||t<T0+.3&&(t*20&1)))stQ(L?'#ffb000':'#ff6a00',px+a,y0-h+b,2,3)}px+=w+2+r()*3}}
  for(let k=0;k<5;k++){const y=120+k*21,o=((t*(6+k*2)+k*61)%260)-60;for(let i=0;i<60;i++)if((i+k)&1)stQ('#6a3a1e',o+i*2,y+Math.sin(i*.3+k)*3,2,2)}stQ('#0d1016',0,262,180,60)},
 /* undici rover, undici direzioni */
 t=>{STO.x.drawImage(stBack('undici','#000000','#1b2029',90,90),0,0);const X=90,Y=356;stDisc(X,Y,150,'#6a3a1e','#1b2029',.35);for(let k=0;k<7;k++){const a=-.55+k*.18;for(let i=0;i<22;i++)if(i&1)stQ(k&1?'#3a2a20':'#4c5563',X+Math.sin(a)*148+((t*3+i*2+k*7)%44)-22,Y-Math.cos(a)*(140-k%3*9),2,2)}
  [[14,196],[30,96],[12,24],[58,150],[62,38],[92,92],[104,14],[126,136],[134,52],[166,104],[170,206]].forEach((q,i)=>{const a=t-.1-((i*7)%11)*.09;if(a<=0)return;const bx=90+(q[0]-90)*.62,by=Y-Math.sqrt(Math.max(0,22500-(bx-X)*(bx-X)))+4,at=v=>{const e=1-Math.pow(1-v,1.7);return[lerp(bx,q[0],e*e*.35+e*.65),lerp(by,q[1],e)]},u=Math.min(1,a/3.7);for(let k=18;k>=0;k--){const v=u-k*.017;if(v<0)continue;const p=at(v);if(k)stQ(k<6?'#00e5ff':'#1f6f8a',p[0],p[1],k<6?2:1,2);else{stQ('#d8dde3',p[0]-2,p[1]-2,5,4);stQ('#00e5ff',p[0]-1,p[1]-3,2,1)}}})},
 /* una luce lontana: la navicella piccola nel vuoto, la stella cresce */
 t=>{STO.x.drawImage(stBack('luce','#000000','#0d1016',46,150),0,0);const r=stRng(77);for(let i=0;i<34;i++){const v=20+r()*60,x=r()*180,y=(r()*320+t*v)%320;stQ(i%5?'#4c5563':'#d8dde3',x,y,1,i%3?2:4)}
  const u=sat((t-.5)/2.3);if(t>.5){stStar(118,66,2+u*u*15+Math.sin(t*5),'#ffb000',1+u*4);stStar(118,66,1+u*7,'#ffffff',1+u*3)}stShip(66+u*16+Math.sin(t*1.7)*2,206-u*24+Math.sin(t*2.3)*2,1.05-.3*u,t)},
 /* l'arrivo: cinque mondi e la luce in mezzo */
 t=>{STO.x.drawImage(stBack('arriva','#000000','#1b2029',110,120),0,0);const u=E.outC(sat(t/2.6));stStar(118,72,24+Math.sin(t*2)*2,'#ffb000',6);stStar(118,72,10,'#ffffff',4);
  [[28,150,10],[62,112,8],[40,58,6],[156,132,9],[150,34,7]].forEach((p,i)=>stDisc(p[0],p[1]-3*u,p[2],hex(STP[i]),'#0d1016',.15));stShip(lerp(60,96,u),lerp(250,176,u)+Math.sin(t*2)*1.5,lerp(.95,.42,u),t)}];
/* disegna la diapositiva i al tempo t della diapositiva; cambio con uno scatto verso l'alto, righe del monitor */
function stSlide(i,t){const x=STO.x;x.save();x.setTransform(1,0,0,1,0,0);const k=i&&t<.2?t/.2:1;if(k<1){x.drawImage(STO.cv,0,-Math.round(k*60));x.fillStyle='#000';x.fillRect(0,320-Math.round(k*320)-8,180,8);x.translate(0,Math.round((1-k)*320));x.beginPath();x.rect(0,0,180,320);x.clip()}STD[i](t);x.restore();x.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<320;y+=3)x.fillRect(0,y,180,1)}
function stLine(tx,sp){const el=ui('stoL');let h='',d=.12;for(const w of tx.split(' ')){h+='<span class="w">';for(const ch of w){d+=sp;h+=`<i style="animation-delay:${d.toFixed(2)}s">${ch}</i>`}h+='</span> ';d+=/[.,]$/.test(w)?sp*6:sp}el.className='';el.innerHTML=h;return d+.2}
/* ---------- hangar: monitor delle diapositive, Numen nell'oblo', chi passa fuori ---------- */
const SMN={x:3.5,y:2.75,w:.78,h:1.3867};
/* piccoli modelli con la luce cotta nei colori dei vertici: una sola mesh ciascuno. [forma, colore, x,y,z, sx,sy,sz, rz, acceso] */
function stMini(L){const P=[],C=[],v=new THREE.Vector3(),n=new THREE.Vector3(),c=new THREE.Color(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();for(const [k,col,x,y,z,sx,sy,sz,rz,lit] of L){const g=GEO[k].index?GEO[k].toNonIndexed():GEO[k],a=g.attributes.position;m.compose(v.set(x,y,z),q.setFromEuler(e.set(0,0,rz||0)),n.set(sx,sy,sz));const o=P.length;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m);P.push(v.x,v.y,v.z)}
  for(let i=o;i<P.length;i+=9){n.set((P[i+4]-P[i+1])*(P[i+8]-P[i+2])-(P[i+5]-P[i+2])*(P[i+7]-P[i+1]),(P[i+5]-P[i+2])*(P[i+6]-P[i])-(P[i+3]-P[i])*(P[i+8]-P[i+2]),(P[i+3]-P[i])*(P[i+7]-P[i+1])-(P[i+4]-P[i+1])*(P[i+6]-P[i])).normalize();const f=lit?1:.28+.72*Math.max(0,n.x*-.6+n.y*.6+n.z*.5);c.setHex(col).multiplyScalar(f);for(let j=0;j<3;j++)C.push(c.r,c.g,c.b)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return new THREE.Mesh(g,STO.mm||(STO.mm=new THREE.MeshBasicMaterial({vertexColors:true,fog:false})))}
function stZarko(){const L=[['box',0x6a3a1e,0,-.5,0,3,.55,1.3],['box',0x3a2a20,0,-.84,0,2.5,.2,1.1],['box',0xffb000,0,-.18,.1,3.2,.12,1.5,0,1],['box',0x3a2a20,0,.35,-.55,2.7,1.1,.1]];for(const s of[-1,1])L.push(['box',0x7d8794,s*1.4,.4,.55,.1,1.2,.1],['cone',0xff6a00,s*1,-1.25,0,.5,.7,.5,Math.PI,1],['cone',0xffb000,s*1,-1.12,0,.28,.4,.28,Math.PI,1]);
 for(let k=0;k<7;k++)L.push(['box',k&1?0xd8dde3:0xb0122a,-1.32+k*.44,1.08,.25,.44,.14,1.75],['box',k&1?0xd8dde3:0xb0122a,-1.32+k*.44,.92,1.1,.44,.26,.06]);
 L.push(['box',0x0d1016,.1,1.66,0,1.9,.62,.12],['box',0x00e5ff,.1,1.66,.08,1.6,.1,.04,0,1],['box',0xffb000,.1,1.84,.08,1.3,.08,.04,0,1],['box',0xffb000,.1,1.48,.08,1.3,.08,.04,0,1]);for(let k=0;k<6;k++)L.push(['box',k&1?0x00e5ff:0xffb000,-1.25+k*.5,.72-.07*Math.sin(k*1.2),1.12,.09,.09,.09,0,1]);
 L.push(['box',0x8ad62a,-.35,.12,.3,.42,.5,.36],['box',0x8ad62a,-.35,.52,.38,.5,.36,.5],['sph',0xffb000,-.5,.68,.6,.2,.2,.14,0,1],['sph',0xffb000,-.2,.68,.6,.2,.2,.14,0,1],['box',0x8ad62a,.1,.25,.45,.4,.1,.1,.6],['cyl',0xb0122a,.8,.02,.35,.18,.36,.18],['cyl',0x00e5ff,1.05,-.02,.35,.14,.28,.14,0,1]);return stMini(L)}
function stHangar(r,sp,st,WZ){const B=(w,h,d,x,y,z,c,p)=>P('box',MS(c),w,h,d,x,y,z,p);
 {const g=new THREE.Group();g.position.set(SMN.x,SMN.y,WZ+.1);st.add(g);B(SMN.w+.14,SMN.h+.14,.12,0,0,0,0x1c2028,g);B(SMN.w+.2,.06,.16,0,SMN.h/2+.1,0,0xd99a1a,g);B(.18,.3,.06,0,-SMN.h/2-.2,0,0x1c2028,g);
  r.scr=new THREE.Mesh(new THREE.PlaneGeometry(SMN.w,SMN.h),new THREE.MeshBasicMaterial({map:r.scrT,color:0xa0ffff,fog:false}));r.scr.position.set(SMN.x,SMN.y,WZ+.168);HNG.sc.add(r.scr)}
 /* Numen: una stella tra le altre, solo un po' piu' ferma delle altre; a guardarla bene ha un occhio */
 {const t=hgTex(64,64,(x,w)=>{const s=(c,R,k)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i&1?R*k:R;x[i?'lineTo':'moveTo'](32+Math.sin(a)*q,32-Math.cos(a)*q)}x.fill()};const g=x.createRadialGradient(32,32,1,32,32,30);g.addColorStop(0,'rgba(255,190,90,.5)');g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.fillRect(0,0,64,64);s('#ffb000',31,.13);s('#ffffff',20,.2);x.fillStyle='#0d1016';x.beginPath();x.ellipse(32,32,5,2.6,0,0,7);x.fill();x.fillStyle='#ffffff';x.fillRect(31,30,2,4)});
  r.num=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false}));r.num.position.copy(HNG.at(.3,-.01,130));r.num.scale.setScalar(HNG.ar*130*.2);sp.add(r.num)}
 const rk=stRng(5),R1=()=>rk()*2-1,ast=[];for(let k=0;k<7;k++)ast.push(['ico',k%3?0x4c5563:0x6a3a1e,R1()*5,R1()*1.6,R1()*2,.5+rk()*1.1,.4+rk()*.8,.5+rk()*.9,rk()*3]);
 const car=[['box',0x4c5563,0,0,0,7,1,1.4],['box',0x2f3642,3.9,.35,0,1.4,1.5,1.5],['box',0xffb000,4.4,.7,.78,.5,.2,.05,0,1],['box',0x6a3a1e,-2,.95,0,1.6,.9,1.3],['box',0x1f6f8a,-.1,.95,0,1.6,.9,1.3],['box',0x6a3a1e,1.8,.95,0,1.6,.9,1.3],['cone',0xff6a00,-4,0,0,.8,1.6,.8,1.57,1],['cone',0xffb000,-3.8,0,0,.4,.9,.4,1.57,1]];for(let k=0;k<6;k++)car.push(['box',0x00e5ff,-2.8+k*1,-.1,.72,.3,.16,.05,0,1]);
 const com=[['ico',0xd8dde3,0,0,0,.7,.7,.7,0,1]];for(let k=0;k<9;k++)com.push(['box',k<3?0x00e5ff:k<6?0x2a4fa0:0x1f6f8a,-1-k*1.15,R1()*.12,0,1.1,.42-.04*k,.1,0,1]);
 r.pass=[{m:stZarko(),D:26,s:.12,v:.15,y:-.13,bob:.025,z:1},{m:stMini(ast),D:60,s:.04,v:.07,y:-.06,bob:0,sp:.25},{m:stMini(car),D:60,s:.045,v:.085,y:-.02,bob:.008},{m:stMini(com),D:90,s:.035,v:.5,y:-.05,bob:0,dv:-.16}];
 for(const o of r.pass){o.m.visible=false;o.m.scale.setScalar(o.s*HNG.ar*o.D);sp.add(o.m)}r.pn=null;r.pT=6;r.pI=0}
/* chi passa davanti all'oblo': uno alla volta; Zarko per primo e poi una volta su tre */
function stOut(rdt,t){const r=HNG.r;r.num.material.rotation=Math.sin(t*.23)*.05;r.num.scale.setScalar(HNG.ar*130*(.19+.012*Math.sin(t*1.3)));
 if(!r.pn){r.pT-=rdt;if(r.pT>0)return;const o=r.pI%3===0?r.pass[0]:r.pass[1+rint(0,2)];r.pI++;r.pn=o;o.d=Math.random()<.5?1:-1;if(o.dv)o.d=1;o.u=-1.35;o.m.visible=true;o.m.rotation.set(.12,o.z?(o.d>0?.45:-.45):0,0)}
 const o=r.pn;o.u+=rdt*o.v;const x=o.u*o.d,y=o.y+o.bob*Math.sin(t*2.1)+(o.dv||0)*o.u;o.m.position.copy(HNG.at(x,y,o.D));if(o.sp){o.m.rotation.x+=rdt*o.sp*.4;o.m.rotation.z+=rdt*o.sp*.3}else o.m.rotation.z=o.bob?Math.sin(t*1.7)*.06:o.dv;if(!o.sp&&!o.z&&!o.dv)o.m.scale.x=Math.abs(o.m.scale.x)*o.d;if(o.u>1.35){o.m.visible=false;r.pn=null;r.pT=rnd(6,13)}}
/* ---------- inizio: camera sul monitor, poi indietro ---------- */
function stoTick(rdt){STO.t=window.__stT!=null?window.__stT:STO.t+rdt;const t=STO.t,L=STL[0];let i=0;while(i<3&&t>=L[i+1][0])i++;
 if(t<STZ&&i!==STO.i){STO.i=i;i&&SND.ar('stSlide');stLine($t(L[i][1],L[i][2]),.014)}
 STO.ct-=rdt;if(STO.ct<=0){STO.ct=.05;stSlide(i,t-L[i][0]);STO.tx.needsUpdate=true}
 if(t>=STZ&&!STO.zo){STO.zo=1;ui('sto').classList.add('zo');SND.home('whoosh')}if(t>=STEND)stoEnd()}
/* chiamate da hgFrame subito prima e subito dopo il disegno: la camera vera non viene toccata */
function stCamIn(){const c=camera,k=E.ioC(sat((STO.t-STZ)/(STEND-STZ-.2)));STO.p.copy(c.position);STO.q.copy(c.quaternion);const d=SMN.h/2/Math.tan(c.fov*Math.PI/360)*.985;STO.v.set(SMN.x,SMN.y,HGW.z+.168+d);
 const e=sat(k*1.25);c.position.set(lerp(STO.v.x,STO.p.x,E.ioC(sat((k-.12)/.88))),lerp(STO.v.y,STO.p.y,k),lerp(STO.v.z,STO.p.z,e));STO.q1.set(0,0,0,1).slerp(STO.q,E.ioC(k));c.quaternion.copy(STO.q1);c.updateMatrixWorld()}
function stCamOut(){camera.position.copy(STO.p);camera.quaternion.copy(STO.q);camera.updateMatrixWorld()}
/* ---------- finale ---------- */
const FIN={sc:null,cam:null,q:new THREE.Quaternion(),pal:[0x000000,0xffffff,0x00e5ff,0x2f3642,0xffb000,0x7d8794,0x05040e,0x1b2029,0x251650,0x4a2f96,0xff7a2a,0xf0e8ff,0x4c5563,0x8a68ec,0xd8dde3,0xb8a0ff]};
function finBuild(){const sc=FIN.sc=new THREE.Scene();sc.background=new THREE.Color(0x000000);FIN.cam=new THREE.PerspectiveCamera(46,9/16,.05,900);const r=stRng(31);
 for(const [n,c,s,k] of[[420,0x4a2f96,1,0],[200,0xb8a0ff,2,1],[70,0xf0e8ff,2,1]]){const a=new Float32Array(n*3);for(let i=0;i<n;i++){const u=r()*2-1,f=r()*6.283,q=Math.sqrt(1-u*u),R1=260+r()*200;a[i*3]=q*Math.cos(f)*R1;a[i*3+1]=u*R1;a[i*3+2]=q*Math.sin(f)*R1}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));sc.add(new THREE.Points(g,new THREE.PointsMaterial({color:c,size:s,sizeAttenuation:false,fog:false})))}
 {const n=90,a=new Float32Array(n*3);FIN.db=new Float32Array(n*3);for(let i=0;i<n;i++){FIN.db[i*3]=(r()-.5)*26;FIN.db[i*3+1]=r()*30;FIN.db[i*3+2]=(r()-.5)*26}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));FIN.d=new THREE.Points(g,new THREE.PointsMaterial({color:0xb8a0ff,size:2,sizeAttenuation:false,fog:false}));FIN.d.frustumCulled=false;sc.add(FIN.d)}
 const ball=(c0,c1,s)=>{const g=new THREE.IcosahedronGeometry(1,s>9?6:2),p=g.attributes.position,C=new Float32Array(p.count*3),a=new THREE.Color(c0),b=new THREE.Color(c1),q=new THREE.Color();for(let i=0;i<p.count;i+=3){const y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3;q.copy(a).lerp(b,sat(.5+.5*Math.sin(y*9+Math.sin(x*4)*1.4))).multiplyScalar(.25+.75*sat(.55+x*-.5+y*.45));for(let k=0;k<3;k++){C[(i+k)*3]=q.r;C[(i+k)*3+1]=q.g;C[(i+k)*3+2]=q.b}}g.setAttribute('color',new THREE.BufferAttribute(C,3));const m=new THREE.Mesh(g,STO.mm||(STO.mm=new THREE.MeshBasicMaterial({vertexColors:true,fog:false})));m.scale.setScalar(s);sc.add(m);return m};
 FIN.pl=ball(0x8a68ec,0x251650,30);FIN.o=[[0xff7a2a,0x4a2f96,4,-60,46,-150],[0xf0e8ff,0x6ae0c0,3,70,70,-120],[0xff7ae0,0x7a3ac8,3.4,-90,30,90],[0xffe23a,0xff7a2a,2.6,84,24,110]].map(q=>{const m=ball(q[0],q[1],q[2]);m.position.set(q[3],q[4],q[5]);return m});
 sc.add(new THREE.HemisphereLight(0xcfc4ff,0x3a2a70,1));const k=new THREE.DirectionalLight(0xffffff,.9);k.position.set(-4,5,-3);sc.add(k);
 const dt=HNG.dot||hgTex(32,32,x=>{const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32)});
 FIN.ey=[-1,1].map(()=>{const m=new THREE.Mesh(GEO.box,new THREE.MeshBasicMaterial({color:0x00e5ff,fog:false}));sc.add(m);return m});/* i due occhi: si accendono sulla visiera quando la camera arriva */
 FIN.fl=[];for(let i=0;i<8;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dt,color:i<4?0x00e5ff:0xf0e8ff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));sc.add(s);FIN.fl.push(s)}}
function finFrame(rdt){STO.t=window.__stT!=null?window.__stT:STO.t+rdt;const t=STO.t;if(t>8.5){if(!STO.zo){STO.zo=1;ui('sto').classList.add('blk');SND.musFilter(160,.0001);SND.ar('stRadar')}
  const L=STL[1],n=t>=L[1][0]?1:t>=L[0][0]?0:-1;if(n>STO.i){STO.i=n;STO.ty=t+stLine($t(L[n][1],L[n][2]),.05)}const r=STO.i>0&&t>STO.ty+.6;if(r!==STO.rd){STO.rd=r;ui('sto').classList.toggle('rd',r)}if(t>24)stoEnd();return}
 const c=FIN.cam,g=R.g,up=t*t*1.1+t*3;/* il rover sta fermo al centro, e' il mondo a scendere */
 g.position.set(0,0,0);g.rotation.set(.34-.3*sat((t-4)/2.4),Math.sin(t*.7)*.06,Math.sin(t*.9)*.05);FIN.pl.position.set(0,-33-up*1.9,-6);FIN.pl.rotation.y=t*.03;
 {const a=FIN.d.geometry.attributes.position,b=FIN.db;for(let i=0;i<b.length;i+=3){a.array[i]=b[i];a.array[i+1]=((b[i+1]-up*2)%30+30)%30-15;a.array[i+2]=b[i+2]}a.needsUpdate=true}
 for(let i=0;i<8;i++){const s=FIN.fl[i],sd=i&1?1:-1,k=(i>>1)&1,f=.8+.2*Math.sin(t*40+i*2);STO.v.set(sd*.52,-.05-.3*k,.15+.42*k).applyQuaternion(g.quaternion);s.position.copy(STO.v);s.scale.setScalar((i<4?1:.45)*(k?.7:1)*f)}
 const o=E.ioC(sat((t-2.2)/4)),z=E.inC(sat((t-6.1)/2.2)),az=.35+o*(Math.PI-.35),el=lerp(.62,.06,o),d=lerp(lerp(7.6,4.4,o),.42,z);R.visor.getWorldPosition(STO.v);R.head.getWorldQuaternion(FIN.q);
 {const on=sat((t-5.2)/.5),bl=t>6.9&&t<7.05||t>7.2&&t<7.3?.1:1,cl=1-sat((t-8.15)/.12);FIN.ey.forEach((m,i)=>{m.visible=on>0;m.quaternion.copy(FIN.q);HGV.set((i?1:-1)*.12,0,-.035).applyQuaternion(FIN.q);m.position.copy(STO.v).add(HGV);m.scale.set(.1,Math.max(.003,.075*on*bl*cl),.02)})}
 STO.p.set(0,.6,0).lerp(STO.v,Math.max(z,o*.6));
 c.position.set(STO.p.x+Math.sin(az)*Math.cos(el)*d,STO.p.y+Math.sin(el)*d,STO.p.z+Math.cos(az)*Math.cos(el)*d);c.lookAt(STO.p);c.aspect=APP.w/APP.h;c.updateProjectionMatrix();c.updateMatrixWorld();
 if(curPal!==FIN.pal){setPal(FIN.pal);curPal=FIN.pal}HGT.copy(PP.tint);const s0=PP.sat,l0=PP.low;PP.tint.setRGB(1,1,1);PP.sat=1.12;PP.low=0;PP.ca=0;PP.fl=0;PP.fade=Math.max(t<.8?1-t/.8:0,sat((t-8.25)/.2));
 c.layers.enable(31);FIN.sc.updateMatrixWorld();draw(FIN.sc,c);PP.tint.copy(HGT);PP.sat=s0;PP.low=l0}
/* ---------- comandi ---------- */
function stoPlay(k,end){if(STO.on)return;const el=ui('sto');STO.t=0;STO.i=-1;STO.zo=0;STO.rd=null;STO.ct=0;STO.end=end||null;ui('stoS').textContent=$t('SALTA','SKIP');ui('stoL').innerHTML='';el.className=k?'fin':'';el.hidden=false;ui('app').classList.add('stoh');
 if(k){if(!FIN.sc)finBuild();STO.gp=R.g.position.clone();STO.gr=R.g.rotation.clone();R.g.visible=true;FIN.sc.add(R.g);STO.on=2;SND.home('whoosh')}
 else{hgSync();if(!HNG.on){el.hidden=true;ui('app').classList.remove('stoh');STO.end=null;end&&end();return}if(!STO.cv){STO.cv=document.createElement('canvas');STO.cv.width=STO.W;STO.cv.height=STO.H;STO.x=STO.cv.getContext('2d');STO.tx=new THREE.CanvasTexture(STO.cv);STO.tx.magFilter=THREE.NearestFilter;STO.tx.minFilter=THREE.LinearFilter;STO.tx.generateMipmaps=false}
  const m=HNG.r.scr.material;m.map=STO.tx;m.color.setHex(0xffffff);PP.fade=0;HNG.r.pn&&(HNG.r.pn.m.visible=false);HNG.r.pn=null;HNG.r.pT=STZ+1.2;HNG.r.pI=0;STO.on=1}}
function stoEnd(){if(!STO.on)return;const k=STO.on-1;STO.on=0;SV.sto=(SV.sto|0)|(k?8:4);save();ui('sto').hidden=true;const a=ui('app');a.classList.remove('stoh');a.classList.add('stoi');setTimeout(()=>a.classList.remove('stoi'),700);
 if(k){SND.musFilter(20000);R.g.position.copy(STO.gp);R.g.rotation.copy(STO.gr);(HNG.on?HNG.sc:scene).add(R.g);PP.fade=1}else{const m=HNG.r.scr.material;m.map=HNG.r.scrT;m.color.setHex(0xa0ffff);STO.bg={}}
 const f=STO.end;STO.end=null;f&&f()}
function stTap(){if(!STO.on||window.__stT!=null)return;if(STO.on===1){if(STO.t<STZ){const L=STL[0];STO.t=STO.i<3?L[STO.i+1][0]:STZ;SND.ui()}}else if(STO.i>0&&STO.t>STO.ty)stoEnd();else if(STO.i===0&&STO.t>STO.ty)STO.t=Math.max(STO.t,STL[1][1][0])}
ui('sto').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();audio();if(e.target.closest('#stoS')){SND.ui();if(STO.on===1&&STO.t<STEND-1.6&&window.__stT==null)STO.t=STEND-1.6;else stoEnd()}else stTap()});
addEventListener('keydown',e=>{if(STO.on&&(e.key===' '||e.key==='Enter'||e.key==='Escape')){e.stopImmediatePropagation();e.preventDefault();e.key==='Escape'?stoEnd():stTap()}},true);
for(const b of document.querySelectorAll('[data-sto]'))b.addEventListener('click',()=>{audio();SND.ui();stoPlay(+b.dataset.sto)});
/* inizio: la prima volta che si entra nella base */
const stoAuto=k=>{if(!((SV.sto|0)&(k?8:4))&&(!navigator.webdriver||window.__sto))stoPlay(k)};

//@@DATA
/* COLPI A RETINO (8.2.0, scelta utente del 29 dicembre 2026: "energia ma con effetti dither", nemici compresi quando muoiono). Regole in docs/armi.md, motore in docs/grafica.md.
   VX disegna DOPO la tavolozza, sopra l'immagine finita: colori puliti, niente contorno nero dei nemici che taglia i colpi. La profondita' della scena li copre dove serve.
   Alfa premoltiplicata: le stesse due mesh (quadri istanziati e nastri) fanno corpi pieni e luce. La retinatura e' un Bayer 4x4 agganciato allo schermo come quella del gioco.
   Per ora: Blaster, Fulmine, Lanciafiamme, Perforante, Ventaglio, Drone orfano (8.5.0), Gatling e Aculei (8.7.0), Ricerca e Onda sonica (8.8.0): tutte le armi. I colpi degli oggetti usano ancora SG, FXG e ndTick */
const GHM={blaster:1,fulmine:2,fiamma:3,perforante:4,ventaglio:5,drone:6,gatling:7,aculei:8,ricerca:9,sonico:10};/* armi rifatte: il numero e' anche il modo in cui il nemico si disfa */
//@@CODE
const VX=(()=>{
 const N=1100,RB=30,RP=44;
 /* rampe (anima, chiaro, corpo, bordo): 0 ciano, 1 oro, 2 fulmine, 3 viola, 4 fuoco, 5 fumo, 6 fiamma azzurra, 7 magenta (Perforante), 8 ambra (Ventaglio), 9 verde (Drone), 10 verde acido (Aculei), 11 verde acqua (Onda sonica). La Ricerca usa il viola */
 const RAMP=[[0xffffff,0x9df6ff,0x19c6f7,0x0a2a78],[0xffffff,0xfff2a8,0xffc12a,0x7a3300],[0xffffff,0xfff7a0,0xffd016,0x34146e],[0xffffff,0xe9d2ff,0xa873ff,0x260c5e],[0xfffbd8,0xffd934,0xff8c12,0x9c2f06],[0xb9a79c,0x93827c,0x6e5f60,0x3a3038],[0xffffff,0x8fe0ff,0x2f8dff,0x1a2fa8],[0xffffff,0xffc8f0,0xff48d2,0x56105e],[0xffffff,0xffe39a,0xff9c1c,0x6e2400],[0xffffff,0xc4ffd8,0x35ee88,0x064a3a],[0xffffff,0xf1ffa6,0xbdf01c,0x2f4a00],[0xffffff,0xc4fff0,0x14ecc2,0x004a4c]];
 /* rumore ripetibile 128x128: R morbido, G a celle, B fine. Si crea al primo disegno */
 const noise=()=>{const S=128,D=new Uint8Array(S*S*4),mk=(c,s)=>{const g=[];for(let i=0;i<c*c;i++){s=(s*16807)%2147483647;g.push(s/2147483647)}return(x,y)=>{const fx=x*c/S,fy=y*c/S,i=fx|0,j=fy|0,u=fx-i,v=fy-j,a=u*u*(3-2*u),b=v*v*(3-2*v),q=(m,n)=>g[(n%c)*c+m%c];return lerp(lerp(q(i,j),q(i+1,j),a),lerp(q(i,j+1),q(i+1,j+1),a),b)}};
  const a=mk(6,11),b=mk(12,23),c=mk(24,37),d=mk(48,51),pt=[];let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<30;i++)pt.push([r()*S,r()*S]);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){let m=1e9;for(const p of pt){let dx=Math.abs(x-p[0]),dy=Math.abs(y-p[1]);dx=Math.min(dx,S-dx);dy=Math.min(dy,S-dy);m=Math.min(m,dx*dx+dy*dy)}const o=(y*S+x)*4;D[o]=255*clamp((a(x,y)*.5+b(x,y)*.3+c(x,y)*.2-.5)*1.5+.5,0,1);D[o+1]=255*clamp(Math.sqrt(m)/17,0,1);D[o+2]=255*(c(x,y)*.55+d(x,y)*.45);D[o+3]=255}
  const t=new THREE.DataTexture(D,S,S,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t};
 const U={uBd:{value:BND},tD:{value:null},tN:{value:null},res:{value:new THREE.Vector2(1,1)},nf:{value:new THREE.Vector2(.3,280)},tm:{value:0},dc:{value:2},dk:{value:.5}/* peso del retino sulla sfumatura morbida: 0 liscio, 1 solo pixel pieni ("riduci un po' l'effetto dither") */,R:{value:RAMP.flat().map(c=>new THREE.Color(c))}};
 const HEAD=`uniform sampler2D tD,tN;uniform vec2 res,nf;uniform float tm,dc,dk;uniform vec3 R[48];varying float vZ;
 float dep(){float z=texture2D(tD,gl_FragCoord.xy/res).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
 float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}
 float TH(){vec2 a=floor(gl_FragCoord.xy/dc);return b2(.5*a)*.25+b2(a)+.03;}
 vec4 nz(vec2 p){return texture2D(tN,p);}
 vec3 rm(float r,int k){int i=int(r+.5)*4+k;return R[i];}
 /* l 0..4: vuoto, bordo, corpo, chiaro, anima. Tra un gradino e l'altro decide il retino */
 vec4 dz(float lv,float r){float l=clamp(lv,0.,4.),q=min(floor(l+TH()),4.),al=smoothstep(0.,.9,l);vec3 c=mix(rm(r,3),rm(r,2),smoothstep(.7,1.7,l));c=mix(c,rm(r,1),smoothstep(1.8,3.,l));c=mix(c,rm(r,0),smoothstep(2.9,3.8,l));float ad=0.;if(q>.5){ad=1.;c=mix(c,rm(r,4-int(q+.5)),dk);}al=mix(al,ad,dk);return vec4(c*al,al);}
 /* luce: sfumatura con grana a retino */
 vec4 lz(float g,vec3 c){g=clamp(g,0.,.85);float a=mix(g*.72,g>TH()?.62*smoothstep(0.,.3,g):0.,dk*.75);return vec4(c*a,a*.8);}
 vec4 gw(vec4 o,float r,float g){return o+lz(g,rm(r,2))*(1.-o.a);}
 /* f: 0 al bordo, 1 al centro */
 vec4 pla(float f,float r,float a){return dz((f<.26?f/.26*1.4:1.4+(f-.26)*3.9)*a,r);}`;
 const VS=THREE.ShaderChunk.bend_pars+`uniform vec2 res;uniform float dc;attribute vec3 iP,iX,iY;attribute vec4 iD,iE;varying vec2 q;varying vec4 D,Q;varying float vZ;void main(){q=position.xy*2.;D=iD;Q=iE;vec4 v=viewMatrix*bendW(vec4(iP+iX*q.x+iY*q.y,1.));vZ=-v.z;gl_Position=projectionMatrix*v;
 if(iD.x>10.5&&iD.x<11.5){/* pixel: quadretto pieno sulla griglia del retino */vec4 c=gl_Position;vec2 G=res/dc,p=floor((c.xy/c.w*.5+.5)*G);float n=max(1.,floor(length(iX)*projectionMatrix[0][0]*G.x/vZ+.5));gl_Position.xy=((p+(q*.5+.5)*n)/G*2.-1.)*c.w;}}`;
 const FS=HEAD+`varying vec2 q;varying vec4 D,Q;float gU=1.;
 /* fuoco a strati (2 corpo, 3 parte calda), tutte le lingue strato per strato: si fondono in una sagoma sola */
 vec4 lay(float f,float r,float a,float L){if(L<2.5)return dz(smoothstep(0.,.4,f)*2.*a,r)*step(0.,f);float l=smoothstep(.3,1.,f)*2.*a*gU,q=floor(l+TH()),al=mix(smoothstep(0.,.8,l),min(q,1.),dk);vec3 c=mix(rm(r,1),rm(r,0),mix(smoothstep(.8,1.8,l),step(1.5,q),dk));return vec4(c*al,al);}
 /* D: forma, rampa, eta' 0..1, seme. Q: lunghezza/larghezza, alfa, p1, p2 */
 void main(){int k=int(D.x+.5);float u=D.z,s=D.w,a=Q.y,as=Q.x;vec2 p=q;float r=length(p),f=-1.;vec4 o=vec4(0.);if(k==4)gU=smoothstep(.1,.5,u);
  float zz=dep()-vZ;if(k==8){if(zz<-.35)discard;}else{if(k!=14&&zz<(k==2?-1.6:k==13&&Q.z>.01?-.45:-.05))discard;if(k!=2&&k!=1&&k!=6&&k<13)a*=clamp(zz*2.2+.25,0.,1.);}
  if(k==1){/* dardo di plasma: punta in alto, coda che si sfilaccia (colpo carico) */
   float y=p.y,h=y>.05?pow(clamp((1.-y)/.95,0.,1.),.72):pow(clamp((y+1.)/1.05,0.,1.),1.15);float n=nz(vec2(p.x*.16+s,y*as*.05-tm*2.2+s*3.)).r;float tl=clamp((-.05-y)/.95,0.,1.);
   h*=mix(1.,.45+1.1*n,tl);f=1.-abs(p.x)/max(h,.001);f=f*(1.-tl*.35)-tl*(n-.25)*.9;o=gw(pla(f,D.y,a),D.y,exp(-p.x*p.x*3.2)*smoothstep(-1.,.2,y)*smoothstep(1.,.75,y)*.35*a);}
  else if(k==9){/* cometa: testa tonda, coda che si assottiglia e si sfilaccia */float y=p.y,t=clamp((.4-y)/1.4,0.,1.);float n=nz(vec2(p.x*.2+s,y*.35-tm*2.4+s*3.)).r;float h=y>.4?sqrt(max(0.,1.-pow((y-.4)/.6,2.))):pow(1.-t,1.25)*(.75+.5*n*t+.25*(1.-t));f=1.-abs(p.x)/max(h,.001);f=min(f,(1.-y)*3.);f-=t*t*(n*.9);o=gw(pla(f,D.y,a),D.y,exp(-p.x*p.x*3.-(y-.4)*(y-.4)*2.)*.4*a);}
  else if(k==13){/* spillo: gambo sottilissimo, punta avanti, capocchia tonda dietro. p1 = quanto e' acceso (piantato) */float tp=clamp((1.-p.y)/.55,0.,1.);f=1.-abs(p.x)/(.3*tp+.001);f=min(f,(1.+p.y)*as);float hd=1.-length(vec2(p.x,(p.y+1.)*as-1.))/.98;float l=max((f<.3?f/.3*2.:2.+(f-.3)*2.6),(hd<.25?hd/.25*1.5:1.5+(hd-.25)*3.4));o=dz(l*mix(1.,.82+.18*sin(tm*9.+s*20.)*Q.z,step(.01,Q.z))*a,D.y);}
  else if(k==14){/* mirino: quattro angoli */vec2 q2=abs(p);float d=max(q2.x,q2.y);f=1.-abs(d-.8)/.17;f=min(f,(min(q2.x,q2.y)-.34)*9.);o=dz((f<.3?f/.3*1.5:1.5+(f-.3)*3.)*a,D.y);}
  else if(k==12){/* dardo laser: corto, sottile alle due punte, anima bianca */float tl=smoothstep(-1.,.1,p.y);f=1.-abs(p.x)/(mix(.3,1.,tl)*sqrt(clamp((1.-p.y)/.55,0.,1.))+.001);f=min(f,(1.+p.y)*as*.5);float l=(f<.25?f/.25*1.6:1.6+(f-.25)*3.6)*mix(.62,1.,tl);o=dz(l*a,D.y);}
  else if(k==2){/* stella d'urto: punte irregolari, poi si svuota dal centro */
   float an=atan(p.y,p.x),nn=Q.z,sg=an/6.28318*nn+s*7.,id=floor(sg),fr=abs(fract(sg)-.5)*2.;float rd=nz(vec2(mod(id,nn)*.173+s,.31)).b;
   float L=mix(.4,1.,pow(fr,2.4))*mix(.45,1.05,rd)*(.55+.45*u);f=1.-r/L;float hl=smoothstep(.35,1.,u)*1.05;f=min(f,(r/L-hl)*2.4+(hl<.01?9.:0.));f-=nz(p*.3+s).r*u*.6;o=gw(pla(f,D.y,a),D.y,exp(-r*r*4.)*(1.-u)*.5*a);}
  else if(k==3){/* anello d'urto */float th=mix(.3,.04,u),n=nz(vec2(atan(p.y,p.x)*.32+s,s+u*.2)).r;f=1.-abs(r-(1.-th))/th;f-=smoothstep(.05,.8,u)*n*1.9;o=pla(f,D.y,a);}
  else if(k==4){/* fiammata / fumo: palla di rumore che si consuma. p1 = quanto e' gia' fumo */
   vec2 w=p*.22+vec2(s,s*1.7);float n=nz(w+vec2(0.,-tm*.35)).r,c=nz(w*1.7+vec2(tm*.1,-tm*.5)).g;float nn=mix(n,1.-c,.45);f=((1.-r*r)-mix(.12,1.25,u)*nn*1.05)*1.25;
   float hot=clamp(1.-u*1.35-Q.z,0.,1.),hk=smoothstep(.04,.4,hot);vec4 x=lay(f*mix(.4,1.3,hot),D.y,a,Q.w);hk=mix(hk,step(TH(),hk),dk);o=mix(Q.w<2.5?dz(smoothstep(.02,.5,f)*1.75*a*.75,5.)*.85:vec4(0.),x,hk);}
  else if(k==10){/* getto continuo: stretto alla bocca, si apre e si sfalda in punta */
   float y=(p.y+1.)*.5;float n=nz(vec2(p.x*.11+s,y*as*.035-tm*1.9)).r,n2=nz(vec2(p.x*.2-s,y*as*.05-tm*2.6)).g,n3=nz(vec2(p.x*.3+s*2.,y*as*.11-tm*3.1)).b;float h=mix(.17,.86,pow(y,.7))*(.36+.7*n+.55*n3*smoothstep(0.,.3,y));f=1.-abs(p.x+(n-.5)*.7*y+(n3-.5)*.3*y)/h;f-=smoothstep(.3,1.,y)*(n2*.9+.55*smoothstep(.6,1.,y)*1.4);f=min(f,y*30.);
   if(Q.z>.5){/* lingua in piedi: larga a terra, appuntita e mossa in alto */float t=p.x+(nz(vec2(s,y*.35-tm*1.3)).r-.5)*1.5*y;h=.8*pow(max(1.-y,0.),.62)*(.55+.75*n);f=1.-abs(t)/max(h,.02);f-=smoothstep(.35,1.,y)*n2*.8;f=min(f,y*9.+.25);}o=lay(f*1.12,D.y,a,Q.w);}
  else if(k==5){/* alone */float g=exp(-r*r*5.)*(1.-smoothstep(.75,1.,r))*a*(1.-u);o=lz(g,mix(rm(D.y,2),rm(D.y,1),g));}
  else if(k==6){/* scintilla allungata */float h=smoothstep(-1.,.55,p.y)*sqrt(max(0.,1.-smoothstep(.6,1.,p.y)));f=1.-abs(p.x)/max(h,.001);o=pla(f,D.y,a);}
  else if(k==7){/* vampa alla bocca: ventaglio di lingue dalla base */
   vec2 b=vec2(p.x,(p.y+1.)*.5);float an=atan(b.x*Q.w,b.y+.02),rr=length(vec2(b.x*Q.w*.5,b.y));float nn=Q.z,sg=(an/1.2+.5)*nn,id=floor(sg),fr=1.-abs(fract(sg)-.5)*2.;float rd=nz(vec2(id*.27+s,.6)).b;
   float L=mix(.42,1.,pow(fr,.8))*mix(.55,1.,rd)*clamp(1.-pow(abs(an)/.62,2.),0.,1.)*(.7+.3*u);f=1.-rr/max(L,.001);f=min(f,(rr/max(L,.001)-smoothstep(.3,1.,u))*3.+(u<.3?9.:0.));f-=nz(b*.5+vec2(s,-tm)).r*.35;o=gw(pla(f,D.y,a),D.y,exp(-rr*rr*6.)*.6*(1.-u)*a);}
  else if(k==8){/* a terra: luce (p1 0) o bruciatura (p1 1) */if(Q.z<.5)o=lz(min(exp(-r*r*3.6)*(1.-smoothstep(.7,1.,r))*a*(1.-u)*.85,.5),rm(D.y,2));else{f=1.-r-nz(p*.35+s).r*.55-u*.3;if(smoothstep(0.,.4,f)*a*.62>TH())o=vec4(rm(5.,3),1.);}}
  else if(k==11)o=vec4(rm(D.y,int(min(u*3.6,3.))),1.);
  if(o.a<.004&&max(o.r,max(o.g,o.b))<.004)discard;gl_FragColor=o;}`;
 const FR=HEAD+`varying vec4 Q;varying vec2 V;/* nastri. Q: rampa, alfa, -, seme. V: lungo (m), attraverso -1..1 */void main(){if(dep()-vZ<-.7)discard;float x=abs(V.y),n=nz(vec2(V.x*.12+Q.w,V.y*.1-tm*1.5)).b;vec4 o=dz((exp(-x*x*26.)*2.3+exp(-x*x*7.)*(.8+.5*n)*2.1)*Q.y,Q.x);o=gw(o,Q.x,exp(-x*x*3.)*.5*Q.y*(1.-smoothstep(.75,1.,x)));if(o.a<.004)discard;gl_FragColor=o;}`;
 const mt=(vs,fs)=>new THREE.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor});
 const sc=new THREE.Scene(),A={},rP=new Float32Array(RB*RP*6),rQ=new Float32Array(RB*RP*8),rV=new Float32Array(RB*RP*4);sc.matrixWorldAutoUpdate=false;let g=null,m=null,rg_=null,rmsh=null;
 const init=()=>{U.tN.value=noise();g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);
  for(const[k,n]of[['iP',3],['iX',3],['iY',3],['iD',4],['iE',4]]){A[k]=new THREE.InstancedBufferAttribute(new Float32Array(N*n),n);A[k].setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,A[k])}
  m=new THREE.Mesh(g,mt(VS,FS));m.frustumCulled=false;m.renderOrder=2;sc.add(m);
  rg_=new THREE.BufferGeometry();const I=[];for(let b=0;b<RB;b++)for(let i=0;i<RP-1;i++){const o=(b*RP+i)*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}rg_.setIndex(I);for(const[k,a,n]of[['position',rP,3],['aQ',rQ,4],['aV',rV,2]])rg_.setAttribute(k,new THREE.BufferAttribute(a,n).setUsage(THREE.DynamicDrawUsage));
  rmsh=new THREE.Mesh(rg_,mt(THREE.ShaderChunk.bend_pars+`attribute vec4 aQ;attribute vec2 aV;varying vec4 Q;varying vec2 V;varying float vZ;void main(){Q=aQ;V=aV;vec4 v=viewMatrix*bendW(vec4(position,1.));vZ=-v.z;gl_Position=projectionMatrix*v;}`,FR));rmsh.frustumCulled=false;rmsh.renderOrder=1;sc.add(rmsh)};
 const P=[],B=[],J=[];for(let i=0;i<N;i++)P.push({});for(let i=0;i<RB;i++)B.push({on:0,p:Array.from({length:RP},()=>new V3())});for(let i=0;i<30;i++)J.push({s:i*.137%1});let np=0,nj=0,njF=0,t0=0,cnt=0;
 /* k forma, r rampa, w0-w1 larghezza, h0-h1 lunghezza, e andamento (0 lineare, 1 veloce-lento, 2 campana, 3 lento-veloce), md 0 verso la camera, 1 lungo la velocita', 2 a terra, 3 lungo ax ay az; sc quanto scorre con la strada, dt ritardo, u0 eta' di partenza, fl rimbalzo */
 const D0={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,dr:0,life:.2,w0:1,w1:1,h0:0,h1:0,e:0,md:0,rot:0,vr:0,k:5,r:0,sc:1,a:1,af:0,p1:0,p2:1,dt:0,ax:0,ay:1,az:0,u0:0,fl:0},NUL={};
 const cr=camera.matrixWorld.elements;
 const api={U,
  add(o){if(np>=N||!SV.fx&&(o.k===6||o.k===11)&&Math.random()<.5)return NUL;const p=P[np++];Object.assign(p,D0,o);p.t=-p.dt;p.s=Math.random();if(!p.h0){p.h0=p.w0;p.h1=p.w1}if(SV.lowFl&&(p.k===5||p.k===8&&!p.p1))p.a*=.4;return p},
  /* nastro: fn(b) riempie b.p e b.n; re = ogni quanto si rifa' */
  rib(o){let b=null;for(const q of B)if(!q.on){b=q;break}if(!b){b=B[0];for(const q of B)if(q.t/q.life>b.t/b.life)b=q}Object.assign(b,{on:1,t:-(o.dt||0),life:.2,w:.1,r:2,a:1,n:2,sc:1,re:0,rt:0,fn:null,s:Math.random(),wf:null,al:null,tp:null},o);if(b.fn)b.fn(b);return b},
  /* getto di questo fotogramma (Lanciafiamme): top = sopra le lingue */
  jet(r,x,y,z,w,h,top,up){if(njF)nj=njF=0;if(nj>=J.length)return;const j=J[nj++];j.r=r;j.x=x;j.y=y;j.z=z;j.w=w*.5;j.h=h*.5;j.top=top;j.up=up},
  update(dt,S){if(dt>0){/* in pausa il getto resta disegnato */if(njF)nj=0;njF=1}t0+=dt;let n=0;for(let i=0;i<np;i++){const p=P[i];p.t+=dt;if(p.t>=p.life)continue;if(p.t>0){if(p.g)p.vy-=p.g*dt;if(p.dr){const k=Math.exp(-p.dr*dt);p.vx*=k;p.vy*=k;p.vz*=k}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;if(p.fl&&p.y<p.fl){p.y=p.fl;p.vy*=-.35;p.vx*=.6;p.vz*=.6}}p.z+=p.sc*S*dt;if(n!==i){P[i]=P[n];P[n]=p}n++}np=n;
   for(const b of B){if(!b.on)continue;b.t+=dt;if(b.t>=b.life){b.on=0;continue}if(b.sc)for(let i=0;i<b.n;i++)b.p[i].z+=b.sc*S*dt;if(b.re&&b.t>0){b.rt+=dt;if(b.rt>=b.re){b.rt=0;b.fn&&b.fn(b)}}}},
  q(k,r,u,s,x,y,z,Xx,Xy,Xz,Yx,Yy,Yz,as,a,p1,p2){if(cnt>=N)return;const n=cnt++,i=n*3,j=n*4,p=A.iP.array,X=A.iX.array,Y=A.iY.array,d=A.iD.array,e=A.iE.array;p[i]=x;p[i+1]=y;p[i+2]=z;X[i]=Xx;X[i+1]=Xy;X[i+2]=Xz;Y[i]=Yx;Y[i+1]=Yy;Y[i+2]=Yz;d[j]=k;d[j+1]=r;d[j+2]=u;d[j+3]=s;e[j]=as;e[j+1]=a;e[j+2]=p1;e[j+3]=p2},
  /* lungo un asse unitario, girato verso la camera */
  ax(k,r,u,s,x,y,z,ax,ay,az,w,h,a,p1,p2){const c=camera.position,vx=c.x-x,vy=c.y-y,vz=c.z-z;let sx=ay*vz-az*vy,sy=az*vx-ax*vz,sz=ax*vy-ay*vx;const l=Math.hypot(sx,sy,sz)||1;sx/=l;sy/=l;sz/=l;api.q(k,r,u,s,x,y,z,sx*w,sy*w,sz*w,ax*h,ay*h,az*h,h/w,a,p1||0,p2||1)},
  bb(k,r,u,s,x,y,z,w,h,rot,a,p1,p2){const e=cr,c=Math.cos(rot),n=Math.sin(rot);api.q(k,r,u,s,x,y,z,(e[0]*c+e[4]*n)*w,(e[1]*c+e[5]*n)*w,(e[2]*c+e[6]*n)*w,(e[4]*c-e[0]*n)*h,(e[5]*c-e[1]*n)*h,(e[6]*c-e[2]*n)*h,h/w,a,p1||0,p2||1)},
  gr(k,r,u,s,x,y,z,w,rot,a,p1){const c=Math.cos(rot)*w,n=Math.sin(rot)*w;api.q(k,r,u,s,x,y,z,c,0,n,-n,0,c,1,a,p1||0,1)},
  draw(cam){if(!PP.ok)return;let any=0;for(const b of B)if(b.on&&b.t>=0){any=1;break}const vol=vxAny();if(!np&&!nj&&!any&&!vol)return;if(!m)init();cnt=0;
   /* strati: 0 a terra, 2 e 3 fuoco, 4 tutto il resto */
   for(const L of[0,2,3,4]){if(L===4&&vol)vxFly();if(L)for(let i=0;i<nj;i++){const j=J[i];if(j.top?L===4:L<4)for(const M of j.top?[2,3]:[L])api.ax(10,j.r,0,j.s,j.x,j.y,j.z,0,j.up?1:.02,j.up?0:-1,j.w,j.h,1,j.up?1:0,M)}
    for(let i=0;i<np;i++){const p=P[i];if(p.t<0)continue;const fu=p.k===4;if((p.k===8||p.k===3&&p.md===2)!==(L===0)||L&&fu!==(L<4))continue;if(fu)p.p2=L;const u=p.t/p.life,e=p.e===1?1-(1-u)**3:p.e===2?Math.sin(Math.PI*Math.min(1,u)):p.e===3?u*u:u,w=(p.w0+(p.w1-p.w0)*e)*.5,h=(p.h0+(p.h1-p.h0)*e)*.5,a=p.a*(p.af?Math.pow(1-u,p.af):1),uu=p.u0+(1-p.u0)*u;
     if(w<=0)continue;if(p.md===0)api.bb(p.k,p.r,uu,p.s,p.x,p.y,p.z,w,h,p.rot,a,p.p1,p.p2);else if(p.md===2)api.gr(p.k,p.r,uu,p.s,p.x,p.y,p.z,w,p.rot,a,p.p1);
     else{let ax=p.ax,ay=p.ay,az=p.az;if(p.md===1){const l=Math.hypot(p.vx,p.vy,p.vz)||1;ax=p.vx/l;ay=p.vy/l;az=p.vz/l}api.ax(p.k,p.r,uu,p.s,p.x,p.y,p.z,ax,ay,az,w,h,a,p.p1,p.p2)}}}
   g.instanceCount=cnt;m.visible=cnt>0;if(cnt)for(const k in A){A[k].clearUpdateRanges();A[k].addUpdateRange(0,cnt*A[k].itemSize);A[k].needsUpdate=true}
   rmsh.visible=!!any;if(any){let bn=0;const c=camera.position;for(const b of B){if(!b.on||b.t<0)continue;const o=bn++*RP*2,u=b.t/b.life,W=b.w*(b.wf?b.wf(u):1-u*u),al=b.a*(b.al?b.al(u):1);let L=0;
     for(let i=0;i<RP;i++){const ii=Math.min(i,b.n-1),p=b.p[ii],pa=b.p[Math.max(0,ii-1)],pb=b.p[Math.min(b.n-1,ii+1)];const tx=pb.x-pa.x,ty=pb.y-pa.y,tz=pb.z-pa.z,vx=c.x-p.x,vy=c.y-p.y,vz=c.z-p.z;let sx=ty*vz-tz*vy,sy=tz*vx-tx*vz,sz=tx*vy-ty*vx;const l=Math.hypot(sx,sy,sz)||1;if(i&&i<b.n)L+=Math.hypot(p.x-pa.x,p.y-pa.y,p.z-pa.z);
      const ww=W*(b.tp?b.tp(ii/(b.n-1)):1)/l;sx*=ww;sy*=ww;sz*=ww;for(let j=0;j<2;j++){const q=o+i*2+j,d=j?-1:1;rP[q*3]=p.x+sx*d;rP[q*3+1]=p.y+sy*d;rP[q*3+2]=p.z+sz*d;rQ[q*4]=b.r;rQ[q*4+1]=al;rQ[q*4+3]=b.s;rV[q*2]=L;rV[q*2+1]=d}}}
    /* i nastri vivi stanno in testa ai buffer: si manda e si disegna solo quello che serve */rg_.setDrawRange(0,bn*(RP-1)*6);for(const k of['position','aQ','aV']){const a=rg_.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,bn*RP*2*a.itemSize);a.needsUpdate=true}}
   if(!cnt&&!any)return;U.tD.value=PP.rt.depthTexture;renderer.getDrawingBufferSize(U.res.value);U.dc.value=Math.max(1,Math.round(U.res.value.x/295));U.nf.value.set(cam.near,cam.far);U.tm.value=t0%64;
   const ac=renderer.autoClear;renderer.autoClear=false;renderer.setRenderTarget(null);renderer.render(sc,cam);renderer.autoClear=ac},
  /* shader compilati al caricamento, non al primo sparo */warm(){if(!PP.ok)return;if(!m)init();renderer.compile(sc,camera)},
  clear(){np=nj=0;for(const b of B)b.on=0},get n(){return np}};
 return api})();
const vxM=()=>FLP.set(0,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);
const vxLit=(x,z,w,r,a,l)=>VX.add({k:8,r,x,y:.05,z,md:2,w0:w,w1:w,life:l||.12,a:a||.5});
const vxPix=(r,x,y,z,n,v,o)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),q=v*rnd(.4,1);VX.add(Object.assign({k:11,r,x,y,z,vx:Math.cos(a)*q,vy:rnd(.2,.8)*q,vz:Math.sin(a)*q*.7,g:16,dr:1.2,w0:rnd(.05,.12),w1:.03,u0:rnd(0,.3),life:rnd(.25,.55),fl:.06},o))}};
/* ================= BLASTER: dardi laser corti e sottili. Oro = critico o Martello ================= */
const vxGold=s=>s.cr||s.col===0xffc23d?1:0;
function vxMuz(x,col,k0){FLP.set(x,0,R.muzZ).applyMatrix4(R.bar.matrixWorld);const {x:X,y:Y,z:Z}=FLP,r=col===0xffc23d?1:0,k=(.8+.32*k0)*.62;R.rc.v+=3.5*k0;fovKick=Math.max(fovKick,.35*k0);
 VX.add({k:5,r,x:X,y:Y,z:Z-.1,w0:1.7*k,w1:2.2*k,life:.09,a:.9,sc:0});VX.add({k:2,r,x:X,y:Y,z:Z-.12,w0:.7*k,w1:1.25*k,life:.07,p1:6,rot:rnd(0,6),sc:0});VX.add({k:7,r,x:X,y:Y,z:Z-.45*k,md:3,az:-1,ay:.1,w0:.8*k,w1:k,h0:1.4*k,h1:1.9*k,life:.08,p1:3,sc:0});
 for(let i=0;i<2+(k0>1.6?6:0);i++)VX.add({k:11,r,x:X,y:Y,z:Z,vx:rnd(-2,2)*k0,vy:rnd(0,2)*k0,vz:-rnd(5,10),dr:5,w0:.07,w1:.03,life:rnd(.1,.18)*Math.min(2,k0),sc:0});vxLit(X,Z-.6,2.2*k,r,.5,.1);
 if(wfkG('blaster'))vxPix(6,X,Y,Z-.2,1,2,{vz:-5,sc:0});if(wfkR('blaster'))vxPix(4,X,Y,Z-.2,1,2,{vz:-5,u0:.5,sc:0})}
function vxHitB(x,y,z,r,k){k*=.72;VX.add({k:5,r,x,y,z:z+.2,w0:2.4*k,w1:3*k,life:.2,a:.9});VX.add({k:2,r,x,y,z:z+.15,w0:1.5*k,w1:2.6*k,e:1,life:.17,p1:7,rot:rnd(0,6)});if(r)VX.add({k:3,r,x,y:.07,z:z+.3,md:2,w0:.6*k,w1:3*k,e:1,life:.26,a:.8});
 for(let i=0;i<5;i++){const a=rnd(-.3,3.4),v=rnd(3,8)*k;VX.add({k:11,r,x,y,z:z+.25,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8+1,vz:rnd(0,4),g:16,dr:1.4,w0:rnd(.05,.12)*k,w1:.03,life:rnd(.22,.4)})}
 for(let i=0;i<3;i++){const a=rnd(-.4,3.5),v=rnd(5,12)*k;VX.add({k:6,r,x,y,z:z+.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8+1,vz:rnd(0,6),g:15,dr:1.6,md:1,w0:.12*k,w1:.02,h0:rnd(.5,.9)*k,h1:.12,life:rnd(.2,.42)})}
 VX.add({k:4,r,x:x+rnd(-.25,.25),y:y+rnd(-.2,.2),z:z+.2,vx:rnd(-.8,.8),vy:rnd(.4,1.5),w0:.4*k,w1:1.1*k,e:1,rot:rnd(0,6),life:rnd(.26,.4),p1:-.35});vxLit(x,z+.4,3.4*k,r,.5,.2)}
/* colpo carico: la carica si vede alla bocca (l'energia converge, il nucleo cresce), poi il plasma attraversa tutta la corsia */
function vxCharge(c,dt){vxM();const {x,y,z}=FLP;if(Math.random()<dt*30){const a=rnd(0,6.28),r=rnd(.5,.8);VX.add({k:11,r:0,x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,z:z-.1,vx:-Math.cos(a)*r*4.6,vy:-Math.sin(a)*r*4.6,w0:.07,w1:.03,life:.2,sc:0})}FL.gl=c*(c>=1?1.15+.12*Math.sin(T*26):1)}
function vxCharged(x,y,z){FL.gl=0;vxM();const X=FLP.x,Y=FLP.y,Z=FLP.z;VX.add({k:2,r:0,x:X,y:Y,z:Z-.1,w0:1.6,w1:3,e:1,life:.14,p1:9,rot:rnd(0,6),sc:0});VX.add({k:3,r:0,x:R.x,y:.06,z:-1,md:2,w0:.8,w1:4.2,e:1,life:.28});
 VX.add({k:6,r:0,x,y,z:(z-36)/2,md:3,az:-1,w0:.5,w1:0,h0:36,h1:36,life:.22,a:.6});for(let i=0;i<9;i++)vxLit(x,-2-i*3.6,3,0,.6,.22+i*.02);vxPix(0,X,Y,Z,10,7,{vz:-9,sc:0})}
/* Martello: scoppio d'oro largo quanto l'area del danno */
function vxHammer(x,y,z,rr){VX.add({k:5,r:1,x,y:y+.2,z:z+.3,w0:rr*2.2,w1:rr*2.6,life:.24,a:.95});VX.add({k:3,r:1,x,y:.07,z,md:2,w0:.6,w1:rr*2,e:1,life:.32});VX.add({k:2,r:1,x,y:y+.2,z:z+.4,w0:rr*.9,w1:rr*1.9,e:1,life:.2,p1:12,rot:rnd(0,6)});
 for(let i=0;i<7;i++){const a=i*.9+rnd(-.2,.2),v=rnd(1.5,3.4);VX.add({k:4,r:4,x:x+Math.cos(a)*.3,y:y+rnd(-.1,.2),z:z+Math.sin(a)*.3,vx:Math.cos(a)*v,vy:rnd(.8,2.8),vz:Math.sin(a)*v,dr:2.6,w0:.5,w1:rnd(1.1,1.7),e:1,rot:rnd(0,6),vr:rnd(-2,2),life:rnd(.34,.55),p1:-.05})}
 vxPix(1,x,y+.2,z,16,9);vxLit(x,z,rr*2.4,1,.9,.4);VX.add({k:8,r:5,x,y:.04,z,md:2,w0:rr*1.3,w1:rr*1.4,life:1.6,a:.8,p1:1,af:.6});lightX(x,y+.6,z,0xffc23d,3.4)}
/* Sciame: tre dardi escono dal nemico distrutto */
function vxSwarm(x,y,z){VX.add({k:2,r:0,x,y,z:z+.3,w0:.8,w1:1.9,e:1,life:.16,p1:3,rot:rnd(0,6)});vxPix(0,x,y,z,6,5)}
/* ================= FULMINE: spezzata a scale diverse, anima bianca, bordo viola scuro ================= */
function vxZig(b,ax,ay,az,bx,by,bz,n,amp){b.n=n;const dx=bx-ax,dy=by-ay,dz=bz-az,l=Math.hypot(dx,dz)||1;let o1=0,o2=0;for(let i=0;i<n;i++){const k=i/(n-1),e=Math.min(1,k*9,(1-k)*9);o1=o1*.72+rnd(-.5,.5);o2=o2*.72+rnd(-.5,.5);const a=(o1+rnd(-.42,.42))*amp*e,c=(o2+rnd(-.42,.42))*amp*.6*e;b.p[i].set(ax+dx*k-dz/l*a,ay+dy*k+c,az+dz*k+dx/l*a)}}
const vxNear=k=>.5+.9*k/* in lontananza resta larga: si legge fino in fondo */,vxTap=q=>1-.5*q,vxFk=u=>u<.15?1.5:u<.28?.95:u<.42?1.25:u<.55?.8:u<.68?1:(1-u)*2.4,vxTail=u=>1-u;
/* main = scarica di corsia: resta agganciata al rover e lascia una scia viola */
function vxBolt(ax,ay,az,bx,by,bz,k,main,dt,r){const L=Math.hypot(bx-ax,by-ay,bz-az),n=Math.max(6,Math.min(44,Math.round(L*1.5))),am=main?.34*k:Math.min(.45,L*.13);const b=VX.rib({fn:q=>vxZig(q,ax,ay,az,bx,by,bz,n,am),re:.07,w:(main?.5:.36)*k,r:r||2,life:main?.3:.26,wf:vxFk,dt:dt||0,tp:main?vxNear:vxTap,sc:main?0:1});
 if(main||k>.8){const v=VX.rib({w:(main?.33:.22)*k,r:3,a:.8,life:.22,dt:(dt||0)+.24,n,sc:main?0:1,wf:vxTail,al:vxTail,tp:main?vxNear:null});for(let i=0;i<n;i++)v.p[i].copy(b.p[i])}return b}
function vxStrike(e){const x=e.x,y=e.y+.45,z=e.z,k=clamp((e.d.r||.5)*1.5,.8,1.6);VX.add({k:5,r:2,x,y,z:z+.4,w0:3*k,w1:3.4*k,life:.2,a:.85});VX.add({k:2,r:2,x,y,z:z+.35,w0:1.4*k,w1:2.5*k,e:1,life:.17,p1:8,rot:rnd(0,6)});
 for(let j=0;j<4;j++){const a=rnd(-.4,3.5),v=rnd(4,10);VX.add({k:6,r:j%3?2:3,x,y,z:z+.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(-1,4),g:16,dr:1,md:1,w0:.09,w1:.02,h0:rnd(.4,.8),h1:.1,life:rnd(.22,.45)})}vxPix(2,x,y,z+.3,4,7);vxLit(x,z+.5,3.6*k,2,.55,.22);
 /* archi che corrono sul corpo mentre e' bloccato */const r=e.d.r||.5;for(let j=0;j<2;j++)VX.rib({fn:b=>{const a=rnd(0,6.3),c=a+rnd(1.2,2.6);vxZig(b,e.x+Math.cos(a)*r*1.1,e.y+rnd(0,.4),e.z+.35+Math.sin(a)*r*.5,e.x+Math.cos(c)*r*1.1,e.y+rnd(.4,1.1),e.z+.35+Math.sin(c)*r*.5,9,.2)},re:.04,w:.12,r:j?3:2,life:.32,sc:0,dt:.02+j*.03,wf:u=>u<.7?1:(1-u)*3})}
/* corsia accesa: scarica, rami, luce a terra */
function vxLane(xa,y0,z0,X,ZE,w,side){vxBolt(xa,y0,z0,X,.8,ZE,w,1);for(let i=0;i<(side?1:6);i++){const z=rnd(ZE+5,z0-2.5),y=lerp(y0,.8,(z0-z)/(z0-ZE)),s=Math.random()<.5?-1:1,x=X+rnd(-.1,.1),bx=X+s*rnd(.7,2),by=rnd(.05,1.5),bz=z-rnd(.8,3);VX.rib({fn:q=>vxZig(q,x,y,z,bx,by,bz,11,.2),re:.06,w:.16,r:i%3?2:3,life:rnd(.12,.22),dt:.015,wf:vxTail,tp:vxTail,sc:0})}
 for(let z=z0-2;z>ZE+2;z-=2.6)VX.add({k:8,r:2,x:X,y:.05,z,md:2,w0:3,w1:3,life:.3,a:.5,sc:0});for(let z=z0-2;z>ZE+2;z-=rnd(2.4,4))VX.add({k:11,r:2,x:X+rnd(-.25,.25),y:.1,z,vx:rnd(-1.4,1.4),vy:rnd(1.5,4),g:10,w0:.08,w1:.03,life:rnd(.2,.4)})}
function vxMuzF(x,y,z,k){VX.add({k:5,r:2,x,y,z,w0:3.4*k,w1:3*k,life:.22,a:.9,sc:0});for(let i=0;i<3;i++)VX.rib({fn:b=>{const a=rnd(-.5,3.6),l=rnd(.8,1.5)*k;vxZig(b,x,y,z,x+Math.cos(a)*l,y+Math.sin(a)*l*.8,z-rnd(.2,1),10,.16)},re:.05,w:.15,r:3,life:.2,sc:0,tp:vxTail,wf:vxTail});VX.add({k:2,r:2,x,y,z,w0:.7*k,w1:1.5*k,life:.12,p1:9,rot:rnd(0,6),sc:0});vxLit(x,z-.5,5*k,2,.7,.24);
 if(wfkG('fulmine'))vxPix(6,x,y,z-.2,3,3,{vz:-5,sc:0});if(wfkR('fulmine'))vxPix(4,x,y,z-.2,3,3,{vz:-5,u0:.5,sc:0})}
/* Paletto: colonna viva che resta piantata; l'anello a terra e' la zona che fulmina */
function vxRod(r,hit){const y=1.65;VX.rib({fn:b=>vxZig(b,r.x,.03,r.z,r.x,y,r.z,9,.13),w:.24,life:.12,wf:vxTail,re:.05});if(Math.random()<.5)VX.add({k:11,r:3,x:r.x+rnd(-.12,.12),y:rnd(.2,1.4),z:r.z,vy:rnd(1,3),w0:.07,w1:.03,life:.25});vxLit(r.x,r.z,2.6,2,.5,.12);VX.add({k:5,r:2,x:r.x,y,z:r.z,w0:1.1,w1:1.1,life:.09,a:.8});
 if(hit){VX.add({k:3,r:3,x:r.x,y:.06,z:r.z,md:2,w0:1.2,w1:7.2,e:1,life:.34,a:.75});VX.add({k:2,r:2,x:r.x,y,z:r.z+.1,w0:.7,w1:1.5,life:.14,p1:7,rot:rnd(0,6)})}}
/* Sovraccarico: chi muore scarica tutto intorno */
function vxOver(x,y,z){VX.add({k:5,r:3,x,y,z:z+.3,w0:5,w1:6,life:.26,a:.9});VX.add({k:3,r:2,x,y:.07,z,md:2,w0:1,w1:6.8,e:1,life:.34});VX.add({k:2,r:3,x,y,z:z+.4,w0:1.8,w1:4,e:1,life:.2,p1:13,rot:rnd(0,6)});
 for(let i=0;i<5;i++){const a=i*1.257+rnd(-.3,.3),l=rnd(1.6,3);VX.rib({fn:b=>vxZig(b,x,y,z,x+Math.cos(a)*l,rnd(.1,.9),z+Math.sin(a)*l,10,.3),re:.05,w:.2,r:i%2?3:2,life:.22,wf:vxTail,tp:vxTap})}vxPix(3,x,y,z,10,8)}
/* ================= LANCIAFIAMME: getto continuo con nucleo blu vivo ================= */
let vxJA=0;const vxRg=()=>FI.rg||12;
function vxJet(dt){if(!(FI.on>0)||SV.sel!=='fiamma')return;vxM();const X=lerp(FLP.x,R.x,.5),Y=FLP.y,Z=FLP.z,rg=vxRg(),bl=FI.bl>=1,r=bl?6:4,sw=.05*Math.sin(T*7)+.03*Math.sin(T*17.3);vxJA=Math.min(8,vxJA+dt*(SV.fx?60:38));
 while(vxJA>=1){vxJA--;const a=rnd(-1,1)*(bl?.02:.05)+sw*(bl?.3:1),lf=rnd(.38,.52),v=rg/lf*(bl?1.05:1.45)*rnd(.82,1.08),dl=Math.random()*dt;VX.add({k:4,r,x:X+Math.sin(a)*rg*.2,y:Y,z:Z-rg*(bl?.08:.18)-v*dl,vx:Math.sin(a)*v,vy:rnd(-.3,1),vz:-v*Math.cos(a)*.85,dr:1.8,md:1,w0:.45,w1:(bl?1.5:2.2)*rnd(.75,1.2),h0:1.1,h1:(bl?3.6:3.4)*rnd(.8,1.15),life:lf*1.05,p1:-.14,a:.85,sc:0})}
 for(let i=0;i<2;i++){const h=rg*(bl?.8:.62)*(i?.7:1);VX.jet(r,X,Y-.04,Z-h*.5,(bl?1.55:1.9)*(i?.6:1)*(bl?1+.1*Math.sin(T*37+i):1),h)}
 /* il blu alla bocca pulsa, si allunga e scorre (richiesta utente: "dev'essere animato") */const fk=1+.16*Math.sin(T*47)+.11*Math.sin(T*83+1)+.07*Math.sin(T*131),h=(bl?5.5:2.3)*fk;if(bl)VX.jet(0,X,Y+.02,Z-h*.5+.05,.62*(1.12-.12*fk),h,1);else VX.jet(6,X+.035*Math.sin(T*39),Y+.02,Z-h*.5+.05,.72*(1.12-.12*fk),h,1);
 VX.add({k:5,r,x:X,y:Y,z:Z-.3,w0:1.7,w1:1.7,life:.03,a:.7,sc:0});for(let i=0;i<3;i++)VX.add({k:8,r,x:X*.3+R.x*.7,y:.05,z:Z-1.5-i*rg*.28,md:2,w0:3.6+i*.8,w1:3.6+i*.8,life:.03,a:.2+.05*Math.sin(T*31+i*2),sc:0});
 if(Math.random()<dt*42)VX.add({k:11,r,x:X+rnd(-.5,.5),y:rnd(.6,1.4),z:-rnd(3,rg),vx:rnd(-1.6,1.6),vy:rnd(1.5,4.5),vz:-rnd(1,5),g:-1.5,dr:1,w0:.07,w1:.03,u0:.15,life:rnd(.35,.7)})}
function vxPuff(x,y,z,vx,vy,vz,life,s,q){VX.add({k:4,r:q>=4?6:4,x,y,z:z+.1,vx,vy,vz,dr:1,w0:s*.55,w1:s*1.5,e:1,rot:rnd(-.6,.6),vr:rnd(-1,1),life:life*1.15,p1:-.12});if(Math.random()<.3)VX.add({k:11,r:q>=4?6:4,x,y,z:z+.1,vx:vx+rnd(-1,1),vy:vy+rnd(1,3),vz,g:-1,dr:1,w0:.06,w1:.03,u0:.2,life:life*1.5})}
/* Miccia: chi muore bruciando scoppia; l'anello e' l'area incendiata */
function vxFuse(x,z,rr){VX.add({k:5,r:4,x,y:.7,z:z+.3,w0:rr*1.7,w1:rr*2,life:.26,a:.95});VX.add({k:3,r:4,x,y:.07,z,md:2,w0:1,w1:rr*2,e:1,life:.34});for(let i=0;i<10;i++){const a=i*.628+rnd(-.2,.2),v=rnd(4,7.5);VX.add({k:4,r:4,x:x+Math.cos(a)*.3,y:.55,z:z+Math.sin(a)*.3,vx:Math.cos(a)*v,vy:rnd(1,3.4),vz:Math.sin(a)*v,dr:2.6,w0:.6,w1:rnd(1.3,2),e:1,rot:rnd(0,6),vr:rnd(-2,2),life:rnd(.36,.6),p1:-.1})}vxPix(4,x,.7,z,14,9);vxLit(x,z,rr*2.2,4,.9,.4)}
/* Terra bruciata: fiamme basse vere sulla strada, bruciatura sotto. u = 0..1 vita della pozza */
function vxBurnt(q,dt,u){if(!q.vx0){q.vx0=1;VX.add({k:8,r:5,x:q.x,y:.04,z:q.z,md:2,w0:q.r*2.3,w1:q.r*2.4,life:q.life+.5,a:1,p1:1,af:.4})}const k=Math.min(1,u*9)*(1-u*u);if(q.z<1)for(let i=-1;i<2;i++){const h=(i?.95:1.45)*k*(.82+.22*Math.sin(q.t*(17+i*3)+q.x*5+i*2));VX.jet(4,q.x+i*.5,h*.5,q.z+(i?.25:-.1),(i?1:1.35)*(.4+.6*k),h,0,1)}if(Math.random()<dt*7)VX.add({k:11,r:4,x:q.x+rnd(-.6,.6),y:.3,z:q.z,vx:rnd(-.6,.6),vy:rnd(1.5,3),g:-1,w0:.07,w1:.03,u0:.25,life:.5});if(Math.random()<dt*20)vxLit(q.x,q.z,q.r*3,4,.4*k,.07)}
/* Muro di fuoco: cortina di lingue che avanza e lascia brace */
function vxWall(s,dt,g){for(let i=-2;i<=2;i++){const h=[1.5,2.2,1.8,2.5,1.4][i+2]*g*(.8+.13*Math.sin(s.kt*19+i*2.1)+.09*Math.sin(s.kt*31+i*4));VX.jet(4,s.x+i*.36+.08*Math.sin(s.kt*13+i),h*.47,s.z+(i&1)*.18,2.1,h,0,1)}s.vn=(s.vn||0)+dt*26;while(s.vn>=1){s.vn--;VX.add({k:4,r:4,x:s.x+rnd(-1,1),y:rnd(.2,.9),z:s.z+rnd(-.2,.5),vx:rnd(-.5,.5),vy:rnd(1.6,3.6),vz:-6,dr:1.4,w0:.4,w1:rnd(.6,1),e:1,rot:rnd(0,6),life:rnd(.22,.36),p1:-.35})}vxLit(s.x,s.z,4,4,.5,.07);if(Math.random()<dt*9)VX.add({k:8,r:5,x:s.x+rnd(-.3,.3),y:.04,z:s.z,md:2,w0:1.7,w1:1.8,life:1.2,a:.8,p1:1,af:.6})}
const vxHitF=(x,y,z)=>{if(Math.random()<.4)vxPuff(x+rnd(-.3,.3),y,z+.2,rnd(-.8,.8),rnd(1.5,3.5),0,.34,rnd(.45,.75),1);VX.add({k:11,r:4,x,y,z:z+.2,vx:rnd(-4,4),vy:rnd(2,6),vz:rnd(0,3),g:9,w0:.08,w1:.03,u0:.15,life:.3})};
/* ================= PERFORANTE: ago magenta lunghissimo e veloce (130 m/s), anelli d'urto lungo la corsia ================= */
const vxPk=s=>1+.17*Math.min(6,s.n||0);
function vxFlyP(s,p,ax,az,sd){const x0=s.x0,z0=s.z0,l=Math.min(10,Math.hypot(p.x-x0,p.z-z0)+.4),h=l*.5,d=Math.max(0,-p.z),far=1+d*.03,w=.1*vxPk(s)*far*(s.ns?.7:1),cx=p.x-ax*h,cz=p.z-az*h;
 VX.ax(6,7,0,sd,cx,p.y,cz,ax,0,az,w*3,h,.5);VX.ax(12,7,0,sd,cx,p.y,cz,ax,0,az,w*1.5,h,1);const g=.55*far*vxPk(s)*(s.ns?.7:1);VX.bb(5,7,0,sd,p.x,p.y,p.z,g*1.5,g*1.5,0,.8);VX.bb(2,7,.1,sd,p.x,p.y,p.z,g*.62,g*.62,.78,1,4);VX.gr(8,7,0,sd,p.x,.05,p.z+1,2.2,0,.55)}
/* dove e' passato resta un filo di luce che si consuma, con un anello ogni tre metri */
function vxTickP(s,dt){const p=s.m.position;if(s.px==null){s.px=s.x0;s.pz=s.z0;s.py=s.y0;s.rq=1.2}const dx=p.x-s.px,dy=p.y-s.py,dz=p.z-s.pz,l=Math.hypot(dx,dy,dz);if(l<.05)return;const ux=dx/l,uy=dy/l,uz=dz/l,k=vxPk(s)*(s.ns?.7:1);
 VX.add({k:12,r:7,x:s.px+dx*.5,y:s.py+dy*.5,z:s.pz+dz*.5,md:3,ax:ux,ay:uy,az:uz,w0:.22*k,w1:.03,h0:l*1.5,h1:l*1.5,life:.24,a:.9,af:.7,sc:0});
 for(s.rq-=l;s.rq<=0;s.rq+=s.ns?7:4.4){const q=l+s.rq;VX.add({k:3,r:7,x:s.px+ux*q,y:s.py+uy*q,z:s.pz+uz*q,w0:.2*k,w1:1.05*k,e:1,life:.26,a:.75,sc:0});if(!s.ns)VX.add({k:11,r:7,x:s.px+ux*q+rnd(-.1,.1),y:s.py+rnd(-.1,.1),z:s.pz+uz*q,vx:rnd(-1.4,1.4),vy:rnd(0,2),dr:2,w0:.08,w1:.03,u0:.2,life:rnd(.25,.45)})}s.px=p.x;s.py=p.y;s.pz=p.z}
function vxMuzP(X,Y,Z,k){VX.add({k:5,r:7,x:X,y:Y,z:Z-.1,w0:2.4*k,w1:2.8*k,life:.13,a:.95,sc:0});VX.add({k:2,r:7,x:X,y:Y,z:Z-.12,w0:.8*k,w1:2.3*k,e:1,life:.12,p1:4,rot:.78,sc:0});VX.add({k:3,r:7,x:X,y:Y,z:Z-.5,w0:.3*k,w1:1.5*k,e:1,life:.2,sc:0});VX.add({k:7,r:7,x:X,y:Y,z:Z-1.1*k,md:3,az:-1,ay:.06,w0:.55*k,w1:.7*k,h0:2.4*k,h1:3*k,life:.1,p1:3,sc:0});vxPix(7,X,Y,Z,4,4,{vz:-8,sc:0});for(let i=0;i<7;i++)vxLit(R.x,-2-i*4.4,2.8,7,.5,.14+i*.02)}
/* foro: stella a quattro punte davanti, getto dall'altra parte. Cresce a ogni nemico attraversato */
function vxPierce(x,y,z,r,n,d){const k=.8+.14*Math.min(6,n);VX.add({k:5,r:7,x,y,z:z+r+.1,w0:2.4*k,w1:2.8*k,life:.18,a:.9});VX.add({k:2,r:7,x,y,z:z+r+.15,w0:.9*k,w1:2.3*k,e:1,life:.16,p1:4,rot:.78});VX.add({k:3,r:7,x,y,z:z-r,w0:.4*k,w1:2.2*k,e:1,life:.24});vxLit(x,z,3.2*k,7,.55,.2);
 for(let i=0;i<4+Math.min(4,n);i++)VX.add({k:6,r:7,x:x+rnd(-.12,.12),y:y+rnd(-.1,.1),z:z-d*r,vx:rnd(-3,3),vy:rnd(-.5,3),vz:-d*rnd(14,30),dr:2.4,md:1,w0:.12*k,w1:.02,h0:rnd(.8,1.5)*k,h1:.15,life:rnd(.16,.32)});vxPix(7,x,y,z+r,5,5)}
/* Colpo di grazia: croce bianca che lo cancella */
function vxGrace(x,y,z){VX.add({k:5,r:7,x,y,z:z+.4,w0:4.5,w1:5.5,life:.24,a:.95});VX.add({k:2,r:7,x,y,z:z+.5,w0:1.4,w1:4.6,e:1,life:.22,p1:4,rot:0});VX.add({k:3,r:7,x,y:.07,z,md:2,w0:.8,w1:4,e:1,life:.3})}
/* Sponda: in fondo alla corsia il colpo sbatte su un muro di luce e torna */
function vxBounce(x,y,z){VX.add({k:5,r:7,x,y,z,w0:4,w1:5,life:.24,a:.9,sc:0});VX.add({k:3,r:7,x,y,z,w0:.6,w1:4.4,e:1,life:.32,sc:0});VX.add({k:2,r:7,x,y,z,w0:1,w1:3.2,e:1,life:.18,p1:8,rot:rnd(0,6),sc:0})}
/* ricarica pronta (Ricarica lampo, A bruciapelo): anello ai piedi e lampo alla bocca */
function vxReady(r){vxM();VX.add({k:3,r,x:R.x,y:.06,z:0,md:2,w0:.6,w1:3.4,e:1,life:.26,sc:0});VX.add({k:5,r,x:FLP.x,y:FLP.y,z:FLP.z,w0:1.6,w1:1.8,life:.14,a:.9,sc:0});vxPix(r,FLP.x,FLP.y,FLP.z,5,4,{sc:0})}
/* ================= VENTAGLIO: gocce di plasma ambra e un fronte d'urto ad arco. L'arco arriva fin dove il danno e' pieno, le gocce si spengono con la distanza ================= */
const vxVk=s=>(.5+.24*gnFall(-s.z,s.fo===2))*s.m.scale.x;
function vxFlyV(s,p,ax,az,sd,age){const k=vxVk(s),d=Math.max(0,-p.z),far=1+d*.03,h=1.05*k*Math.min(1,.4+age*9);VX.bb(5,8,0,sd,p.x,p.y,p.z,.8*k*far,.8*k*far,0,.55);VX.ax(9,8,0,sd,p.x-ax*(h-.3),p.y,p.z-az*(h-.3),ax,0,az,.17*k*far,h,1);VX.gr(8,8,0,sd,p.x,.05,p.z+.2,.9*k,0,.28)}
function vxTickV(s,dt){s.tq=(s.tq||.02)-dt;if(s.tq>0)return;s.tq=.07;const p=s.m.position,k=vxVk(s);VX.add({k:11,r:8,x:p.x+rnd(-.08,.08),y:p.y+rnd(-.05,.05),z:p.z+.5,vz:-9,dr:4,g:3,w0:.09*k,w1:.03,u0:.2,life:.2})}
function vxMuzV(X,Y,Z,k){VX.add({k:5,r:8,x:X,y:Y,z:Z-.2,w0:3*k,w1:3.6*k,life:.14,a:.95,sc:0});VX.add({k:7,r:8,x:X,y:Y,z:Z-1*k,md:3,az:-1,ay:.1,w0:2*k,w1:2.6*k,h0:1.7*k,h1:2.3*k,life:.13,p1:7,p2:1.5,sc:0});VX.add({k:2,r:8,x:X,y:Y,z:Z-.12,w0:.9*k,w1:1.8*k,e:1,life:.1,p1:9,rot:rnd(0,6),sc:0});
 for(let i=0;i<9;i++){const a=rnd(-.55,.55),v=rnd(12,26);VX.add({k:11,r:8,x:X,y:Y,z:Z-.3,vx:Math.sin(a)*v,vy:rnd(-.4,2.4),vz:-Math.cos(a)*v,dr:4,g:7,w0:rnd(.06,.13),w1:.03,u0:rnd(0,.3),life:rnd(.18,.36),sc:0})}vxLit(X,Z-1,5*k,8,.75,.16);vxLit(X,Z-4,6.5*k,8,.45,.2)}
function vxArc(x,y,z,sp,ch,rr){const R1=ch?10.5:6.8,lf=ch?.26:.19;for(let j=0;j<2;j++)VX.rib({n:23,w:j?.2:.5,r:rr||8,a:j?.7:1,life:lf*(j?1.15:1),dt:j*.035,sc:0,re:.001,fn:b=>{const u=clamp(b.t/b.life,0,1),r=.7+R1*(1-(1-u)*(1-u)*.9-.1*(1-u));for(let i=0;i<23;i++){const a=(-1+2*i/22)*sp*1.12;b.p[i].set(x+Math.sin(a)*r,y-.12,z-Math.cos(a)*r)}},wf:u=>(1-u)*(.45+u*1.5),al:u=>1-u*u*u,tp:q=>Math.pow(Math.sin(Math.PI*clamp(q,.02,.98)),.6)})}
function vxHitV(e,x,y,z){const nr=e.z>-8,k=nr?1:.55;if(nr){VX.add({k:5,r:8,x,y,z:z+.2,w0:2.2,w1:2.6,life:.16,a:.8});VX.add({k:2,r:8,x:x+rnd(-.15,.15),y:y+rnd(-.15,.15),z:z+.2,w0:.7,w1:1.9,e:1,life:.15,p1:7,rot:rnd(0,6)});if(Math.random()<.5)VX.add({k:4,r:8,x,y,z:z+.2,vx:rnd(-1,1),vy:rnd(.8,2.2),vz:-2,w0:.45,w1:1.2,e:1,rot:rnd(0,6),life:rnd(.24,.38),p1:-.2})}else VX.add({k:2,r:8,x,y,z:z+.2,w0:.3,w1:.9,e:1,life:.12,p1:5,rot:rnd(0,6)});
 for(let i=0;i<(nr?5:2);i++)VX.add({k:11,r:8,x,y,z:z+.2,vx:rnd(-5,5)*k,vy:rnd(1.5,6)*k,vz:rnd(-3,4),g:15,dr:1.2,w0:rnd(.06,.13)*k,w1:.03,life:rnd(.22,.45),fl:.06})}
/* Contraccolpo: chi viene scagliato lascia un anello */
function vxKick(e){if(T-(e.vkT||-9)<.12)return;e.vkT=T;VX.add({k:3,r:8,x:e.x,y:e.y+.3,z:e.z+(e.d.r||.5),w0:.5,w1:2.4,e:1,life:.2});VX.add({k:3,r:8,x:e.x,y:.07,z:e.z,md:2,w0:.5,w1:2.8,e:1,life:.26,a:.8})}
/* ================= DRONE ORFANO: seme verde con due scintille che gli girano intorno ================= */
function vxFlyD(s,p,ax,az,sd,age){const d=Math.max(0,-p.z),far=1+d*.035,h=.85*Math.min(1,.4+age*10)*(1+d*.02),a=age*34+sd*6;VX.bb(5,9,0,sd,p.x,p.y,p.z,.8*far,.8*far,0,.7);VX.ax(9,9,0,sd,p.x-ax*(h-.25),p.y,p.z-az*(h-.25),ax,0,az,.18*far,h,1);for(const q of[0,Math.PI])VX.bb(12,9,0,sd,p.x+Math.cos(a+q)*.27*far,p.y+Math.sin(a+q)*.27*far,p.z+.2,.03*far,.075*far,-(a+q),.9);VX.gr(8,9,0,sd,p.x,.05,p.z+.2,.8,0,.3)}
function vxTickD(s,dt){s.tq=(s.tq||.02)-dt;if(s.tq>0)return;s.tq=.05;const p=s.m.position,a=s.ag*34+(s.sd||0)*6;VX.add({k:11,r:9,x:p.x+Math.cos(a)*.18,y:p.y+Math.sin(a)*.18,z:p.z+.5,vz:-12,dr:4,w0:.06,w1:.03,u0:.15,life:.2})}
function vxMuzD(x,y,z){VX.add({k:5,r:9,x,y,z,w0:1.3,w1:1.5,life:.1,a:.9,sc:0});VX.add({k:2,r:9,x,y,z:z-.05,w0:.35,w1:1,e:1,life:.09,p1:5,rot:rnd(0,6),sc:0});VX.add({k:3,r:9,x,y,z:z-.25,w0:.15,w1:.8,e:1,life:.16,sc:0})}
function vxHitD(s,e){const x=s.x,y=s.y,z=e.z+(e.d.r||.5)*.7;VX.add({k:5,r:9,x,y,z:z+.15,w0:1.6,w1:2,life:.16,a:.85});VX.add({k:2,r:9,x,y,z:z+.15,w0:.6,w1:1.6,e:1,life:.14,p1:5,rot:rnd(0,6)});VX.add({k:3,r:9,x,y,z:z+.1,w0:.3,w1:1.5,e:1,life:.2,a:.8});vxPix(9,x,y,z+.1,5,5)}
/* ================= GATLING: striscioline fitte, oro da fredda e fuoco a pieno regime. Traccianti: aghi ciano che trapassano ================= */
const vxGr=s=>s.pierce?0:s.col===0xff8a2a?4:s.ht>.72?8:1;/* fredda oro, tiepida ambra, incandescente fuoco */
function vxFlyG(s,p,ax,az,sd,age){const r=vxGr(s),d=Math.max(0,-p.z),far=1+d*.035,k=s.m.scale.x,q=Math.min(1,.35+age*12),h=(s.pierce?1.7:r===4?1.05:.8)*q*(1+d*.02),w=(s.pierce?.1:(r===4?.04:.05)*k)*far;if(s.pierce||r===4)VX.ax(6,r,0,sd,p.x-ax*(h*1.5-.3),p.y,p.z-az*(h*1.5-.3),ax,0,az,w*2.4,h*1.5,.45);VX.ax(12,r,0,sd,p.x-ax*(h-.3),p.y,p.z-az*(h-.3),ax,0,az,w*1.35,h,1);VX.bb(5,r,0,sd,p.x,p.y,p.z,(s.pierce?.8:.38*k)*far,(s.pierce?.8:.38*k)*far,0,.5);if(r!==1)VX.gr(8,r,0,sd,p.x,.05,p.z+.2,s.pierce?1.3:.7,0,.3)}
function vxTickG(s,dt){const p=s.m.position;if(s.pierce){s.rq=(s.rq==null?2:s.rq)-Math.abs(s.vz)*dt;if(s.rq<=0){s.rq=5;VX.add({k:3,r:0,x:p.x,y:p.y,z:p.z,w0:.15,w1:.8,e:1,life:.24,a:.7,sc:0})}return}if(vxGr(s)!==4)return;s.tq=(s.tq||rnd(.02,.12))-dt;if(s.tq>0)return;s.tq=.12;VX.add({k:11,r:4,x:p.x,y:p.y,z:p.z+.4,vx:rnd(-.6,.6),vy:rnd(0,1),vz:-8,dr:4,w0:.07,w1:.03,u0:.1,life:.2})}
/* tre lingue che girano con le canne; calda, sputa fuoco */
function vxMuzG(X,Y,Z,k,col){const hot=col===0xff8a2a,r=col===0x9ff3ff?0:hot?4:AX.heat>.72?8:1;AX.mz=(AX.mz||0)+1.05;VX.add({k:5,r,x:X,y:Y,z:Z-.1,w0:1.1*k,w1:1.3*k,life:.06,a:.85,sc:0});VX.add({k:2,r,x:X,y:Y,z:Z-.12,w0:.55*k,w1:1*k,life:.055,p1:3,rot:AX.mz,sc:0});if(hot||r===0){VX.add({k:7,r,x:X,y:Y,z:Z-.55*k,md:3,az:-1,ay:.08,w0:.5*k,w1:.6*k,h0:1.1*k,h1:1.5*k,life:.06,p1:3,sc:0});if(Math.random()<.4)vxLit(X,Z-.8,2.4,r,.4,.07)}}
/* rimbalzi che schizzano verso chi guarda */
function vxHitG(e,x,y,z){const hot=AX.heat>.85,r=hot?4:AX.heat>.72?8:1;VX.add({k:2,r,x:x+rnd(-.2,.2),y:y+rnd(-.15,.2),z:z+.2,w0:.3,w1:hot?1.15:.85,e:1,life:.1,p1:5,rot:rnd(0,6)});for(let i=0;i<2;i++){const a=rnd(-.2,3.3),v=rnd(4,9);VX.add({k:6,r,x,y,z:z+.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7+1,vz:rnd(2,8),g:18,md:1,w0:.07,w1:.02,h0:rnd(.35,.6),h1:.08,life:rnd(.14,.26)})}if(Math.random()<.35)VX.add({k:11,r,x,y,z:z+.2,vx:rnd(-3,3),vy:rnd(1,4),vz:rnd(0,4),g:14,w0:.08,w1:.03,life:.3})}
/* Sfogo: il calore esce tutto insieme e corre sulla corsia lasciata */
function vxVent(x){VX.add({k:5,r:4,x,y:.8,z:-1.4,w0:5,w1:6.5,life:.24,a:.95,sc:0});VX.add({k:3,r:4,x,y:.06,z:-2,md:2,w0:1,w1:7.5,e:1,life:.36});vxArc(x,.8,-.6,.42,1,4);for(let i=0;i<20;i++){const a=rnd(-.3,.3),v=rnd(16,34);VX.add({k:4,r:4,x:x+rnd(-.3,.3),y:rnd(.3,1),z:-1.2,vx:Math.sin(a)*v,vy:rnd(0,2.4),vz:-Math.cos(a)*v,dr:2.4,md:1,w0:.5,w1:rnd(1.3,2.2),h0:1,h1:rnd(2,3.2),e:1,life:rnd(.34,.6),p1:-.12,sc:0})}vxPix(4,x,.8,-1.5,16,10,{vz:-16,sc:0});for(let i=0;i<5;i++)vxLit(x,-2-i*3,4.4,4,.6,.25+i*.04)}
/* canne roventi: fili di brace sopra la bocca */
function vxHeat(k){FLP.set(rnd(-.12,.12),rnd(-.1,.14),R.muzZ+rnd(0,.5)).applyMatrix4(R.bar.matrixWorld);VX.add({k:11,r:4,x:FLP.x,y:FLP.y,z:FLP.z,vx:rnd(-.2,.2),vy:rnd(.6,1.6),vz:rnd(.5,1.5),w0:.09*k,w1:.03,u0:.15,life:rnd(.2,.4),sc:0})}
/* ================= ACULEI: spilli di luce verde acido, sottili (richiesta utente, 8.8.0). Restano piantati accesi, con la capocchia fuori; col Veleno diventano viola ================= */
const vxQr=()=>wfk('aculei',5,0)?3:10;
function vxFlyQ(s,p,ax,az,sd,age){const d=Math.max(0,-p.z),far=1+d*.045,h=1.05*Math.min(1,.5+age*12)*(1+d*.02),r=vxQr();VX.bb(5,r,0,sd,p.x,p.y,p.z,.3*far,.3*far,0,.45);VX.ax(13,r,0,sd,p.x-ax*(h-.35),p.y,p.z-az*(h-.35),ax,0,az,.085*far,h,1)}
function vxTickQ(){}
function vxMuzQ(X,Y,Z){const r=vxQr();VX.add({k:2,r,x:X,y:Y,z:Z-.12,w0:.3,w1:.75,life:.05,p1:4,rot:rnd(0,6),sc:0});if(Math.random()<.4)VX.add({k:11,r,x:X,y:Y,z:Z-.2,vx:rnd(-2.4,2.4),vy:rnd(.6,2.6),vz:-rnd(2,6),g:9,w0:.07,w1:.03,life:.22,sc:0})}
function vxHitQ(e,x,y,z){const r=vxQr();VX.add({k:2,r,x:x+rnd(-.2,.2),y:y+rnd(-.2,.25),z:z+.2,w0:.2,w1:.75,e:1,life:.09,p1:4,rot:rnd(0,6)});if(Math.random()<.5)VX.add({k:11,r,x,y,z:z+.2,vx:rnd(-3,3),vy:rnd(1,3.6),vz:rnd(1,4),g:13,w0:.075,w1:.03,life:rnd(.2,.36)})}
/* le spine piantate: sempre visibili, piu' accese man mano che si arriva a dieci (Istrice) */
let vxQn=0;
function vxQuills(){const r=vxQr(),is=wfk('aculei',10,0);let n=0;for(const e of enemies){if(!e.sps||e.dead||!e.m.visible||e.z>=4)continue;const f=is?e.sps/10:.35,pu=1+.12*f*Math.sin(T*(10+14*f)+e.x);for(let q=0;q<e.sps&&n<160;q++){const o=((e.spi-q+10)%10)*4,a=e.spa,rx=-.35+a[o+3]*.5,ry=a[o+3],cx=Math.cos(rx),dx=Math.sin(ry)*cx,dy=-Math.sin(rx),dz=Math.cos(ry)*cx,x=e.x+(e.zx||0)+a[o],y=e.m.position.y+a[o+1]-.1,z=e.z+a[o+2];n++;VX.ax(13,r,0,(o*.13+e.spi*.01)%1,x+dx*.46,y+dy*.46,z+dz*.46,-dx,-dy,-dz,.095*pu,.72*pu,1,.3+.7*f)}if(f>.5)VX.bb(5,r,0,.4,e.x,e.y+.6,e.z+(e.d.r||.5),1.4*f*pu,1.4*f*pu,0,.5*f)}}
/* Schegge: la spina salta sul vicino */
function vxSplint(a,b){const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=Math.hypot(dx,dy,dz)||1;VX.add({k:13,r:vxQr(),x:(a.x+b.x)/2,y:(a.y+b.y)/2+.5,z:(a.z+b.z)/2,md:3,ax:dx/l,ay:dy/l,az:dz/l,w0:.2,w1:.05,h0:l,h1:l,life:.13})}
/* scoppio di spine: Istrice (grande) e chi muore da pieno */
function vxQuill(x,y,z,k){const r=vxQr();VX.add({k:5,r,x,y,z:z+.3,w0:3.4*k,w1:4*k,life:.22,a:.9});VX.add({k:2,r,x,y,z:z+.35,w0:1*k,w1:3.2*k,e:1,life:.18,p1:11,rot:rnd(0,6)});VX.add({k:3,r,x,y:.07,z,md:2,w0:.6*k,w1:4*k,e:1,life:.3});for(let i=0;i<12;i++){const a=i*.5236+rnd(-.2,.2),v=rnd(8,15)*k;VX.add({k:13,r,x:x+Math.cos(a)*.3,y,z:z+.2+Math.sin(a)*.2,vx:Math.cos(a)*v,vy:rnd(1,6),vz:Math.sin(a)*v*.8,g:16,dr:1.2,md:1,w0:.16,w1:.1,h0:1.3,h1:1,life:rnd(.26,.46)})}vxPix(r,x,y,z,8,8);vxLit(x,z,4*k,r,.6,.24)}
/* Richiamo: si strappano e tornano al rover */
function vxRecall(e,k){const r=vxQr();VX.add({k:2,r,x:e.x,y:e.y+.5,z:e.z+.4,w0:.6,w1:1.4+k*.14,e:1,life:.16,p1:9,rot:rnd(0,6)});for(let i=0;i<Math.min(5,k);i++){const t=rnd(.18,.3);VX.add({k:13,r,x:e.x+rnd(-.3,.3),y:e.y+.5,z:e.z,vx:(R.x-e.x)/t,vy:.4,vz:-e.z/t,md:1,w0:.16,w1:.14,h0:1.5,h1:1.2,life:t,sc:0})}VX.add({k:3,r,x:R.x,y:.07,z:0,md:2,w0:3.2,w1:.7,e:1,life:.26,sc:0})}
/* ================= RICERCA: mirino viola sugli agganciati, stelle cercatrici con una scia che disegna la curva ================= */
function vxLocks(){const full=gnLkN()>=gnLkM(axLvl('ricerca')),pu=full?.12*Math.sin(T*16):0;let i=0;for(let q=0;q<RC.n;q++){const e=RC.e[q],u=Math.min(1,RC.t[q]*7),r=(e.d.r||.5);for(let k=0;k<RC.k[q]&&i<20;k++,i++){const w=(Math.min(r,1.1)*.8+.26)*Math.pow(.7,k)*(1+pu+(k===RC.k[q]-1?.45*(1-u)*(1-u):0));VX.bb(14,3,0,0,e.x,e.m.position.y+Math.min(.9,r*.8),e.z+r,w,w,(1-u)*.5,1)}}}
function vxFlyR(s,p){const v=Math.hypot(s.vx,s.vy||0,s.vz)||1,ax=s.vx/v,ay=(s.vy||0)/v,az=s.vz/v,d=Math.max(0,-p.z),far=1+d*.03,k=(s.bg?2.3:s.sm?.6:1)*far,h=.7*k*Math.min(1,.4+s.u*5),sd=s.sd;VX.bb(5,3,0,sd,p.x,p.y,p.z,1.15*k,1.15*k,0,.75);VX.ax(9,3,0,sd,p.x-ax*h*.7,p.y-ay*h*.7,p.z-az*h*.7,ax,ay,az,.2*k,h,1);VX.bb(2,3,.06,sd,p.x,p.y,p.z,.42*k,.42*k,s.u*(s.bg?5:9)+sd*6,1,4);VX.gr(8,3,0,sd,p.x,.05,p.z,1.3*k,0,.35)}
/* la scia e' un nastro che ricorda dove e' passato; quando il missile non c'e' piu' si ritira dalla coda */
function vxTickR(s,dt){const p=s.m.position,k=s.bg?2:s.sm?.55:1,mx=s.sm?9:16;s.tk=(s.tk||0)+1;if(!s.h){s.h=[p.x,p.y,p.z];const h=s.h;let sn=-1,ms=0;VX.rib({n:2,w:.17*k,r:3,a:.95,life:4,sc:0,re:.001,wf:()=>1,al:()=>1,tp:q=>.08+.92*q*q,fn:b=>{if(s.tk===sn){if(++ms>1)h.splice(0,6)}else{sn=s.tk;ms=0}const n=h.length/3;if(n<2){if(ms>1)b.t=b.life;b.n=2;for(const q of[0,1])b.p[q].set(h[0]||0,h[1]||0,h[2]||0);return}b.n=n;for(let i=0;i<n;i++)b.p[i].set(h[i*3],h[i*3+1],h[i*3+2])}})}
 const h=s.h,n=h.length,l=Math.hypot(p.x-h[n-3],p.y-h[n-2],p.z-h[n-1]);if(l>.3){h.push(p.x,p.y,p.z);if(h.length>mx*3)h.splice(0,3)}if(Math.random()<(s.sm?.1:.25))VX.add({k:11,r:3,x:p.x,y:p.y,z:p.z,vx:rnd(-1,1),vy:rnd(-.5,1),vz:rnd(0,2),g:2,w0:.08*k,w1:.03,u0:.15,life:rnd(.25,.45)})}
function vxMuzR(X,Y,Z,big){const k=big?1.9:1;VX.add({k:5,r:3,x:X,y:Y,z:Z-.2,w0:1.7*k,w1:2*k,life:.12,a:.9,sc:0});VX.add({k:2,r:3,x:X,y:Y,z:Z-.2,w0:.5*k,w1:1.5*k,e:1,life:.12,p1:4,rot:rnd(0,1.5),sc:0});vxPix(3,X,Y,Z,big?8:3,4,{vz:2,sc:0});if(big)VX.add({k:3,r:3,x:R.x,y:.06,z:-.4,md:2,w0:.8,w1:4.4,e:1,life:.3,sc:0})}
/* a segno. k: 0,55 piccola, 1 normale, 2,4 Testata (rr = area del danno) */
function vxBoomR(x,y,z,k,rr){VX.add({k:5,r:3,x,y,z:z+.3,w0:2.8*k,w1:3.4*k,life:.2,a:.9});VX.add({k:2,r:3,x,y,z:z+.35,w0:.9*k,w1:2.4*k,e:1,life:.17,p1:rr?12:6,rot:rnd(0,6)});VX.add({k:3,r:3,x,y:.07,z,md:2,w0:.4*k,w1:rr?rr*2:2.6*k,e:1,life:rr?.42:.26});if(rr)VX.add({k:3,r:3,x,y,z:z+.2,w0:.6,w1:rr*1.7,e:1,life:.32});
 for(let i=0;i<(rr?14:k<1?1:3);i++){const a=rnd(0,6.28),v=rnd(1,rr?6:3);VX.add({k:4,r:3,x:x+Math.cos(a)*.2*k,y:y+rnd(-.1,.2),z:z+.1+Math.sin(a)*.2*k,vx:Math.cos(a)*v,vy:rnd(.8,rr?4.5:2.6),vz:Math.sin(a)*v,dr:2.6,w0:.45*k**.6,w1:rnd(.8,1.2)*k**.6,e:1,rot:rnd(0,6),vr:rnd(-2,2),life:rnd(.26,rr?.6:.38),p1:-.15})}
 vxPix(3,x,y,z+.1,rr?22:k<1?3:7,rr?11:6);vxLit(x,z,rr?rr*3:3*k,3,rr?.9:.5,rr?.4:.22);if(k>=1&&y<1.6)VX.add({k:8,r:5,x,y:.04,z,md:2,w0:rr?rr*1.3:1.1,w1:rr?rr*1.4:1.2,life:1.6,a:.8,p1:1,af:.6})}
/* ================= ONDA SONICA: una linea che vibra come su un oscilloscopio, dentro due archi che corrono sulla strada ================= */
function vxWave(s){const W=()=>s.w/2*(.45+.55*E.outC(Math.min(1,s.kt*5))),A=(.2+.045*(s.c0||0))*(s.bg?1.8:1),fa=u=>u<.82?1:(1-u)/.18,L=s.life,big=s.bg?1.35:1,mk=(w,a,fn,tp)=>VX.rib({n:fn.n,w,r:11,a,life:L,sc:0,re:.001,wf:()=>1,al:fa,tp,fn:b=>{const h=W();for(let i=0;i<b.n;i++)fn(b.p[i],i/(b.n-1)*2-1,h)}});
 const osc=(p,q,h)=>p.set(s.x+q*h,s.y+.05+Math.sin(q*h*5.2-s.kt*46)*A*Math.pow(1-q*q,.7)*(.72+.28*Math.sin(q*9+s.kt*31)),s.z+q*q*h*.34),arch=(z,H,k)=>{const f=(p,q,h)=>{const a=(q+1)*Math.PI/2;p.set(s.x-Math.cos(a)*h*k,.08+Math.sin(a)*H*(1+.05*Math.sin(s.kt*38+a*3)),s.z+z+.35*Math.cos(a)*Math.cos(a)*h)};f.n=25;return f},low=(p,q,h)=>p.set(s.x+q*h*.94,.1,s.z+.75+q*q*h*.34);osc.n=43;low.n=21;const tp=q=>Math.pow(Math.sin(Math.PI*clamp(q,.02,.98)),.5);
 mk(.3*big,1,osc,tp);mk(.17*big,.85,arch(0,1.55*big,1),null);mk(.1*big,.6,arch(.95,1.2*big,.86),null);mk(.26*big,.55,low,tp);if(s.bg)mk(.14,.7,arch(-.8,2.9,1.05),null)}
function vxTickS(s,dt){s.tq=(s.tq||0)-dt;if(s.tq>0)return;s.tq=.05;const h=s.w/2;vxLit(s.x,s.z,Math.min(6,s.w*1.15),11,.32,.09);for(const q of[-1,1])VX.add({k:11,r:11,x:s.x+q*h*rnd(.5,1),y:.1,z:s.z+.5,vx:q*rnd(0,1.5),vy:rnd(1,3),vz:-4,g:9,dr:2,w0:.08,w1:.03,u0:.15,life:rnd(.2,.36),sc:0})}
function vxMuzS(X,Y,Z,c,big){const k=big?2:1+.09*c;for(let i=0;i<3;i++)VX.add({k:3,r:11,x:X,y:Y,z:Z-.2-i*.7,w0:.3*k,w1:(1.3+.5*i)*k,e:1,life:.2+.03*i,dt:i*.04,sc:0});VX.add({k:5,r:11,x:X,y:Y,z:Z-.2,w0:2.2*k,w1:2.6*k,life:.13,a:.9,sc:0});vxLit(X,Z-1,4*k,11,.6,.16);if(big){VX.add({k:3,r:11,x:0,y:.06,z:-2,md:2,w0:1.5,w1:16,e:1,life:.5});vxPix(11,X,Y,Z,14,9,{vz:-10,sc:0})}}
function vxHitS(x,y,z){VX.add({k:3,r:11,x,y,z:z+.2,w0:.3,w1:1.7,e:1,life:.2});VX.add({k:5,r:11,x,y,z:z+.2,w0:1.5,w1:1.7,life:.12,a:.7});vxPix(11,x,y,z+.1,3,5)}
/* colpo nemico cancellato: si spegne in un anello e la sua energia torna alla tromba */
function vxEat(x,y,z){vxM();VX.add({k:2,r:11,x,y,z,w0:.3,w1:1.2,e:1,life:.12,p1:6,rot:rnd(0,6)});VX.add({k:3,r:11,x,y,z,w0:.2,w1:1.3,e:1,life:.18});for(let i=0;i<4;i++){const t=rnd(.18,.32);VX.add({k:11,r:11,x:x+rnd(-.2,.2),y:y+rnd(-.2,.2),z,vx:(FLP.x-x)/t,vy:(FLP.y-y)/t,vz:(FLP.z-z)/t,w0:.1,w1:.05,u0:.1,life:t,sc:0})}}
/* Risonanza: tre anelli e il corpo va in pezzi */
function vxReso(x,y,z){for(let i=0;i<3;i++)VX.add({k:3,r:11,x,y,z:z+.3,w0:.4,w1:2+i*1.1,e:1,life:.26+.05*i,dt:i*.05});VX.add({k:3,r:11,x,y:.07,z,md:2,w0:.8,w1:6.8,e:1,life:.36});VX.add({k:5,r:11,x,y,z:z+.3,w0:3.4,w1:4,life:.2,a:.9});VX.add({k:2,r:11,x,y,z:z+.35,w0:.8,w1:2.6,e:1,life:.16,p1:9,rot:rnd(0,6)});vxPix(11,x,y,z,14,9)}
/* Rimando: il colpo torna indietro come goccia d'onda */
function vxFlyS(s,p,ax,az,sd,age){const d=Math.max(0,-p.z),far=1+d*.035,h=.7*Math.min(1,.4+age*10);VX.bb(5,11,0,sd,p.x,p.y,p.z,.7*far,.7*far,0,.6);VX.ax(9,11,0,sd,p.x-ax*(h-.25),p.y,p.z-az*(h-.25),ax,0,az,.15*far,h,1);VX.bb(3,11,.35,sd,p.x,p.y,p.z,.3*far,.3*far,0,.8)}
/* colpi mangiati: anelli che si stringono sulla tromba */
function vxLoad(c){vxM();VX.add({k:3,r:11,x:FLP.x,y:FLP.y,z:FLP.z-.1,w0:.7+.14*c,w1:.2,life:.24,a:.9,sc:0});VX.add({k:5,r:11,x:FLP.x,y:FLP.y,z:FLP.z-.1,w0:.5+.16*c,w1:.6+.18*c,life:.24,a:.7,sc:0})}
/* ---- cio' che si disegna ogni fotogramma dalla posizione vera: dardi del Blaster e carica alla bocca ---- */
const VXF={ln:[vxFlyP,vxTickP],vp:[vxFlyV,vxTickV],gt:[vxFlyG,vxTickG],qn:[vxFlyQ,vxTickQ],ms:[vxFlyR,vxTickR],so:[()=>{},vxTickS]},VXD=[vxFlyD,vxTickD],VXS=[vxFlyS,()=>{}],vxFn=s=>VXF[s.kk]||(s.wid==='sonico'?VXS:VXD);
const vxIs=s=>s.wid==='blaster'?s.kk==='b'||s.kk==='p':s.kk in VXF||s.kk==='b'&&(s.wid==='drone'||s.wid==='sonico');
function vxAny(){if(FL.gl>0&&SV.sel==='blaster')return 1;if(vxQn||RC.n)return 1;for(const s of shots)if(vxIs(s))return 1;return 0}
function vxFly(){if(vxQn)vxQuills();if(RC.n)vxLocks();if(FL.gl>0&&SV.sel==='blaster'&&state==='play'){vxM();const k=FL.gl;VX.bb(5,0,0,.3,FLP.x,FLP.y,FLP.z-.1,.75*k,.75*k,0,SV.lowFl?.35:.8);VX.bb(2,0,.12,T%1,FLP.x,FLP.y,FLP.z-.12,.34*k,.34*k,T*5,1,7)}
 for(const s of shots){if(!vxIs(s))continue;const p=s.m.position,v=Math.hypot(s.vx,s.vz)||1,ax=s.vx/v,az=s.vz/v,r=vxGold(s),sd=s.sd||(s.sd=Math.random()),age=s.ag||0;if(s.wid!=='blaster'){vxFn(s)[0](s,p,ax,az,sd,age);continue}
  if(s.pierce){/* colpo carico: dardo di plasma, grande */const h=2.3*Math.min(1,.35+age*9);VX.ax(1,0,0,sd,p.x-ax*(h-1),p.y,p.z-az*(h-1),ax,0,az,.5,h,1);VX.bb(5,0,0,sd,p.x,p.y,p.z,1.2,1.2,0,.6);VX.gr(8,0,0,sd,p.x,.05,p.z+.4,1.9,0,.6);continue}
  const kl=(s.ex?1.7:1)*(s.cr?1.18:1)*(s.bn&&!s.cr?.75:1),d=Math.max(0,-p.z),far=1+d*.035,h=.8*kl*Math.min(1,.45+age*9)*(1+d*.02);VX.bb(5,r,0,sd,p.x,p.y,p.z,.62*kl*far,.62*kl*far,0,.55);VX.ax(12,r,0,sd,p.x-ax*(h-.5),p.y,p.z-az*(h-.5),ax,0,az,.066*kl*far*(s.ex?1.5:1),h,1);VX.gr(8,r,0,sd,p.x,.05,p.z+.2,.8*kl,0,.3)}}
function vxShotTick(s,dt){s.m.visible=false;s.ag=(s.ag||0)+dt;if(s.wid!=='blaster'){vxFn(s)[1](s,dt);return}s.tq=(s.tq||.03)-dt;if(s.tq>0)return;const p=s.m.position,r=vxGold(s),big=s.pierce||s.ex;s.tq=big?.03:.11;VX.add({k:11,r,x:p.x+rnd(-.05,.05)*(big?4:1),y:p.y+(big?rnd(-.15,.15):0),z:p.z+.7,vz:big?-10:-6,dr:4,w0:big?.12:s.bn?.045:.06,w1:.03,u0:big?.1:.35,life:big?.3:.16})}
/* ================= CHI MUORE: il modello resta in scena e si disfa in pixel, nel modo dell'arma =================
   1 Blaster: il foro si allarga dal punto colpito. 2 Fulmine: salta a fasce, tremando. 3 Fuoco: annerisce e si consuma dal basso.
   4 Perforante: si apre in due lungo il taglio. 5 Ventaglio: va in frantumi a blocchi, scagliato indietro. 6 Drone: sparisce dall'alto in basso.
   7 Gatling: si riempie di buchi. 8 Aculei: resta solo una sagoma di spine.
   9 Ricerca: gira su se stesso e si chiude in un punto. 10 Onda sonica: vibra e si sfalda a onde.
   Per il gioco il nemico e' gia' morto (danni, urti, punteggi invariati): solo il modello torna nel magazzino piu' tardi. Lo stato va in userData.ds, lo legge btSync, lo disegna RTE nel motore */
const GHR=[0,0,2,4,7,8,9,1,10,3,11],GHW=['','blaster','fulmine','fiamma','perforante','ventaglio','drone','gatling','aculei','ricerca','sonico'];/* rampa e arma di ogni modo */
const GH=[],vxOk=(e,w)=>{const id=GHM[w]||GHM[SV.sel];return id&&!e.d.crate&&!e.d.boss&&!e.d.nuc&&!e.d.mid&&!e.d.fo?id:0};
/* al posto di explode() per le armi rifatte; torna 0 se deve pensarci explode() */
function vxKill(e,w){const id=vxOk(e,w);if(!id)return 0;const near=e.z>-2.4&&e.z<4,size=(e.d.r||.5)*(near?.5:1),k=(.52+size*.5)*(near?.55:1),r=id===8?vxQr():GHR[id],x=e.x,y=e.y+.3,z=e.z;if(!(e.frT>0)&&e.w>.6&&GH.length<9&&e.m.visible)e.m.userData.gh={id,sz:e.d.r||.5};
 VX.add({k:5,r,x,y:y+.2,z:z+.4,w0:4.4*k,w1:5*k,life:.2,a:.95});VX.add({k:8,r,x,y:.05,z,md:2,w0:5.5*k,w1:6*k,life:.45,a:.9});VX.add({k:3,r,x,y:.07,z,md:2,w0:k,w1:5.8*k,e:1,life:.36});if(id!==3)VX.add({k:2,r,x,y:y+.2,z:z+.5,w0:1.8*k,w1:3.4*k,e:1,life:.13,p1:id===2?11:8,rot:rnd(0,6)});vxPix(r,x,y+.2,z+.3,Math.round(12+size*8),10);
 if(id===3)for(let i=0;i<3+size*3;i++){const a=rnd(0,6.28),v=rnd(.6,2.2)*k;VX.add({k:4,r:4,x:x+Math.cos(a)*.3,y:y+rnd(-.1,.3),z:z+Math.sin(a)*.3,vx:Math.cos(a)*v,vy:rnd(.8,2.6),vz:Math.sin(a)*v,dr:2.4,w0:.4*k,w1:rnd(1,1.7)*k,e:1,rot:rnd(0,6),vr:rnd(-2,2),life:rnd(.4,.65),p1:-.05,dt:.14+rnd(0,.12)})}
 if(y<1.5)VX.add({k:8,r:5,x,y:.04,z,md:2,w0:2.6*k,w1:2.8*k,life:1.6,a:.8,p1:1,af:.6});lightX(x,y+.6,z,WEAPONS[GHW[id]].col,1.5+size*3);PP.ca=Math.max(PP.ca,size*.2);return 1}
function vxGhost(k,o){const g=o.userData.gh;if(!g)return 0;o.userData.gh=null;const hid=[];o.traverse(m=>{if(!m.isMesh||!m.visible)return;const b=BT.map.get(m);if(!b||!b.b||b.b.add){m.visible=false;hid.push(m)}});
 const a=o.position,c=o.scale,s=g.sz,id=g.id;GH.push({k,o,id,sz:s,hid,t:SV.lowFl?.04:0,T:[0,.4,.42,.52,.42,.4,.42,.42,.44,.42,.44][id]*(s>=.7?1.15:1)*(a.z>-2.6?.42:1),x:a.x,y:a.y,z:a.z,vz:[0,-5.5,-1.5,-1,-3,-13,-2,-4,-1.5,0,-7][id],vy:[0,2.2,.6,.6,.8,3,1.6,.7,.8,1.2,.6][id],ry:rnd(-2,2),n:0,sx:c.x,sy:c.y,sz0:c.z,rx0:o.rotation.x,ry0:o.rotation.y});o.userData.ds={x:a.x,y:a.y,z:a.z,w:id*100+Math.round(s*10)};return 1}
function vxEnd(g){for(const m of g.hid)m.visible=true;g.o.userData.ds=null;put(g.k,g.o)}
/* serve un modello e il magazzino e' vuoto: si chiude prima la dissolvenza piu' vecchia di quella specie, invece di costruirne un altro */
function vxSteal(k){const i=GH.findIndex(g=>g.k===k);if(i<0)return 0;vxEnd(GH.splice(i,1)[0]);return 1}
function vxTick(dt,S){VX.update(dt,S);let n=0;for(const g of GH){g.t+=dt;const u=g.t/g.T,o=g.o,s=g.sz,id=g.id;if(u>=1){vxEnd(g);continue}GH[n++]=g;g.vz*=Math.exp(-6*dt);g.z+=(S+g.vz)*dt;g.y+=g.vy*dt;g.vy*=Math.exp(-5*dt);let x=g.x;
  if(id===1||id===5){o.rotation.x=g.rx0-(id===5?1.7:.91)*u;o.rotation.y=g.ry0+g.ry*u*.4}else if(id===2||id===7)x+=((Math.floor(g.t*40)&1)*2-1)*(id===7?.06:.09)*(1-u);else if(id===9){const q=1-.72*u*u;o.rotation.y=g.ry0+u*u*11;o.scale.set(g.sx*q,g.sy*q,g.sz0*q)}else if(id===10){const q=.24*(1-u)*Math.sin(g.t*75);o.scale.set(g.sx*(1+q),g.sy*(1-q),g.sz0*(1+q))}else if(id===8){const q=1+.3*u;o.scale.set(g.sx*q,g.sy*q,g.sz0*q)}else if(id===4)o.scale.set(g.sx*(1+.45*u),g.sy*(1-.1*u),g.sz0);else if(id===6)o.scale.set(g.sx*(1-.25*u),g.sy*(1+.25*u),g.sz0*(1-.25*u));else o.scale.set(g.sx*(1-.12*u),g.sy*(1-.35*u),g.sz0*(1-.12*u));
  o.position.set(x,g.y,g.z);const d=o.userData.ds;d.x=x;d.y=g.y+(s>.6?.25:0);d.z=g.z;d.w=id*100+Math.round(s*10)+u*.98;
  g.n+=u<.12?0:dt/g.T*(23+50*s)*(g.z>-2.6?.4:1);while(g.n>=1){g.n--;const a=rnd(0,6.28),h=rnd(-.7,1),q=s*Math.sqrt(1-h*h*.6),px=x+Math.cos(a)*q,pz=g.z+Math.sin(a)*q*.8+.2,py=g.y+.2+h*s*.8;
   if(id===4)VX.add({k:11,r:7,x:px,y:py,z:pz,vx:Math.sign(Math.cos(a))*rnd(3,8),vy:rnd(0,1.6),vz:-rnd(0,3),dr:2.4,w0:rnd(.045,.12),w1:.03,u0:rnd(0,.4),life:rnd(.25,.5)});
   else if(id===9)VX.add({k:11,r:3,x:x+(px-x)*1.7,y:g.y+.2+(py-g.y)*1.6,z:pz,vx:(x-px)*3.4,vy:(g.y+.2-py)*3.4,vz:(g.z-pz)*3.4,w0:rnd(.05,.12),w1:.03,u0:rnd(0,.3),life:.42});
   else if(id!==2&&id!==3)VX.add({k:11,r:id===8?vxQr():GHR[id],x:px,y:py,z:pz,vx:Math.cos(a)*rnd(1,4),vy:id===6?rnd(3,7):rnd(.5,3.5),vz:-(id===5?rnd(6,16):id===6?0:rnd(2,8)),g:5,dr:2,w0:rnd(.045,.12),w1:.03,u0:rnd(.1,.4),life:rnd(.3,.6)});
   else if(id===2)VX.add({k:11,r:Math.random()<.3?3:2,x:px,y:py,z:pz,vy:rnd(2.5,8),dr:1.6,w0:rnd(.04,.1),w1:.03,u0:rnd(0,.3),life:rnd(.22,.5)});
   else{const c=u>.55&&Math.random()<.4;VX.add({k:11,r:c?5:4,x:px,y:g.y-s*.5+u*s*1.3+rnd(0,.3),z:pz,vx:rnd(-.8,.8),vy:rnd(1.4,4.2),vz:rnd(-1,.6),g:-1,dr:1,w0:rnd(.04,.1),w1:.03,u0:c?.4:rnd(.1,.4),life:rnd(.4,.9)})}}}GH.length=n}
/* colpito ma vivo: si accende a retino nel colore dell'arma. 1 = fatto */
function vxHit(e,m){const id=e.fl>0?GHM[e.fw]:0,u=m.userData;if(!id||e.d.boss){if(u.dh){u.dh=0;u.ds=null}return 0}m.userData.b.emissive.setRGB(0,0,0);const q=u.ds||(u.ds={x:0,y:0,z:0,w:0});q.w=-(id*10+clamp(e.fl/.09,.35,.95)*(SV.lowFl?.6:1));u.dh=1;return 1}
function vxClear(){for(const e of enemies){const u=e.m.userData;u.gh=null;u.dh=0;u.ds=null}for(const g of GH.splice(0))vxEnd(g);VX.clear();FL.gl=0}

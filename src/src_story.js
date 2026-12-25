//@@DATA
/* STORIA (3.17.0): inizio e finale raccontati. Nessuna battuta diretta: e' una narrazione, una frase alla volta, si avanza col tocco. [scena, IT, EN] */
const STL=[
 [['casa','Lontano da qui c’è un mondo che si sta spegnendo. Ha bruciato troppa essenza, e non ne è rimasta più.','Far from here, a world is going dark. It burned through too much essence, and there is none left.'],
  ['dieci','Per trovarne altra ha costruito dei rover, e in ognuno ha messo un pezzo del proprio istinto. Ne ha mandati dieci. Non è tornato nessuno.','To find more, it built rovers, and put a piece of its own instinct in each one. It sent ten. None came back.'],
  ['undici','Questo è l’undicesimo. Non è stato scelto. È solo il prossimo.','This is the eleventh. It wasn’t chosen. It’s just the next one.'],
  ['occhio','Sopra i cinque pianeti, intanto, una stella ha aperto gli occhi.','Meanwhile, above the five planets, a star has opened its eyes.']],
 [['mare','La stella è caduta nel suo oceano, e il ciclo si è spezzato.','The star fell into its ocean, and the cycle broke.'],
  ['pianeti','Per un po’ non è successo niente. Poi, uno alla volta, i pianeti si sono riaccesi.','For a while, nothing happened. Then, one by one, the planets lit up again.'],
  ['ritorno','Laggiù, lontano, qualcuno ha visto tornare le luci. Non saprà mai chi ringraziare.','Far away, someone saw the lights come back. They will never know who to thank.'],
  ['resta','Undici poteva seguire la luce fino a casa. È rimasto. Domani i pianeti avranno di nuovo bisogno di lui.','Eleven could have followed the light home. It stayed. Tomorrow the planets will need it again.']]];
//@@CODE
/* ================= STORIA: scene in pixel su un canvas 2D piccolo (180x320), 20 fotogrammi al secondo, solo mentre sono aperte; il motore 3D intanto e' fermo (STO.on nel ciclo).
   Si vedono una volta (SV.sto: bit 1 inizio, bit 2 finale) e si riaprono dalle opzioni. Nei test automatici non partono da sole (navigator.webdriver) */
const STO={on:0,k:0,i:0,t:0,ty:0,raf:0,x:null,bg:{},L:0,end:null,W:180,H:320};
const STP=[0xd9773a,0x8fc7ef,0x7ccf4a,0xff6a2a,0x8a68ec].map(c=>hex(c));
function stRng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
/* fondale: cielo sfumato a retino e stelle fisse, disegnato una volta per scena */
function stBack(id,a,b,n){if(STO.bg[id])return STO.bg[id];const c=document.createElement('canvas');c.width=STO.W;c.height=STO.H;const x=c.getContext('2d'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],r=stRng(id.length*991+7);
 x.fillStyle=a;x.fillRect(0,0,STO.W,STO.H);x.fillStyle=b;for(let y=60;y<STO.H;y++){const v=(y-60)/190*16;for(let i=0;i<STO.W;i++)if(B[(y&3)*4+(i&3)]<v-1)x.fillRect(i,y,1,1)}
 for(let i=0;i<n;i++){x.fillStyle=r()<.2?'#ffffff':'#5a5488';x.fillRect(r()*STO.W|0,r()*200|0,1,1)}return STO.bg[id]=c}
const stQ=(c,x,y,w,h)=>{STO.x.fillStyle=c;STO.x.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function stDisc(cx,cy,r,c,d,lx){const x=STO.x;for(let y=-r;y<=r;y++){const w=Math.sqrt(r*r-y*y)|0;x.fillStyle=d;x.fillRect(cx-w|0,cy+y|0,w*2,1);const s=w*(lx==null?.2:lx);x.fillStyle=c;x.fillRect(cx-w|0,cy+y|0,Math.max(0,w+s),1);const n=Math.min(6,r/6|0);x.fillStyle=d;for(let k=0;k<n;k++)if((y+k)&1&&w>r*.3)x.fillRect((cx+s|0)-1-k,cy+y|0,1,1)}}
/* stella a quattro punte: raggi che si assottigliano */
function stStar(cx,cy,r,c,w){if(r<1)return;for(let i=0;i<=r;i++){const k=Math.max(1,Math.round(w*Math.pow(1-i/r,2.2)));stQ(c,cx-(k>>1),cy-i,k,1);stQ(c,cx-(k>>1),cy+i,k,1);stQ(c,cx-i*.8,cy-(k>>1),1,k);stQ(c,cx+i*.8,cy-(k>>1),1,k)}}
function stRover(x,y,on,s){const q=(c,a,b,w,h)=>stQ(c,x+a*s,y+b*s,w*s,h*s);q('#0b0818',-17,-7,34,7);q('#2b2f46',-16,-6,32,5);for(let i=0;i<5;i++)q('#0b0818',-14+i*6.4,-5,3,3);
 q('#8a8ea6',-13,-14,26,7);q('#c9cbe0',-13,-14,26,1);q('#5a5e78',-13,-9,26,2);q('#8a8ea6',-7,-20,13,6);q('#c9cbe0',-7,-20,13,1);q('#5a5e78',6,-18,12,2);q('#5a5e78',-9,-26,1,8);
 q('#0b0818',-10,-13,1,4);q('#0b0818',-8,-13,1,4);if(on){q('#00e5ff',11,-13,2,3);q('#00e5ff',-9,-27,1,1)}}
function stRidge(y,c,sd){const r=stRng(sd);let h=0;for(let i=0;i<STO.W;i+=3){h+=(r()-.5)*2.4;h*=.93;stQ(c,i,y+h,3,STO.H-y)}}
function stHome(t,back){const r=stRng(41),n=130;stDisc(90,302,170,'#24224e','#0f0d28',.5);for(let i=0;i<n;i++){const g=i%9,a=(g-4)*.15+(r()-.5)*.13,d=8+(g*37%62)+r()*24,x=90+Math.sin(a)*(170-d),y=302-Math.cos(a)*(170-d),T0=.6+r()*4.6,on=back?t>T0:t<T0;
  if(on){const f=back?t-T0<.25:T0-t<.25;stQ(f?'#ffffff':i%3?'#ffc35a':'#ffe6a8',x,y,i%3?1:2,i%7?1:2);if(i%4===0)stQ('#ffc35a',x+2,y+1,1,1)}else if(!back||i%2)stQ('#2c2a54',x,y,1,1)}}
function stSea(y0,t){for(let y=y0;y<STO.H;y++){const k=(y-y0)/60;stQ(k<.12?'#4a2ca8':'#241258',0,y,STO.W,1)}for(let j=0;j<26;j++){const y=y0+3+j*j*.13+j*1.6,w=8+j*1.7,s=j%2?1:-1;for(let i=-1;i<5;i++){const x=((i*52+j*23+s*t*(4+j*.5))%260+260)%260-40;stQ(j%3?'#5a3ac0':'#8a68ec',x,y,w,j>14?2:1);if((i+j)%4===0)stQ('#c4aaff',x+w*.3,y,w*.3,1)}}}
const STD={
 casa(t){stHome(t,0)},
 dieci(t){stDisc(90,376,170,'#24224e','#0f0d28',.5);const r=stRng(5);for(let i=0;i<10;i++){const a=t-.3-i*.28,x1=14+i*17+(r()-.5)*8,y1=34+r()*92,off=4.6+((i*7)%10)*.34;if(a<0)continue;const u=Math.min(1,a/1.5),e=1-(1-u)*(1-u),x=90+(x1-90)*e,y=232+(y1-232)*e;
   if(u<1)for(let k=1;k<9;k++){const v=Math.max(0,e-k*.022);stQ(k<4?'#9fefff':'#2a6a9a',90+(x1-90)*v,232+(y1-232)*v,1,2)}const dead=t>off;if(dead)stQ('#3a3560',x,y,1,1);else{stQ(off-t<.3&&(t*14&1)?'#3a3560':'#ffffff',x-.5,y-.5,2,2);if(u>=1)stQ('#00e5ff',x-2,y,1,1),stQ('#00e5ff',x+2,y,1,1)}}},
 undici(t){stDisc(140,62,17,'#d9773a','#5a2a18',.1);stRidge(214,'#1a1030',9);const on=t>1.3&&!(t<1.7&&(t*16&1));if(on){for(let i=0;i<46;i++)if((i&1)||i<18)stQ(i<18?'#0f5a78':'#0c3350',100+i*1.7,195-i*.16,2,3+i*.34)}stRover(78,214+(on?Math.sin(t*9)*.5:0),on,1.3);stRidge(222,'#0d0820',4)},
 occhio(t){for(let i=0;i<5;i++)stDisc(26+i*32,206-i*22,[9,8,10,9,11][i],STP[i],'#14102a',.1);const o=Math.max(0,Math.min(1,(t-1.4)/.9)),X=120,Y=58;stStar(X,Y,38+Math.sin(t*2.2)*2+o*8,'#ffc09a',7);stStar(X,Y,15,'#ffffff',5);
   if(o>0){const w=19,h=10*o;for(let i=-w;i<=w;i++){const k=h*(1-(i*i)/(w*w));stQ('#fff4e0',X+i,Y-k,1,Math.max(1,k*2))}if(o>.4){const px=X-6*Math.min(1,Math.max(0,t-2.6)),py=Y+2.5*Math.min(1,Math.max(0,t-2.6));stQ('#ff7a2a',px-4,py-5,8,10);stQ('#ff7a2a',px-5,py-3,10,6);stQ('#0b0818',px-1,py-5,3,10)}}},
 mare(t){stSea(150,t);const u=Math.min(1,t/3.2),y=64+100*u*u,k=1-Math.max(0,(t-3)/2.4);if(k>0){stStar(90,Math.min(y,152),Math.min(70,20+t*22)*k,'#37e0ff',9);stStar(90,Math.min(y,152),Math.min(34,10+t*10)*k,'#ffffff',7)}
   if(t>3)for(let j=0;j<3;j++){const q=(t-3-j*.5);if(q>0&&q<3.4){const w=q*34;stQ(q<1.6?'#9fefff':'#5a3ac0',90-w,156+j*6+q*5,w*.7,1);stQ(q<1.6?'#9fefff':'#5a3ac0',90+w*.3,156+j*6+q*5,w*.7,1)}}},
 pianeti(t){const P=[[34,190,15],[70,126,13],[112,176,17],[146,112,14],[90,62,20]];P.forEach((p,i)=>{const a=t-1.5-i*.8;if(a<0)stDisc(p[0],p[1],p[2],'#2a2740','#14102a',.1);else{if(a<.5)stStar(p[0],p[1],p[2]*2.4*(1-a*1.4),'#ffffff',5);stDisc(p[0],p[1],p[2],a<.12?'#ffffff':STP[i],'#1c1636',.1);if(a>.5)for(let k=0;k<3;k++){const v=(t*.35+k/3+i*.2)%1;stQ('#c4aaff',p[0]+Math.sin(k*2+i+v*3)*6,p[1]-p[2]-v*20,1,1)}}})},
 ritorno(t){stHome(t,1);for(let i=0;i<34;i++){const v=(t*.16+i/34)%1;if(t*.5<1-v)continue;stQ(i%3?'#c4aaff':'#ffffff',150-60*v*v-Math.sin(v*5+i)*3,10+160*v,1,2)}},
 resta(t){stSea(176,t*.7);stRidge(206,'#140c2c',9);for(let i=0;i<40;i++){const v=(t*.09+i/40)%1;stQ(i%4?'#8a68ec':'#f8f0ff',70+Math.sin(v*7+i*.9)*3*(1-v)+60*v*v,176-170*v,1,v<.5?2:1)}STP.forEach((c,i)=>stDisc(20+i*35,[40,26,48,30,44][i],[4,3,5,4,5][i],c,'#14102a',.1));const b=Math.sin(t*1.3)>-.86;stRover(70,207,b,.8);stRidge(212,'#0a0618',4)}};
const STB={casa:['#05040e','#14122e'],dieci:['#05040e','#14122e'],undici:['#07050f','#3a1a2a'],occhio:['#05040e','#1c1240'],mare:['#05040e','#241258'],pianeti:['#05040e','#1a1236'],ritorno:['#05040e','#1a1636'],resta:['#05040e','#2a1a5a']};
function stDraw(){const id=STL[STO.k][STO.i][0];STO.x.drawImage(stBack(id,STB[id][0],STB[id][1],id==='resta'?40:90),0,0);STD[id](window.__stT!=null?window.__stT:STO.t)}
function stLine(){const l=STL[STO.k][STO.i],el=ui('stoL');let h='',d=.25;for(const w of $t(l[1],l[2]).split(' ')){h+='<span class="w">';for(const ch of w){d+=.026;h+=`<i style="animation-delay:${d.toFixed(2)}s">${ch}</i>`}h+='</span> ';d+=/[.,]$/.test(w)?.22:.03}el.className='';el.innerHTML=h;STO.ty=d+.2;STO.t=0;ui('stoN').textContent=(STO.i+1)+'/'+STL[STO.k].length}
function stLoop(now){if(!STO.on)return;STO.raf=requestAnimationFrame(stLoop);const d=(now-STO.L)/1000;if(d<.048)return;STO.L=now;STO.t+=Math.min(.1,d);stDraw();const r=STO.t>STO.ty;if(r!==STO.rd){STO.rd=r;ui('sto').classList.toggle('rd',r)}}
function stoPlay(k,end){if(STO.on)return;const c=ui('stoC');c.width=STO.W;c.height=STO.H;STO.x=c.getContext('2d');STO.on=1;STO.k=k;STO.i=0;STO.end=end||null;STO.L=0;STO.rd=null;ui('stoS').textContent=$t('SALTA','SKIP');ui('sto').hidden=false;stLine();STO.raf=requestAnimationFrame(stLoop)}
function stoEnd(){if(!STO.on)return;STO.on=0;cancelAnimationFrame(STO.raf);STO.bg={};SV.sto=(SV.sto|0)|(STO.k+1);save();ui('sto').hidden=true;const f=STO.end;STO.end=null;f&&f()}
/* un tocco mentre la frase si scrive la mostra intera, poi passa alla successiva */
function stTap(){if(!STO.on)return;if(STO.t<STO.ty){STO.ty=0;ui('stoL').className='all';return}SND.ui();if(++STO.i>=STL[STO.k].length)stoEnd();else stLine()}
ui('sto').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();audio();if(e.target.closest('#stoS')){SND.ui();stoEnd()}else stTap()});
addEventListener('keydown',e=>{if(STO.on&&(e.key===' '||e.key==='Enter'||e.key==='Escape')){e.stopImmediatePropagation();e.preventDefault();e.key==='Escape'?stoEnd():stTap()}},true);
for(const b of document.querySelectorAll('[data-sto]'))b.addEventListener('click',()=>{audio();SND.ui();stoPlay(+b.dataset.sto)});
/* prima volta: dopo il tocco sul titolo (inizio) e sopra il resoconto della corsa vinta contro la stella ascesa (finale) */
const stoAuto=k=>{if(!((SV.sto|0)&(k+1))&&(!navigator.webdriver||window.__sto))stoPlay(k)};

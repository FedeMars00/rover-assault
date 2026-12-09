import re
p='/home/claude/tools/es_cur.js';s=open(p).read()
NEW={
'bullone':"""mk(){const g=new THREE.Group(),sh=new THREE.Group();g.add(sh);
   P('cyl6',MS(0x2b2522),.2,.55,.2,0,0,0,sh).rotation.x=Math.PI/2;P('cyl6',MS(0x1c1714),.42,.16,.42,0,0,-.3,sh).rotation.x=Math.PI/2;
   P('cyl6',GL(0xff6a00),.22,.18,.22,0,0,.25,sh).rotation.x=Math.PI/2;P('cyl',GL(0xffe23a),.25,.06,.25,0,0,0,sh).rotation.x=Math.PI/2;
   g.userData.h=P('ico',ADK(0xff6a00,.4),.42,.42,.7,0,0,.1,g);g.userData.sp=sh;return g}""",
'tracciante':"""mk(){const g=new THREE.Group();P('box',GL(0xffe8a0),.08,.08,.5,0,0,.05,g);P('box',MS(0x2b2522),.13,.13,.2,0,0,-.3,g);g.userData.h=P('box',ADK(0xffb000,.35),.15,.15,.95,0,0,-.1,g);return g}""",
'colata':"""mk(){const g=new THREE.Group();P('dode',MS(0x2a1a17),.55,.47,.55,0,0,0,g);P('ico',GL(0xff6a00),.4,.4,.4,.07,.09,.06,g);P('ico',GL(0xffb000),.22,.22,.22,-.11,-.05,.13,g);esRim(g,.72);g.userData.h=P('ico',ADK(0xff6a00,.35),.75,.75,.75,0,0,0,g);return g}""",
'zanna':"""mk(){const g=new THREE.Group();const c=P('cone',GL(0xffffff),.22,.8,.22,0,0,.2,g);c.rotation.x=Math.PI/2;const c2=P('cone',MS(0x2a4a7a),.3,.5,.3,0,0,-.42,g);c2.rotation.x=-Math.PI/2;
   P('cyl',GL(0x9ff3ff),.3,.06,.3,0,0,-.18,g).rotation.x=Math.PI/2;g.userData.h=P('oct',ADK(0x9ff3ff,.3),.3,.3,1,0,0,0,g);return g}""",
'fiocco':"""mk(){const g=new THREE.Group(),f=new THREE.Group();g.add(f);for(let i=0;i<3;i++){P('box',MS(0x1e3a66),.15,.78,.05,0,0,-.04,f).rotation.z=i*Math.PI/3;P('box',GL(0xffffff),.08,.7,.07,0,0,0,f).rotation.z=i*Math.PI/3}
   for(let i=0;i<6;i++){const a=i*Math.PI/3;P('oct',GL(0x9ff3ff),.14,.14,.1,Math.sin(a)*.35,Math.cos(a)*.35,.02,f)}P('ico',MS(0x2a4a7a),.26,.26,.16,0,0,.02,f);P('ico',GL(0xdff6ff),.12,.12,.1,0,0,.08,f);
   g.userData.h=P('ico',ADK(0x9ff3ff,.3),.7,.7,.2,0,0,0,g);g.userData.f=f;return g}""",
'scheggia':"""mk(){const g=new THREE.Group();P('oct',GL(0xdff6ff),.18,.18,.36,0,0,.05,g);P('oct',MS(0x2a4a7a),.22,.22,.2,0,0,-.14,g);g.userData.h=P('oct',ADK(0x9ff3ff,.3),.3,.3,.55,0,0,0,g);return g}""",
'aurora':"""mk(){const g=new THREE.Group(),r=[];for(let i=0;i<5;i++){const x=(i-2)*.6,b=new THREE.Group();b.position.x=x;g.add(b);
    P('box',GLm(i%2?0x35e08a:0x8a5cff),.46,1.5,.05,0,0,0,b);P('box',GL(0xffffff),.1,1.5,.07,.12,0,0,b);P('box',GL(0xdff6ff),.52,.1,.08,0,.8,0,b);r.push(b)}
   P('box',MS(0x1e3a66),3.1,.1,.12,0,-.8,0,g);g.userData.r=r;g.userData.h=P('box',ADK(0x7dffb0,.3),3,.08,.3,0,-.72,0,g);return g}""",
'seme':"""mk(){const g=new THREE.Group();P('sph',MS(0x7a4a1a),.46,.38,.54,0,0,0,g);for(let i=0;i<3;i++){P('box',GL(0xd8ff3c),.48,.05,.08,0,.02,(i-1)*.16,g)}
   P('cone',MS(0x4a6a30),.16,.2,.16,0,.2,-.18,g).rotation.x=-.6;esRim(g,.62);g.userData.h=P('ico',ADK(0x8ad62a,.35),.58,.58,.58,0,0,0,g);return g}""",
'aculeo':"""mk(){const g=new THREE.Group();P('oct',GL(0xff3cac),.08,.08,.5,0,0,0,g);P('cone',GL(0xffffff),.08,.16,.08,0,0,.3,g).rotation.x=Math.PI/2;P('oct',MS(0x2a3a20),.11,.11,.16,0,0,-.22,g);g.userData.h=P('oct',ADK(0xff3cac,.35),.14,.14,.6,0,0,0,g);return g}""",
'bolla':"""mk(){const g=new THREE.Group();P('sph',GL(0xd8ff3c),.32,.32,.32,0,0,0,g);esRim(g,.56);g.userData.h=P('sph',ADK(0x8ad62a,.45),.58,.58,.58,0,0,0,g);
   const b=g.userData.b=[];for(let i=0;i<3;i++)b.push(P('sph',GL(0xffffff),.08,.08,.08,0,0,0,g));return g}""",
'linfa':"""mk(){const g=new THREE.Group();P('sph',GL(0xd8ff3c),.32,.32,.38,0,0,0,g);P('sph',MS(0x5a6a10),.3,.2,.34,0,-.08,0,g);P('sph',GL(0xffffff),.1,.1,.1,.07,.09,.1,g);esRim(g,.5);g.userData.h=P('sph',ADK(0xff3cac,.3),.5,.5,.58,0,0,0,g);return g}""",
'masso':"""mk(){const g=new THREE.Group(),r=new THREE.Group();g.add(r);P('dode',MS(0x2a1a17),.9,.86,.9,0,0,0,r);P('box',GL(0xff6a00),.94,.06,.08,0,0,0,r);P('box',GL(0xff6a00),.08,.06,.94,0,.1,0,r).rotation.y=.6;P('ico',GL(0xffb000),.2,.2,.2,.3,.25,.2,r);
   g.userData.h=P('ico',ADK(0xff6a00,.3),1,1,1,0,0,0,g);g.userData.r=r;return g}""",
'lapillo':"""mk(){const g=new THREE.Group();P('dode',GL(0xff6a00),.38,.38,.38,0,0,0,g);P('ico',GL(0xfff07a),.2,.2,.2,0,0,.05,g);P('dode',MS(0x2a1a17),.26,.26,.26,-.12,.1,-.1,g);esRim(g,.56);g.userData.h=P('ico',ADK(0xff6a00,.35),.68,.68,.68,0,0,0,g);return g}""",
'cenere':"""mk(){const g=new THREE.Group();P('dode',MS(0x4a3a3a),.52,.52,.52,0,0,0,g);P('ico',GL(0xff6a00),.13,.13,.13,.19,.1,.13,g);P('ico',GL(0xffb000),.11,.11,.11,-.16,-.12,.15,g);esRim(g,.66);g.userData.h=P('ico',ADK(0xff6a00,.25),.55,.55,.55,0,0,0,g);return g}""",
'meteora':"""mk(){const g=new THREE.Group();P('dode',MS(0x2a1a17),1,.95,1,0,0,0,g);P('box',GL(0xff6a00),1.04,.08,.1,0,0,0,g);P('box',GL(0xff6a00),.1,.08,1.04,0,.12,0,g).rotation.y=.8;P('ico',GL(0xfff07a),.3,.3,.3,.25,.3,.25,g);esRim(g,1.25);
   g.userData.h=P('ico',ADK(0xff6a00,.3),1.35,1.35,1.35,0,0,0,g);return g}""",
'gravita':"""mk(){const g=new THREE.Group();P('sph',MS(0x100620),.52,.52,.52,0,0,0,g);P('ico',GL(0xff7ae0),.14,.14,.14,0,0,.2,g);const a=P('tor',GL(0xa020ff),1.05,1.05,1.05,0,0,0,g),b=P('tor',GL(0xff7ae0),.8,.8,.8,0,0,0,g);a.rotation.x=1.2;b.rotation.y=1.1;
   g.userData.a=a;g.userData.b=b;g.userData.h=P('ico',ADK(0xa020ff,.35),.85,.85,.85,0,0,0,g);return g}""",
'rifrazione':"""mk(){const g=new THREE.Group();P('oct',GL(0xff7ae0),.22,.22,.5,0,0,.04,g);P('oct',GL(0xffffff),.09,.09,.32,0,0,.1,g);P('oct',MS(0x2a0a5a),.24,.24,.18,0,0,-.2,g);g.userData.h=P('oct',ADK(0xff7ae0,.32),.36,.36,.8,0,0,0,g);return g}""",
'ombra':"""mk(){const g=new THREE.Group();P('sph',MS(0x100620),.48,.48,.48,0,0,0,g);for(let i=0;i<4;i++){const a=i*1.57;P('cone',GL(0xa020ff),.13,.34,.13,Math.sin(a)*.25,0,Math.cos(a)*.25,g).rotation.set(Math.cos(a)*1.57,0,-Math.sin(a)*1.57)}
   const r=P('tor',GL(0xff7ae0),.8,.8,.8,0,0,0,g);r.rotation.x=Math.PI/2;g.userData.h=P('ico',ADK(0xa020ff,.35),.72,.72,.72,0,0,0,g);return g}""",
'lamento':"""mk(){const g=new THREE.Group(),c=new THREE.Group();g.add(c);P('sph',GL(0xffd0f4),.36,.36,.36,0,.04,0,c);P('sph',BLKM(),.09,.11,.06,-.075,.08,.16,c);P('sph',BLKM(),.09,.11,.06,.075,.08,.16,c);
   const t=P('cone',ADK(0xff7ae0,.5),.3,.6,.3,0,0,-.38,g);t.rotation.x=-Math.PI/2;g.userData.h=P('sph',ADK(0xff00d8,.3),.52,.52,.6,0,0,0,g);g.userData.c=c;return g}""",
'pungiglione':"""mk(){const g=new THREE.Group();P('cone',GL(0xffb000),.17,.42,.17,0,0,.12,g).rotation.x=Math.PI/2;P('cyl',MS(0x2b2522),.15,.36,.15,0,0,-.2,g).rotation.x=Math.PI/2;P('sph',GL(0x8ad62a),.13,.13,.13,0,0,.36,g);g.userData.h=P('oct',ADK(0xff6a00,.3),.3,.3,.75,0,0,0,g);return g}""",
'grandine':"""mk(){const g=new THREE.Group();P('oct',MS(0x9fc8e8),.38,.32,.38,0,0,0,g);P('ico',GL(0xffffff),.18,.18,.18,.08,.08,.08,g);esRim(g,.5);g.userData.h=P('ico',ADK(0x9ff3ff,.3),.55,.55,.55,0,0,0,g);return g}""",
'sporamadre':"""mk(){const g=new THREE.Group();P('sph',GL(0xff3cac),.34,.34,.34,0,0,0,g);for(let i=0;i<4;i++){const a=i*1.57;P('sph',GL(0xd8ff3c),.1,.1,.1,Math.sin(a)*.15,Math.cos(a)*.15,.1,g)}esRim(g,.52);g.userData.h=P('sph',ADK(0xff3cac,.3),.55,.55,.55,0,0,0,g);return g}""",
'fuocodrago':"""mk(){const g=new THREE.Group();P('sph',GL(0xfff07a),.3,.3,.3,0,0,0,g);P('ico',GL(0xff6a00),.46,.46,.46,0,0,-.05,g);esRim(g,.6);g.userData.h=P('ico',ADK(0xff6a00,.4),.8,.8,1,0,0,-.1,g);return g}""",
'frammento':"""mk(){const g=new THREE.Group();P('oct',MS(0x2a0a5a),.26,.26,.52,0,0,0,g);P('oct',GL(0xff00d8),.11,.11,.58,0,0,0,g);g.userData.h=P('oct',ADK(0xa020ff,.3),.38,.38,.8,0,0,0,g);return g}""",
}
for k,new in NEW.items():
    m=re.search(r"\n %s:\{"%k,s);assert m,k
    i=s.index('mk(){',m.end());j=s.index('return g}',i)+len('return g}')
    s=s[:i]+new+s[j:]
# helpers before ES
a="const ES={"
s=s.replace(a,"""/* alone additivo attenuato (niente macchie di bagliore) e anello scuro di contorno: il colpo si legge su ogni suolo */
const ADK=(c,k)=>ADDM(new THREE.Color(c).multiplyScalar(k).getHex());
function esRim(g,sc){if(!GEO.erim){GEO.erim=new THREE.TorusGeometry(.5,.13,4,14);GEO.erim.rotateX(Math.PI/2)}const r=new THREE.Mesh(GEO.erim,BLKM());r.scale.setScalar(sc);g.add(r);return r}
"""+a,1)
# smaller launch/hit flashes
rep=[("fx.flash(mx,my,mz,0xff9a2f,1.6,.14);fx.smoke(mx,my,mz,0x4a4d55,3,.5);fx.spark(mx,my,mz,0xffb000,6,4);SND.es('bullone'","fx.flash(mx,my,mz,0xff9a2f,1,.12);fx.smoke(mx,my,mz,0x4a4d55,3,.5);fx.spark(mx,my,mz,0xffb000,6,4);SND.es('bullone'"),
 ("fx.flash(ox,my,oz,0xffe23a,1,.08)","fx.flash(ox,my,oz,0xffe23a,.6,.06)"),
 ("fx.flash(e.x,my,e.z+.3,0xff6a00,1.4,.15)","fx.flash(e.x,my,e.z+.3,0xff6a00,.9,.12)"),
 ("fx.flash(mx,my,mz,0x9ff3ff,1.3,.12)","fx.flash(mx,my,mz,0x9ff3ff,.8,.1)"),
 ("fx.flash(mx,my,mz,0xdff6ff,1.4,.14)","fx.flash(mx,my,mz,0xdff6ff,.8,.1)"),
 ("fx.flash(e.x,my,e.z,0x9ff3ff,2,.25)","fx.flash(e.x,my,e.z,0x9ff3ff,1.1,.2)"),
 ("fx.flash(mx,my,mz,0x8ad62a,1.3,.14)","fx.flash(mx,my,mz,0x8ad62a,.8,.12)"),
 ("fx.flash(e.x,my,e.z+.3,0xd8ff3c,1.3,.15)","fx.flash(e.x,my,e.z+.3,0xd8ff3c,.8,.12)"),
 ("fx.flash(mx,my,mz,0xd8ff3c,1.2,.15)","fx.flash(mx,my,mz,0xd8ff3c,.8,.12)"),
 ("fx.flash(mx,my,mz,0xff6a00,1.8,.18)","fx.flash(mx,my,mz,0xff6a00,1.1,.15)"),
 ("fx.flash(e.x,my,e.z+.7,0xff9a2f,2,.18)","fx.flash(e.x,my,e.z+.7,0xff9a2f,1.2,.15)"),
 ("fx.flash(mx,my,mz,0xff7ae0,1.4,.14)","fx.flash(mx,my,mz,0xff7ae0,.8,.12)"),
 ("fx.flash(s.x,s.y,s.z,0xffffff,1.8,.16);fx.spark(s.x,s.y,s.z,0x9ff3ff,10,5,{scroll:0})","fx.flash(s.x,s.y,s.z,0xffffff,1.1,.12);fx.spark(s.x,s.y,s.z,0x9ff3ff,10,5,{scroll:0})"),
 ("fx.flash(R.x,.9,0,0xffffff,2.2,.2)","fx.flash(R.x,.9,0,0xffffff,1.5,.18)"),
 ("fx.flash(s.x,.8,0,0xa020ff,2,.2)","fx.flash(s.x,.8,0,0xa020ff,1.4,.18)"),
 ("fx.flash(s.x,s.y,s.z,0xffffff,1.4,.12);fx.spark(s.x,s.y,s.z,0xff7ae0,6,4,{scroll:0})","fx.flash(s.x,s.y,s.z,0xffffff,.9,.1);fx.spark(s.x,s.y,s.z,0xff7ae0,6,4,{scroll:0})"),
]
for a,b in rep:
    assert s.count(a)==1,a[:60]
    s=s.replace(a,b)
open(p,'w').write(s)

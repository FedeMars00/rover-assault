# foglio dei modelli dei bordi visti dalla strada: python3 tools/rev/modelli.py out.jpg nome,nome,... [colonne]
import sys,re,asyncio,os
from playwright.async_api import async_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');out=sys.argv[1];N=sys.argv[2].split(',');C=int(sys.argv[3]) if len(sys.argv)>3 else 5
g=open(R+'/game.js').read();dec=re.search(r'const WMB=new Map\(\);\nfunction wmPart.*?\n(?=/\*)',g,re.S).group(0);mv=re.search(r'const WMV=\{.*?\};',g).group(0)
data=open(R+'/src/src_worlds.js').read().split('//@@DATA')[1].split('//@@CODE')[0]
html='<body style="margin:0;background:#111"><script>'+open(R+'/three.min.js').read()+'</script><script>'+data+dec+mv+'''
const N=%s,C=%d,W=360,H=330,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W*C,H*Math.ceil(N.length/C));document.body.appendChild(r.domElement);r.setScissorTest(true);
N.forEach((n,i)=>{const s=new THREE.Scene(),p=WMP[n];s.background=new THREE.Color({R:0x3a1c0c,M:0x31465c,P:0x12280e,F:0x1c0c0a,A:0x160c2c}[p]);s.add(new THREE.HemisphereLight(0xffffff,0x665544,1.5));const l=new THREE.DirectionalLight(0xffffff,2.4);l.position.set(-6,12,8);s.add(l);
 const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}),b=new THREE.MeshBasicMaterial({vertexColors:true});g.rotation.y=.5;s.add(g);
 for(const q of['base','mov']){const o=new THREE.Group();if(q==='mov'&&WMV[n])o.position.set(...WMV[n]);for(const [e,k] of[['',m],['_g',b]]){const z=WMD[n][q+e]&&wmPart(n,q+e,e?1:0);if(z)o.add(new THREE.Mesh(z,k))}g.add(o)}
 const bx=new THREE.Box3().setFromObject(g),c=bx.getCenter(new THREE.Vector3()),d=bx.getSize(new THREE.Vector3()).length();bx.min.y>-1&&(()=>{const f=new THREE.Mesh(new THREE.CircleGeometry(40,24).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:{R:0x8e562e,M:0xe8f0f8,P:0x3f7a30,F:0x3a2a26,A:0x2a1a58}[p]}));s.add(f)})();
 const cam=new THREE.PerspectiveCamera(32,W/H,.1,200);cam.position.set(c.x-d*.85,c.y+d*.3,c.z+d*1.35);cam.lookAt(c);const x=(i%%C)*W,y=H*(Math.ceil(N.length/C)-1-Math.floor(i/C));r.setViewport(x,y,W,H);r.setScissor(x,y,W,H);r.render(s,cam)});document.title='ok'</script>'''%(str(N),C)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=await b.new_page(viewport={'width':360*C,'height':330*-(-len(N)//C)});pg.on('pageerror',lambda e:print('ERR',e));open('/tmp/mod.html','w').write(html);await pg.goto('file:///tmp/mod.html');await pg.wait_for_timeout(800);await pg.screenshot(path=out,type='jpeg',quality=88);await b.close()
asyncio.run(main())

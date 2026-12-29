"""dopo molte morti nessuna istanza deve avere sulla scheda grafica uno stato di dissolvenza residuo: atteso bad 0"""
import asyncio,sys,os,json
os.environ.setdefault('REPO','/home/claude/dev');os.environ['INIT']=('window.__fk="'+os.environ['FK']+'";' if os.environ.get('FK') else '')+"let _s=4242;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};";os.environ.setdefault('DPR','1.5');sys.path.insert(0,'/home/claude/tools')
from h import *
A=sys.argv[1:]+['blaster','0','10','8'][len(sys.argv)-1:];W,PL,LV,F=A[0],int(A[1]),int(A[2]),int(float(A[3])*60)
PREP="""([pl,w,l])=>{const c=__cg;window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl(w,l);if(window.__fk)c.fk(w,+window.__fk[0],+window.__fk[1]);window.__hold=1;c.passo(170);c.killAll();c.passo(1);c.passo(60)}"""
X=[-3.2,-1.6,0,1.6,3.2]
def onde():
    o=[]
    for t in range(0,F,72):
        n=t//72;P=[[(2,'corazzato',0),(1,'sciame',-2),(3,'sciame',-3),(0,'sciame',-6)],[(1,'sciame',0),(2,'sciame',-1.5),(3,'corazzato',-4),(2,'sciame',-7)],[(3,'corazzato',0),(2,'sciame',-2),(4,'sciame',-3),(1,'torretta',-8)],[(2,'sciame',0),(2,'sciame',-2.5),(2,'corazzato',-6),(1,'sciame',-3),(3,'sciame',-4)]][n%4]
        for c,ty,z in P:o.append((t,ty,X[c],-19+z))
    return o
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(700);await ev(PREP,[PL,W,LV])
    r=await ev("""O=>{const P=WebGL2RenderingContext.prototype,up=[];let i=0,bad=0,ds=0,mx=0,liveHid=0;const sc=__cg.scn();
      for(let f=0;f<480;f++){while(i<O.length&&O[i][0]<=f){const[,t,x,z]=O[i++];__cg.spawn(t,x,z,{hp:40})}
       const im=[];sc.traverse(o=>{if(o.isInstancedMesh&&o.geometry.attributes.iDa)im.push(o)});const v=im.map(o=>o.geometry.attributes.iDa.version);__cg.passo(1);
       im.forEach((o,k)=>{const a=o.geometry.attributes.iDa,g=o.__g||(o.__g=new Float32Array(a.array.length));if(a.version!==v[k])g.set(a.array);for(let n=0;n<o.count;n++){if(a.array[n*4+3])ds++;if(g[n*4+3]!==a.array[n*4+3])bad++}})}
      return{bad,ds}}""",onde())
    print(r,er[:3]);await b.close()
asyncio.run(main())

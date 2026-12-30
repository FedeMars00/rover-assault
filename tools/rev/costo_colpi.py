"""tempo e chiamate di disegno per fotogramma con un'arma: python3 costo_colpi.py arma pianeta livello secondi (REPO per confrontare due versioni)"""
import asyncio,sys,os,json
os.environ.setdefault('REPO','/home/claude/dev');os.environ['INIT']=('window.__it="'+os.environ['IT']+'";' if os.environ.get('IT') else '')+('window.__fk="'+os.environ['FK']+'";' if os.environ.get('FK') else '')+"let _s=4242;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};";os.environ.setdefault('DPR','1.5');sys.path.insert(0,'/home/claude/tools')
from h import *
A=sys.argv[1:]+['blaster','0','10','8'][len(sys.argv)-1:];W,PL,LV,F=A[0],int(A[1]),int(A[2]),int(float(A[3])*60)
PREP="""([pl,w,l])=>{const c=__cg;window.__god=1;window.__noev=1;c.setPl(pl);c.rgStart();c.rgPlayNow();c.ptSet([{k:'strada',z:0,n:0},{k:'boss',z:3,n:8}],0);c.rgPlayNow();window.__nosp=1;c.setLvl(w,l);if(window.__fk)c.fk(w,+window.__fk[0],+window.__fk[1]);if(window.__it){c.rg.it.length=0;c.rgGive(...window.__it.split(','))}window.__hold=1;c.passo(170);c.killAll();c.passo(1);c.passo(60)}"""
X=[-3.2,-1.6,0,1.6,3.2]
def onde():
    o=[]
    for t in range(0,F,72):
        n=t//72;P=[[(2,'corazzato',0),(1,'sciame',-2),(3,'sciame',-3),(0,'sciame',-6)],[(1,'sciame',0),(2,'sciame',-1.5),(3,'corazzato',-4),(2,'sciame',-7)],[(3,'corazzato',0),(2,'sciame',-2),(4,'sciame',-3),(1,'torretta',-8)],[(2,'sciame',0),(2,'sciame',-2.5),(2,'corazzato',-6),(1,'sciame',-3),(3,'sciame',-4)]][n%4]
        for c,ty,z in P:o.append((t,ty,X[c],-19+z))
    return o
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);ev=pg.evaluate;er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));await pg.wait_for_timeout(700)
    await ev(PREP,[PL,W,LV])
    r=await ev("""([O,F])=>{const P=WebGL2RenderingContext.prototype;let n=0,gl=null;for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const f=P[k];P[k]=function(...a){n++;gl=this;return f.apply(this,a)}}
      const T=[],J=[],N=[],px=new Uint8Array(4);let i=0;
      for(let f=0;f<F;f++){while(i<O.length&&O[i][0]<=f){const[,t,x,z]=O[i++];__cg.spawn(t,x,z,{hp:t==='sciame'?48:t==='corazzato'?150:110})}
        n=0;const a=performance.now();__cg.passo(1);const c=performance.now();if(gl)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const e=performance.now();T.push(e-a);J.push(c-a);N.push(n)}
      const q=(A,p)=>{const s=[...A].sort((x,y)=>x-y);return+s[Math.floor((s.length-1)*p)].toFixed(2)};const d=gl.getExtension('WEBGL_debug_renderer_info');
      return{tot50:q(T,.5),tot95:q(T,.95),js50:q(J,.5),js95:q(J,.95),dis50:q(N,.5),disMax:q(N,1),gpu:d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):'?'}}""",[onde(),F])
    print(W,json.dumps(r),er[:2],flush=True);await b.close()
asyncio.run(main())

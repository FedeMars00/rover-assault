# copia definitiva (REPO=/home/claude/rel, senza flag DEV): giocatore nuovo e giocatore che arriva dalla 1.1.40
import asyncio,sys,json
sys.path.insert(0,'/home/claude/tools')
from h import *
OLD=dict(coins=5400,earned=9000,weapons=dict(blaster=dict(lvl=10,xp=0,cond=80),drone=dict(lvl=6,xp=0,cond=50)),sel='drone',armors=dict(telaio=0,brina=2),worn='brina',gadgets={},bx={},planets=4,planet=2,kills=900,best={'0':12,'1':5},runSpeeds={},muted=False,mus=False,musV=1,sfx=True,fx=True,eco=True,keys={},vis='retino',lang='en',tut=2,mvol=.3)
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p,390,693);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));ev=lambda s,a=None:pg.evaluate(s,a)
    g="()=>{const s=JSON.parse(localStorage.getItem('cingolo_save_v1')||'{}');return JSON.stringify({ver:__cg.ver||null,rgl:s.rgl,pianeti:s.planets,ess:s.coins,nu:s.nu||0,armi:Object.keys(s.weapons||{}),arm:Object.keys(s.armors||{}),best:s.best,lang:s.lang,mus:s.mus,eco:s.eco,mvol:s.mvol,copia:!!localStorage.getItem('cingolo_save_v1_pre_roguelite')})}"
    await pg.wait_for_timeout(2000);await pg.screenshot(path='/tmp/rel0.png');print('titolo',await ev("()=>document.body.innerText.match(/v?2\\.0\\.0[^\\n]*/)?.[0]||''"))
    await ev("()=>localStorage.clear()");await pg.reload();await pg.wait_for_timeout(2500);print('nuovo',await ev(g))
    await pg.mouse.click(195,400);await pg.wait_for_timeout(9000);await pg.screenshot(path='/tmp/rel1.png');print('primo tocco',await ev("()=>__cg.s"),await ev(g))
    await ev("(o)=>{localStorage.clear();localStorage.setItem('cingolo_save_v1',JSON.stringify(o));window.onbeforeunload=null;const f=Storage.prototype.setItem;Storage.prototype.setItem=function(){}}",OLD);await pg.reload();await pg.wait_for_timeout(2500);print('dalla 1.1.40',await ev(g))
    await ev("()=>{const s=JSON.parse(localStorage.getItem('cingolo_save_v1'));s.nu=33;localStorage.setItem('cingolo_save_v1',JSON.stringify(s));Storage.prototype.setItem=function(){}}");await pg.reload();await pg.wait_for_timeout(2500);print('riapertura',await ev(g))
    await pg.mouse.click(195,400);await pg.wait_for_timeout(3500);await pg.screenshot(path='/tmp/rel2.png');print('errori',errs);await b.close()
asyncio.run(main())

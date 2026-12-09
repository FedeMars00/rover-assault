import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    await pg.goto('file:///home/claude/lab/index.html');await pg.wait_for_timeout(1200)
    E=lambda s:pg.evaluate(s)
    st="()=>{const L=SND._lab();return {bar:L.M.bar,step:L.M.step,sec:L.M.sec,t:+L.now().toFixed(2),btn:document.getElementById('bPlay').textContent,seen:Object.keys(L.seen).length}}"
    await pg.click('#bPlay');await pg.wait_for_timeout(1500);a=await E(st)
    await pg.click('#bPlay');await pg.wait_for_timeout(1200);b1=await E(st);await pg.wait_for_timeout(800);b2=await E(st)
    print('play',a,'\npausa',b1,b2,'ferma?',b1['t']==b2['t'] and b1['bar']==b2['bar'] and b1['step']==b2['step'])
    await pg.click('#bPlay');await pg.wait_for_timeout(1000);c=await E(st);print('ripresa',c)
    await pg.click('#bStop');await pg.wait_for_timeout(600);d=await E(st);await pg.wait_for_timeout(600);d2=await E(st);print('stop',d,d2)
    # each theme/mode
    for t in range(7):
      await pg.click(f'[data-t="{t}"]');await pg.wait_for_timeout(100)
      ms=['shop'] if t==5 else (['menu'] if t==6 else ['run','arena'])
      for m in ms:
        await pg.click(f'[data-m="{m}"]');await pg.click('#bPlay') if not await E("()=>SND._lab().M.sec!=='none'") else None
        await pg.wait_for_timeout(900);r=await E("()=>[SND._lab().M.sec,SND._lab().M.planet,document.getElementById('pCh').textContent,document.querySelectorAll('#mx .ch').length,document.querySelectorAll('#mx .led.on').length,document.getElementById('err').textContent]")
        print(t,m,r)
    # mixer: mute an instrument on Pyros corsa, check mix stored and applied
    await pg.click('[data-t="3"]');await pg.click('[data-m="run"]');await pg.wait_for_timeout(500)
    n=await E("()=>document.querySelector('#mx .ch').dataset.n");await pg.click('#mx .ch .btn.m');await pg.wait_for_timeout(100)
    await pg.fill('#mx .ch:nth-child(2) input[type=range]','150') if False else None
    await E("()=>{const r=document.querySelectorAll('#mx .ch input')[1];r.value=150;r.dispatchEvent(new Event('input',{bubbles:true}))}")
    print('mix',await E("()=>JSON.stringify(SND._lab().SONGS[3].mix)"),n)
    await pg.click('[data-m="arena"]');await pg.wait_for_timeout(300);print('bmix title',await E("()=>document.getElementById('mxT').textContent+' '+JSON.stringify(SND._lab().SONGS[3].bmix)"))
    # loop section B
    await pg.click('[data-m="run"]');await pg.wait_for_timeout(200);await pg.click('[data-l="B"]');await pg.wait_for_timeout(400);print('loop',await E("()=>SND._lab().M.bar"))
    # code error
    await pg.click('[data-tab=play]');await pg.fill('#ta','function(a,b,s){ this.nope.x }');await pg.wait_for_timeout(1200);print('err',await E("()=>document.getElementById('err').textContent+' | '+document.getElementById('chk').innerText"))
    await pg.click('#bReset');await pg.wait_for_timeout(300)
    # melody edit and length check
    await pg.click('[data-tab=lead]');await pg.fill('#ta','C5/4 D5/4');await pg.wait_for_timeout(300);print('chk',await E("()=>document.getElementById('chk').innerText"))
    # keyboard insert
    await pg.check('#kIns2');await pg.click('#kb .w');await pg.wait_for_timeout(200);print('kb',await E("()=>document.getElementById('ta').value"))
    await pg.click('#chPlay')
    # export
    await pg.click('#bExp');await pg.wait_for_timeout(200)
    print(await E("()=>document.getElementById('expT').textContent.slice(0,400)"))
    await pg.select_option('#exDst','1');await pg.wait_for_timeout(100);print('warn',await E("()=>document.getElementById('exWarn').textContent"))
    await pg.screenshot(path='/tmp/lab2.png')
    # persistence
    await pg.reload();await pg.wait_for_timeout(1200);print('persist',await E("()=>[document.getElementById('themes').innerText.includes('•'),JSON.stringify(SND._lab().SONGS[3].mix)]"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())

import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
    ctx=await br.new_context(viewport={'width':450,'height':800},device_scale_factor=4,locale='it-IT')
    pg=await ctx.new_page();F='file:///home/claude/work/og/node_modules/@fontsource/'
    css=''.join(f"@font-face{{font-family:'Chakra Petch';font-style:{st};font-weight:700;src:url({F}chakra-petch/files/chakra-petch-latin-700-{st}.woff2) format('woff2')}}" for st in ['normal','italic'])
    css+=''.join(f"@font-face{{font-family:'M PLUS Rounded 1c';font-weight:{w};src:url({F}m-plus-rounded-1c/files/m-plus-rounded-1c-latin-{w}-normal.woff2) format('woff2')}}" for w in [400,500,700,800])
    async def fcss(route): await route.fulfill(body=css,content_type='text/css')
    await pg.route('**/fonts.googleapis.com/**',fcss)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rover-assault/index.html');await pg.wait_for_timeout(5000)
    await pg.add_style_tag(content="canvas{visibility:hidden!important}html,body,#app,#menu,.mv{background:transparent!important}#mBar,.tap,#tTap,.ttap{visibility:hidden!important}")
    await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(1500)
    print(await pg.evaluate("()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+f.weight).join(',')"))
    print(await pg.evaluate("()=>{const r=document.querySelector('#mvTitle .tlk').getBoundingClientRect();return [r.width,r.height,document.querySelector('#tTag').textContent]}"))
    r=await pg.evaluate("()=>{const r=document.querySelector('#mvTitle .tlk').getBoundingClientRect();return [r.x,r.y,r.width,r.height]}")
    m=10;await pg.screenshot(path='/home/claude/work/og/tlk.png',omit_background=True,clip={'x':r[0]-m,'y':r[1]-m,'width':r[2]+2*m,'height':r[3]+2*m})
    print('errs',errs[:2]);await br.close()
asyncio.run(main())

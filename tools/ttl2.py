import asyncio,sys
sys.path.insert(0,'/home/claude/tools')
from h import *
from ttl import CSS
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':405,'height':720},device_scale_factor=2)
    async def r3(route): await route.fulfill(body=THREE, content_type='application/javascript')
    await pg.route('**/three.min.js', r3);await pg.route('**/fonts.g*/**', lambda r: r.abort())
    await pg.add_init_script("localStorage.setItem('cingolo_save_v1',JSON.stringify({planet:%s,planets:5,%s}))"%(sys.argv[2],sys.argv[3] if len(sys.argv)>3 else ''))
    await pg.goto('file://'+REPO+'/index.html');await pg.add_style_tag(content=CSS);await pg.wait_for_timeout(4500)
    await pg.screenshot(path=sys.argv[1],clip={'x':0,'y':0,'width':405,'height':300});await b.close()
asyncio.run(main())

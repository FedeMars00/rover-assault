import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
F='/home/claude/tools/node_modules/@fontsource/'
CSS="@font-face{font-family:'Chakra Petch';font-weight:700;src:url(file://%schakra-petch/files/chakra-petch-latin-700-normal.woff2)}@font-face{font-family:'Chakra Petch';font-weight:700;font-style:italic;src:url(file://%schakra-petch/files/chakra-petch-latin-700-italic.woff2)}@font-face{font-family:'M PLUS Rounded 1c';font-weight:800;src:url(file://%sm-plus-rounded-1c/files/m-plus-rounded-1c-latin-800-normal.woff2)}"%(F,F,F)
async def main():
  out=sys.argv[1];w=int(sys.argv[2]) if len(sys.argv)>2 else 405;h=int(sys.argv[3]) if len(sys.argv)>3 else 720;hub='hub' in sys.argv
  async with async_playwright() as p:
    b,pg=await page_ctx(p,w,h)
    await pg.add_style_tag(content=CSS);await pg.wait_for_timeout(2500)
    shots=[float(x) for x in os.environ.get('T','0').split(',')]
    if hub:
      await pg.mouse.click(w//2,h//2);await pg.wait_for_timeout(1200)
    for i,t in enumerate(shots):
      await pg.wait_for_timeout(int(t*1000));await pg.screenshot(path=out.replace('.png',f'_{i}.png') if len(shots)>1 else out)
    await b.close()
if __name__=="__main__":asyncio.run(main())

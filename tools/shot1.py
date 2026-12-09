import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=await b.new_page(viewport={'width':405,'height':330},device_scale_factor=float(sys.argv[3]) if len(sys.argv)>3 else 1)
    await pg.goto('file://'+sys.argv[1]);await pg.wait_for_timeout(500);await pg.screenshot(path=sys.argv[2]);await b.close()
asyncio.run(main())

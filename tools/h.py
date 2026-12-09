import sys, asyncio, json
from playwright.async_api import async_playwright
import os
REPO = os.environ.get('REPO','/home/claude/rover-assault')
THREE = open('/home/claude/tools/node_modules/three/build/three.min.js').read()

async def page_ctx(p, w=405, h=720, vib=False):
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome',
        args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']+os.environ.get('XARGS','').split())
    pg = await b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=float(os.environ.get('DPR','1')))
    async def r3(route): await route.fulfill(body=THREE, content_type='application/javascript')
    await pg.route('**/three.min.js', r3)
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.on('pageerror', lambda e: print('PAGEERR', e))
    pg.on('console', lambda m: m.type in ('error', 'warning') and print('CON', m.type, m.text[:300]))
    if os.environ.get('INIT'): await pg.add_init_script(os.environ['INIT'])
    await pg.goto('file://' + REPO + '/index.html')
    await pg.wait_for_timeout(1500)
    return b, pg

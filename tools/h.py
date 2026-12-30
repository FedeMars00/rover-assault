import sys, asyncio, json
from playwright.async_api import async_playwright
import os
REPO = os.environ.get('REPO','/home/claude/rover-assault')
THREE = open(REPO+'/three.min.js').read()

async def page_ctx(p, w=405, h=720, vib=False):
    if os.environ.get('VP'): w,h=map(int,os.environ['VP'].split('x'))  # forza la misura in ogni script (con MOB=1 e SAFE=tacca,home)
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome',
        args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']+os.environ.get('XARGS','').split())
    pg = await b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=float(os.environ.get('DPR','1')),**({'is_mobile':True,'has_touch':True} if os.environ.get('MOB') else {}))
    async def r3(route): await route.fulfill(body=THREE, content_type='application/javascript')
    await pg.route('**/three.min.js', r3)
    await pg.route('**/fonts.g*/**', lambda r: r.abort())
    pg.on('pageerror', lambda e: print('PAGEERR', e))
    pg.on('console', lambda m: m.type in ('error', 'warning') and 'ReadPixels' not in m.text and print('CON', m.type, m.text[:300]))
    if os.environ.get('SAFE'):t,bo=os.environ['SAFE'].split(',');await pg.add_init_script("addEventListener('DOMContentLoaded',()=>{const s=document.documentElement.style;s.setProperty('--sat','%spx');s.setProperty('--sab','%spx')})"%(t,bo))
    if os.environ.get('INIT'): await pg.add_init_script(os.environ['INIT'])
    await pg.goto('file://' + REPO + '/index.html')
    await pg.wait_for_timeout(1500)
    return b, pg

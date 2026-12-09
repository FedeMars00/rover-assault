import asyncio,sys,os
sys.path.insert(0,'/home/claude/tools')
from h import *
async def main():
  async with async_playwright() as p:
    b,pg=await page_ctx(p);ev=lambda s,a=None: pg.evaluate(s,a)
    await pg.mouse.click(200,400); await pg.wait_for_timeout(1200)
    await ev("()=>{document.querySelector('[data-go=pl]').click()}");await pg.wait_for_timeout(2500)
    r=await ev("""()=>{const e=document.querySelector('.pc b');const s=getComputedStyle(e);const d=document.createElement('b');document.body.appendChild(d);const s0=getComputedStyle(d);const o={};for(const k of s){if(s[k]!==s0[k]&&!/^(inline-size|block-size|width|height|perspective-origin|transform-origin|font|color|caret|text-shadow|border-.*-color|column-rule-color|outline-color|text-decoration-color|text-emphasis-color|-webkit-text-fill-color|-webkit-text-stroke-color|x|y|inset.*|left|top|right|bottom)/.test(k))o[k]=s[k]}return JSON.stringify(o)}""")
    print(r)
    await b.close()
asyncio.run(main())

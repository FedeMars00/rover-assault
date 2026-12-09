import json
J=json.load(open('/home/claude/work/logo.json'))
rw=J['rw'];oX=J['oX']
ext=' '.join(f'<use href="#lgR" x="{.3*k:g}" y="{k}"/>' for k in range(1,10))
defs=f'''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<path id="lgR" fill-rule="evenodd" d="{J['rover']}"/><path id="lgA" fill-rule="evenodd" d="{J['ass']}"/>
<pattern id="lgD" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#5a1c00"/><rect width="1" height="1" fill="#000"/><rect x="1" y="1" width="1" height="1" fill="#000"/></pattern>
<pattern id="lgL" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#fff"/><rect width="1" height="1" fill="#b9c6d2"/><rect x="1" y="1" width="1" height="1" fill="#b9c6d2"/></pattern>
<pattern id="lgH" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><rect width="8" height="8" fill="#000"/><rect width="4" height="8" fill="#ffb000"/></pattern>
<mask id="lgXm" maskUnits="userSpaceOnUse" x="-10" y="-10" width="330" height="90"><g fill="#fff" stroke="#fff" stroke-width="4">{ext}</g></mask>
<clipPath id="lgC"><use href="#lgR" clip-rule="evenodd"/></clipPath>
<linearGradient id="lgS" x1="0" x2="1"><stop offset="0" stop-color="#00e5ff" stop-opacity="0"/><stop offset=".5" stop-color="#bff8ff" stop-opacity=".95"/><stop offset="1" stop-color="#00e5ff" stop-opacity="0"/></linearGradient>
</defs></svg>'''
ox=oX
def logo(cls,an=True):
  return f'''<svg class="{cls}" viewBox="-8 -6 {rw+20:g} 132" role="img" aria-label="Rover Assault">
<g class="lgX"><rect x="-10" y="-10" width="330" height="90" fill="#000" mask="url(#lgXm)"/><rect x="-10" y="-10" width="330" height="75" fill="url(#lgD)" mask="url(#lgXm)"/></g>
<use href="#lgR" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="miter" paint-order="stroke"/>
<g clip-path="url(#lgC)"><rect x="-10" y="47.5" width="330" height="14" fill="url(#lgL)"/><rect x="-10" y="44" width="330" height="2.4" fill="#000"/>{'<g class="lgG"><rect x="-40" y="-5" width="34" height="70" fill="url(#lgS)" transform="skewX(-20)"/></g>' if an else ''}</g>
<g class="lgV"><path d="M{ox+19} 15 L{ox+37} 15 L{ox+41} 19 L{ox+41} 41 L{ox+37} 45 L{ox+19} 45 L{ox+15} 41 L{ox+15} 19Z" fill="#000"/><rect class="lgVg" x="{ox+16}" y="23" width="24" height="14" fill="#00e5ff" opacity=".3"/><g class="lgVb"><rect x="{ox+18}" y="25" width="20" height="10" fill="#00e5ff"/><rect x="{ox+18}" y="25" width="20" height="2" fill="#e6feff"/><g class="lgE"><rect x="{ox+22}" y="28" width="3" height="4" fill="#003a44"/><rect x="{ox+31}" y="28" width="3" height="4" fill="#003a44"/></g></g></g>
<g class="lgP"><path d="M4 84 L{rw+4} 84 L{rw-4} 114 L-4 114Z" fill="#000" stroke="#ffb000" stroke-width="1.5"/>
<path d="M4 84 L24 84 L16 114 L-4 114Z" fill="url(#lgH)"/><path d="M{rw-16} 84 L{rw+4} 84 L{rw-4} 114 L{rw-24} 114Z" fill="url(#lgH)"/>
<use href="#lgA" x="{(rw-J['aw'])/2:g}" y="86" fill="#ffb000"/></g>
</svg>'''
open('/home/claude/work/defs.html','w').write(defs)
open('/home/claude/work/logo_big.html','w').write(logo('lgo'));open('/home/claude/work/logo_sm.html','w').write(logo('lgs',False))
test=f'''<!doctype html><html><head><style>
@font-face{{font-family:'Chakra Petch';font-weight:700;src:url(file:///home/claude/tools/node_modules/@fontsource/chakra-petch/files/chakra-petch-latin-700-normal.woff2)}}
body{{margin:0;width:405px;height:330px;background:#c4521a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'Chakra Petch'}}
.lgo{{width:340px;display:block}}
</style></head><body>{defs}{logo('lgo')}</body></html>'''
open('/home/claude/work/test.html','w').write(test)

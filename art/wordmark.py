"""Generate outlined game lettering and dry brushes. Run from the project root."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import random as r
r.seed(95)
f=TTFont("node_modules/@fontsource/anton/files/anton-latin-400-normal.woff")
glyphs=f.getGlyphSet()
def outline(text,y,h):
    names=[f.getBestCmap()[ord(c)] for c in text]
    tracking=16
    sx=877/sum(glyphs[n].width+tracking for n in names)
    p=SVGPathPen(glyphs,ntos=lambda x:str(round(x,1)))
    x=0
    for name in names:
        glyphs[name].draw(TransformPen(p,(sx,0,0,-h/1760,x,y)))
        x+=(glyphs[name].width+tracking)*sx
    return p.getCommands()
def brush(x,y,w,h,fill,side):
    pts=[(x,y)]
    for k in range(1,36):
        pts.append((x+w*k/35,y+r.uniform(-4,4)+k*.08))
    for k in range(1,18):
        pts.append((x+w+r.uniform(-side,side),y+h*k/18))
    for k in range(36):
        pts.append((x+w-w*k/35,y+h+r.uniform(-4,4)-k*.12))
    for k in range(18):
        pts.append((x+r.uniform(-side,side),y+h-h*k/18))
    svg='<polygon points="'+' '.join('%d,%d'%p for p in pts)+'" fill="'+fill+'"/>'
    for k in range(24):
        dx=r.randint(x-4,x+w//2)
        dy=y+r.choice((-3,h-2))+r.uniform(-7,6)
        svg+=f'<path d="M{dx} {int(dy)}l{r.randint(20,w//2)} {r.randint(-3,4)}L{dx} {int(dy)+r.randint(1,5)}Z" fill="{fill}"/>'
    return svg
paths=[outline('RETRAITES',218,211),outline('GÉANTES',470,231)]
header="""<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-35 -8 985 582">
<defs>
<filter id="grain" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".30 .28" numOctaves="3" seed="24" result="fog"/>
 <feColorMatrix in="fog" type="matrix" values="0 0 0 0 .025 0 0 0 0 .06 0 0 0 0 .07 0 0 0 -19 6.1" result="speck"/>
 <feComposite in="speck" in2="SourceGraphic" operator="atop" result="grain"/>
 <feDisplacementMap in="grain" in2="fog" scale="3.6" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<linearGradient id="gold" x2="0%" y2="100%"><stop stop-color="#ffe558"/><stop offset="1" stop-color="#ffab09"/></linearGradient>
"""
with open('public/logo.svg','w') as fo:
    fo.write(header)
    for i,p in enumerate(paths):fo.write(f'<path id="w{i}" d="{p}"/>')
    fo.write('</defs><g transform="translate(52 15) skewX(-6)" stroke-linejoin="round">')
    for i,col in enumerate(['#fffae9','url(#gold)']):
        fo.write(f'<use xlink:href="#w{i}" fill="#030f16" stroke="#030f16" stroke-width="16" y="12"/><use xlink:href="#w{i}" fill="{col}" stroke="#030f16" stroke-width="10" paint-order="stroke" filter="url(#grain)"/>')
    fo.write('<g filter="url(#grain)">')
    for i,col in enumerate(['#1680d1','#fff9de','#ff342a']):
        fo.write(brush(10+282*i,502-2*i,288,34,col,18))
    fo.write('</g></g></svg>')
with open('public/brush.svg','w') as fo:
    fo.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 168" preserveAspectRatio="none"><g transform="translate(21 0) skewX(-8)">')
    fo.write(brush(29,13,610,140,'#fff',26))
    fo.write('</g></svg>')

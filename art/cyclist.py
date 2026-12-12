"""Generate the courier and electric bicycle.
Run from the project directory with blender --background --python art/cyclist.py
Geometry is authored in metres, Blender forward +Y, up +Z. One shared vertex
colour material lets each articulated rigid part render in one draw call.
"""
import bpy, bmesh, math, os, random
from math import sin, cos, pi, tau, radians
from mathutils import Vector as V, Matrix

random.seed(317)
bpy.ops.wm.read_factory_settings(use_empty=True)
out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/models/cyclist.glb')
ink, shadow, black = '172237','0a1422','111821'
denim, jean, stitch = '24476c','182f50','5483a8'
cream, white, eggshell = 'efe9d4','fffdf3','cbd7d6'
yellow, honey, gold, hi, orange = 'ffb410','d46a09','ff9911','ffda42','a84609'
metal, chrome, silver = '455369','8ba1af','c8d6dd'
aqua, blue, teal = '42f4ed','2479ae','1bc6c5'
skin, skin2, highlight = 'e99861','b55a36','f7b578'
leather, hair, hair2 = '593328','2a1c24','49302c'
red, red2 = 'ed2439','ff6441'
mat = bpy.data.materials.new('Pigments')
mat.use_nodes=True
bsdf = mat.node_tree.nodes.get('Principled BSDF')
bsdf.inputs['Roughness'].default_value=.69
vcol=mat.node_tree.nodes.new('ShaderNodeVertexColor')
vcol.layer_name='Pigment'
mat.node_tree.links.new(vcol.outputs['Color'],bsdf.inputs['Base Color'])

def rgb(c, strength=1):
    if not isinstance(c,str): return tuple(v*strength for v in c[:3])+(1,)
    co=(int(c[i:i+2],16)/255 for i in [0,2,4])
    return tuple((v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)*strength for v in co)+(1,)

def begin(name, origin=(0,0,0)):
    global positions, polys, colors, pivot, label
    positions, polys, colors, pivot, label = [], [], [], V(origin), name

def finish():
    data=bpy.data.meshes.new(label)
    data.from_pydata(positions,[],polys)
    bm=bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(data)
    bm.free()
    data.update()
    data.polygons.foreach_set('use_smooth',[True]*len(data.polygons))
    attr=data.color_attributes.new(name='Pigment',type='BYTE_COLOR',domain='POINT')
    data.color_attributes.active_color=attr
    for v, c in zip(attr.data,colors): v.color=c
    obj=bpy.data.objects.new(label,data)
    obj.location=pivot
    bpy.context.collection.objects.link(obj)
    data.materials.append(mat)

def vert(p,c):
    positions.append(V(p)-pivot)
    colors.append(rgb(c))
    return len(positions)-1

def face(*vs): polys.append(vs)

def join(a,b):
    for i, v in enumerate(a):
        face(a[i-1],v,b[i],b[i-1])

def connect(rings,loop=False):
    for i in range(len(rings)-1): join(rings[i],rings[i+1])
    if loop: join(rings[-1],rings[0])
    else:
        face(*rings[0][::-1])
        face(*rings[-1])

def rot(x=0,y=0,z=0):
    return Matrix.Rotation(radians(z),3,'Z') @ Matrix.Rotation(radians(y),3,'Y') @ Matrix.Rotation(radians(x),3,'X')

def sp(x,p):
    return math.copysign(abs(x)**p,x)

def loft(center,rows,n=12,r=rot(),p=1,off=0,mod=None):
    """Rows are (height, halfwidth, halfdepth, color[, y offset, x offset])."""
    rings=[]
    for i,row in enumerate(rows):
        z,w,d,c,*shift=row
        y,x = (shift+[0,0])[:2]
        ring=[]
        for j in range(n):
            t=(j+off)*tau/n
            dx,dy,dz,h=mod(i,t) if mod else (0,0,0,1)
            q=V((x+sp(cos(t),p)*w+dx,y+sp(sin(t),p)*d+dy,z+dz))
            ring.append(vert(V(center)+r@q,rgb(c,h)))
        rings.append(ring)
    connect(rings)

def ball(center,scale,c,n=10,m=6,r=rot(),p=1):
    a,b,d=scale
    rows=[]
    for i in range(m+1):
        t=(i/m-.5)*3.07
        rows.append((d*sp(sin(t),p),a*sp(cos(t),p),b*sp(cos(t),p),rgb(c,.9+.1*sin(t))))
    loft(center,rows,n,r,p)

def block(center,size,c,bevel=.12,r=rot()):
    x,y,z=(v/2 for v in size)
    b=min(min(x,y,z)*.7,max(size)*.5*bevel)
    rings=[]
    for dz,e,g in [(-z,b,.70),(-z+b,0,.92),(z-b,0,1),(z,b,1.08)]:
        w,d=x-e,y-e
        u=min(b,w*.35,d*.35)
        pts=[(w,d-u),(w-u,d),(-w+u,d),(-w,d-u),(-w,u-d),(u-w,-d),(w-u,-d),(w,u-d)]
        rings.append([vert(V(center)+r@V((a,b_,dz)),rgb(c,g)) for a,b_ in pts])
    connect(rings)

def rod(a,b,rad,c,n=8):
    a,b=V(a),V(b)
    r0,r1=rad if isinstance(rad,tuple) else (rad,rad)
    z=(b-a).normalized()
    x=z.orthogonal().normalized()
    y=z.cross(x)
    rings=[]
    for center,rad in [(a,r0),(b,r1)]:
        rings.append([vert(center+rad*(cos(t*tau/n)*x+sin(t*tau/n)*y),c) for t in range(n)])
    connect(rings)

def pipe(pts,rad,c,n=6,loop=False):
    pts=[V(x) for x in pts]
    rings=[]
    for i,pt in enumerate(pts):
        d=(pts[(i+1)%len(pts)]-pts[i-1]).normalized() if loop or 0<i<len(pts)-1 else (pts[1]-pts[0] if not i else pts[-1]-pts[-2]).normalized()
        if not i: u=d.orthogonal().normalized()
        v=d.cross(u).normalized()
        u=v.cross(d)
        rings.append([vert(pt+rad*(u*cos(t*tau/n)+v*sin(t*tau/n)),c) for t in range(n)])
    connect(rings,loop)

def arc(center,radius,start,end,rad,c,n=20,m=6):
    x,y,z=center
    pipe([(x,y+radius*cos(radians(start+(end-start)*i/n)),z+radius*sin(radians(start+(end-start)*i/n))) for i in range(n+1)],rad,c,m)

def circle(center,radius,rad,c,n=32,m=6):
    x,y,z=center
    pipe([(x,y+radius*cos(t*tau/n),z+radius*sin(t*tau/n)) for t in range(n)],rad,c,m,True)

def mix(a,b,u):
    a=rgb(a)
    b=rgb(b)
    return tuple(x*(1-u)+y*u for x,y in zip(a,b))

def clamp(v):
    return min(1,max(0,v))

def blend4(a,b,c,d,t):
    # Catmull-Rom interpolation; works for vectors and scalars.
    return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-3*c+d-a)))

def sample(points,f):
    f=clamp(f)*(len(points)-1)
    i=min(len(points)-2,int(f))
    return blend4(points[max(0,i-1)],points[i],points[i+1],points[min(len(points)-1,i+2)],f-i)

def sweep(pts,rad,c,n=8,segments=12,taper=1):
    """Sweep a circular cross-section along a cardinal spline, optionally tapered."""
    pts=[V(x) for x in pts]
    rings=[]
    for i in range(segments+1):
        f=i/segments
        p=sample(pts,f)
        d=(sample(pts,f+.001)-sample(pts,f-.001)).normalized()
        if not i: u=d.orthogonal().normalized()
        v=d.cross(u).normalized()
        u=v.cross(d)
        w=rad if isinstance(rad,(float,int)) else sample(rad,f)
        h=w*taper
        rings.append([vert(p+w*u*cos(t*tau/n)+h*v*sin(t*tau/n),c) for t in range(n)])
    connect(rings)

def garment(rows,n,folds=0,seam=(),origin=V((0,0,0)),power=1):
    """Windbreaker/denim pattern loft, with bent fold lines and sewn seams."""
    profiles=[]
    for row in rows:
        z,w,h,c,*rest = row
        profiles.append((z,w,h,c,(rest+[0])[0]))
    def position(i,t):
        z,w,h,c,cy=profiles[i]
        # Offset fold crests so fabric gathers diagonally across the elbow and waist.
        wave=sin(i*.28+t*3.1)
        off=folds*(.53*cos(2*t+i*.34)+.56*sin(3*t-i*.16)+.28*sin(5*t+i*.75))
        ru=folds*(.37*sin(5*t+i*.29)+.27*cos(8*t+i*.19)+.18*wave)
        ru *= min(1,w/.055)
        return origin+V((sp(cos(t),power)*(w+ru),cy+sp(sin(t),power)*(h+ru),z+off))
    rings=[]
    for i,(_,w,h,c,_) in enumerate(profiles):
        ring=[]
        for j in range(n):
            t=tau*j/n
            k=clamp(.65+.2*cos(5*t+i*.27)+.14*sin(9*t+i*.16))
            ring.append(vert(position(i,t),rgb(c,.84+.24*k)))
        rings.append(ring)
    connect(rings)
    for t,start,stop,thick,c in seam:
        pipe([position(i,t) for i in range(start,stop)],thick,c,5)

def occlude(obj):
    """Bake soft contact shadows into the sRGB vertex attribute; no runtime pass."""
    from mathutils.bvhtree import BVHTree
    data=obj.data
    bm=bmesh.new()
    bm.from_mesh(data)
    tree=BVHTree.FromBMesh(bm)
    bm.verts.ensure_lookup_table()
    rays=20
    samples=[]
    for i in range(rays):
        r=math.sqrt((i+.5)/rays)
        theta=2.39996323*i
        samples.append((r*cos(theta),r*sin(theta),math.sqrt(1-r*r)))
    attr=data.color_attributes.active_color
    darkness=[]
    radius=.087 if obj.name=='Head' else .146
    for v in bm.verts:
        d=v.normal.normalized()
        a=d.orthogonal().normalized()
        b=d.cross(a)
        pt=v.co+.00065*d
        ao=0
        for sx,sy,sz in samples:
            dist=tree.ray_cast(pt,a*sx+b*sy+d*sz,radius)[3]
            if dist is not None:
                ao+=(1-dist/radius)**2
        darkness.append(ao/rays)
    for v in bm.verts:
        near=[darkness[e.other_vert(v).index] for e in v.link_edges]
        base=darkness[v.index]
        f=base*.6+.4*sum(near)/max(1,len(near))
        col=attr.data[v.index]
        # Warm bounce in folds and contact shadows.
        col.color=tuple(v*max(.18,1.04-f*s) for v,s in zip(col.color,[.96,1.04,1.13]))+(1,)
    bm.free()

def wheel(name,y):
    # Broad gravel tyres with a bright reflective ring on the sidewalls
    z=.377
    center=(0,y,z)
    begin(name,center)
    section=[(0,.378,'202933'),(.022,.372,'151c25'),(.032,.357,'11151c'),(.032,.336,'121b23'),(.028,.333,eggshell),(.028,.329,eggshell),(.025,.324,black),(.021,.321,metal),(.017,.30,'273d56'),(0,.293,ink)]
    section+= [(-x,r,c) for x,r,c in section[-2:0:-1]]
    rings=[]
    for i in range(48):
        t=i*tau/48
        rings.append([vert((x,y+r*cos(t),z+r*sin(t)),c) for x,r,c in section])
    connect(rings,True)
    # Chevron pattern on the tyre crowns.
    for i in range(52):
        t=tau*i/52
        for sign in [-1,1]:
            rings=[]
            for x,angle,radius,rad in [(.002,t,.375,.006),(.024,t+.032,.369,.005)]:
                rings.append([vert((x*sign,(radius+dr)*cos(angle+da)+y,(radius+dr)*sin(angle+da)+z),col)
                              for da,dr,col in [(-.016,-rad,black),(.016,-rad,black),(.016,rad,'333b42'),(-.016,rad,'2b3038')]])
            connect(rings)
    rear=y<0
    rod((-.073,y,z),(.073,y,z),.083 if rear else .034,metal,18)
    rod((-.07,y,z),(.07,y,z),.071 if rear else .028,black,16)
    rod((-.078,y,z),(-.071,y,z),.102,chrome,16)
    rod((-.079,y,z),(-.069,y,z),.07,metal,14)
    for i in range(18):
        t=i*tau/18
        s=1 if i%2 else -1
        rod((s*.049,y+.035*cos(t+.5*s),z+.035*sin(t+.5*s)),(0,y+.303*cos(t),z+.303*sin(t)),.0025,chrome,4)
        if i%9==0: arc((0,y,z),.308,i*20-10,i*20+10,.016,teal,4)
    finish()

wheel('Rear',-.635)
wheel('Front',.635)
begin('Bicycle')
def tube(a,b,rad,c,n=10):
    rod((0,*a),(0,*b),rad,c,n)
pedal=(-.045,.375)
saddle=(-.231,1.015)
headset=(.452,.975)
fork=(.531,.777)
# E-bike power pack and angular hydroformed front triangle
tube(pedal,saddle,.042,denim)
tube((-.185,.858),saddle,.026,black)
tube((-.18,.843),(-.189,.872),.048,metal)
tube(pedal,fork,.076,'173b60')
tube((-.18,.808),headset,.036,blue)
tube((-.17,.826),(.455,.976),.025,teal)
tube((.074,.51),(.431,.759),.061,black)
tube((.051,.499),(.418,.752),.05,metal)
tube(fork,headset,.054,denim)
tube(headset,(.415,1.122),.024,metal)
tube((.415,1.122),(.545,1.153),.024,ink)
rod((-.104,*pedal),(.104,*pedal),.091,black,18)
rod((-.11,*pedal),(.11,*pedal),.059,metal,18)
ball((0,-.224,1.027),(.116,.178,.043),black,14,6)
ball((0,-.274,1.028),(.121,.12,.038),'333440',14,6)
rod((-.092,-.635,.377),(.092,-.635,.377),.02,metal)
# Mudguards, pannier rack, front lamp and brake cables
for y,start,end in [(-.635,23,195),(.635,32,144)]:
    arc((0,y,.377),.407,start,end,.029,ink,26)
    arc((0,y,.377),.431,start,end,.009,metal,26)
for s in [-1,1]:
    def v(x,y,z): return (s*x,y,z)
    rod(v(.086,-.635,.377),v(.071,-.034,.374),.023,denim)
    rod(v(.084,-.635,.377),v(.027,-.17,.835),.017,blue)
    rod(v(.084,-.635,.377),v(.095,-.86,.842),.009,metal)
    rod(v(.084,-.635,.377),v(.095,-.489,.842),.009,metal)
    rod(v(.085,-.635,.377),v(.038,-1.03,.389),.005,metal)
    rod(v(.085,.635,.377),v(.066,.552,.722),.032,black)
    rod(v(.067,.553,.708),v(.035,.494,.83),.022,chrome)
    rod(v(.088,.625,.406),v(.081,.611,.472),.034,teal)
    rod(v(.027,-.184,.838),v(.095,-.511,.844),.009,metal)
    pipe([v(.083,.187,.548),v(.084,.269,.605),v(.081,.361,.668)],.009,teal)
    pipe([v(0,.545,1.153),v(.173,.539,1.17),v(.24,.515,1.192),v(.42,.484,1.2)],.016,chrome)
    rod(v(.273,.509,1.193),v(.431,.481,1.2),.024,black)
    rod(v(.419,.482,1.2),v(.435,.479,1.2),.026,teal)
    rod(v(.262,.512,1.19),v(.373,.565,1.154),.008,metal)
    pipe([v(.273,.5,1.19),v(.244,.592,1.11),v(.216,.609,1.025),v(.144,.58,.925),v(.053,.472,.845)],.005,black)
    rod(v(.093,.635,.377),v(.073,.635,.377),.018,chrome)
    rod(v(.094,-.635,.377),v(.111,-.635,.377),.02,chrome)
for j in range(4): rod((-.095,-.5-.118*j,.843),(.095,-.5-.118*j,.843),.014,ink)
for s in [-1,1]: rod((s*.093,-.477,.844),(s*.093,-.907,.844),.017,black)
block((0,-.9,.822),(.18,.06,.073),black)
block((0,-.932,.825),(.153,.026,.043),red)
block((0,-.947,.829),(.124,.01,.018),red2)
for i in range(-4,5):block((i*.013,-.954,.829),(.009,.005,.012),'ffb087')
# Rear rack spring clip, bolts and elastic cord
for s in [-1,1]:
    pipe([(s*.067,-.54,.844),(s*.073,-.557,.864),(s*.066,-.852,.871),(s*.039,-.88,.874),(0,-.88,.874)],.005,chrome)
    pipe([(s*.096,-.59,.841),(s*.094,-.59,.876),(-s*.089,-.767,.875),(-s*.098,-.767,.84)],.009,black)
    rod((s*.092,-.54,.85),(s*.092,-.54,.867),.009,silver)
    rod((s*.092,-.83,.85),(s*.092,-.83,.867),.009,silver)
    arc((s*.092,-.635,.377),.066,0,350,.009,black,20)
    rod((s*.12,-.635,.377),(s*.095,-.635,.377),.013,chrome,6)
    for i in range(3):
        y=.18+.042*i
        rod((s*.076,y,.54+.029*i),(s*.076,y+.015,.532+.029*i),.006,teal)

block((0,-1.075,.375),(.08,.02,.068),silver)
block((0,-1.09,.375),(.065,.012,.048),red)
block((0,.542,1.185),(.124,.1,.036),shadow,r=rot(16))
block((0,.534,1.206),(.102,.075,.007),ink,r=rot(16))
for i in range(4):
    block((-.026+.014*i,.523,1.21),(.009,.017,.007),aqua,r=rot(16))
block((0,.548,1.215),(.066,.007,.007),white,r=rot(16))
tube((.457,.922),(.585,.952),.055,black)
tube((.58,.95),(.596,.955),.048,white)
# Chain and sprockets
for dz in [-.06,.06]: rod((.087,-.635,.377+dz),(.087,*[pedal[0],pedal[1]+1.55*dz]),.006,metal)
circle((.087,*pedal),.095,.008,metal)
begin_crank=(0,*pedal)
finish()
begin('Drive',begin_crank)
for s in [-1,1]:
    z=pedal[1]-.165*s
    rod((.112*s,*pedal),(.112*s,pedal[0],z),.017,metal)
    rod((.112*s,pedal[0],z),(.19*s,pedal[0],z),.012,black)
finish()
# Rider. Limbs rest along local -Z for the two-link animation solver.
for s,suffix in [(-1,'L'),(1,'R')]:
    outside=pi if s<0 else 0
    begin('UpperLeg'+suffix)
    garment([
        (-.50,.021,.022,jean),(-.477,.059,.06,jean),(-.444,.074,.081,denim),(-.414,.076,.078,denim),(-.396,.072,.077,jean,.009),
        (-.38,.074,.08,denim,.012),(-.36,.083,.086,'36577b',.008),(-.351,.078,.079,jean),(-.335,.081,.082,denim),
        (-.29,.083,.086,'2c5378'),(-.245,.085,.092,denim),(-.18,.094,.1,denim),(-.119,.097,.103,jean),(-.108,.099,.106,'304e72'),
        (-.075,.099,.105,jean),(-.06,.104,.111,'254267'),(.03,.094,.10,jean),(.085,.061,.061,jean),(.1,.035,.043,jean)],20,.009,
        [(outside,2,17,.0025,jean),(outside+.045,2,16,.0017,stitch)])
    finish()
    begin('LowerLeg'+suffix)
    garment([
        (-.438,.046,.048,shadow),(-.383,.048,.045,jean),(-.375,.049,.048,ink),(-.372,.055,.055,denim),(-.362,.06,.06,jean),
        (-.35,.061,.062,stitch),(-.335,.064,.06,denim),(-.332,.059,.059,jean),(-.318,.065,.060,'305074'),(-.309,.067,.067,denim),
        (-.299,.063,.060,ink),(-.283,.06,.062,denim),(-.261,.059,.061,'2e5577'),(-.254,.054,.054,jean),(-.21,.059,.061,denim,-.009),
        (-.169,.065,.072,denim,-.016),(-.136,.069,.077,'294c72',-.022),(-.11,.07,.07,denim,-.021),(-.086,.066,.071,jean,-.017),
        (-.073,.07,.068,denim,-.013),(-.054,.065,.064,jean,-.005),(-.041,.07,.073,denim),(.02,.07,.073,jean),(.058,.046,.054,denim)],20,.009,
        [(outside,4,23,.0025,jean),(outside+.052,4,23,.0012,stitch)])
    loft((0,0,0),[(-.398,.052,.054,ink),(-.38,.064,.062,'2c4363'),(-.36,.065,.062,'3c5878'),(-.352,.068,.064,cream),
                  (-.34,.068,.066,eggshell),(-.336,.068,.066,denim),(-.332,.064,.06,ink)],20)
    finish()
    begin('Shoe'+suffix)
    loft((0,0,0),[
        (-.095,.055,.131,shadow,.04),(-.089,.061,.142,black,.04),(-.084,.062,.144,metal,.04),(-.076,.063,.15,cream,.041),
        (-.06,.063,.151,'d8cfbc',.04),(-.055,.061,.151,white,.04),(-.051,.06,.15,jean,.04),(-.023,.06,.151,ink,.04),
        (-.011,.059,.145,'344969',.035),(-.005,.059,.138,metal,.03),(.012,.056,.117,ink,.011),
        (.029,.055,.092,ink,-.006),(.057,.053,.075,black,-.014),(.069,.051,.07,ink,-.011)],20,p=.78,
        mod=lambda i,t:(0,0,.029*max(0,sin(t)-.44) if i in (0,1,2,3) else 0,1))
    block((0,.055,-.104),(.143,.079,.026),black)
    block((0,-.106,-.025),(.053,.01,.028),cream,r=rot(-10))
    block((0,-.112,-.022),(.028,.004,.012),red,r=rot(-10))
    for j in range(4):
        y=.06+j*.017
        z=.036-j*.01
        for v in [-1,1]:
            rod((-.032,y+v*.008,z),(.032,y-v*.008,z),.0035,cream,6)
    for j in range(5): block((0,-.074+j*.049,-.094),(.093,.016,.009),shadow)
    for v in [-1,1]:
        sweep([(v*.054,-.057,.024),(v*.062,.008,-.029),(v*.058,.075,-.014),(v*.048,.142,-.014)],[.004,.008,.005,.002],cream,5,8)
    finish()

    begin('Sleeve'+suffix)
    garment([
        (-.415,.046,.048,honey),(-.388,.069,.068,gold),(-.365,.08,.08,'ffad06'),(-.352,.085,.085,yellow),(-.341,.081,.081,'e37208'),
        (-.33,.079,.079,honey),(-.319,.088,.087,'ffad06'),(-.307,.09,.092,hi),(-.301,.089,.092,yellow),(-.281,.083,.084,'f68805'),
        (-.268,.079,.082,honey),(-.258,.088,.087,'ffb308'),(-.246,.092,.089,yellow),(-.229,.089,.088,'f99505'),
        (-.22,.091,.088,'d87e09'),(-.211,.092,.089,yellow),(-.207,.093,.09,eggshell),(-.188,.095,.092,white),(-.173,.096,.092,cream),
        (-.167,.095,.091,'f29109'),(-.16,.094,.091,yellow),(-.146,.092,.098,'fba707'),(-.132,.093,.099,yellow),(-.112,.094,.103,'ffba14'),
        (-.094,.096,.105,gold),(-.076,.101,.109,yellow),(-.046,.102,.112,'ffbe1d'),(-.021,.106,.114,'ffb303'),
        (.018,.102,.11,yellow),(.048,.088,.093,'ffbe11'),(.066,.075,.079,'ffbf1f'),(.086,.042,.053,yellow),(.093,.014,.024,gold)],24,.0095,
        [(outside-.27*s,18,31,.0028,'d87506'),(outside-.31*s,18,31,.0019,hi),(outside-.23*s,2,15,.002,'dc7d03')])
    finish()
    begin('Cuff'+suffix)
    garment([
        (-.333,.043,.045,ink),(-.315,.047,.048,shadow),(-.308,.054,.056,ink),(-.302,.067,.061,honey),(-.298,.062,.062,'d97505'),
        (-.289,.071,.073,'fca008'),(-.276,.076,.079,hi),(-.267,.077,.08,yellow),(-.252,.068,.067,gold),(-.237,.066,.069,honey),
        (-.226,.074,.076,yellow),(-.212,.077,.081,'ffb912'),(-.202,.076,.08,'ffa704'),(-.183,.074,.076,honey),
        (-.162,.08,.081,gold),(-.141,.083,.083,'ffba18'),(-.129,.085,.083,yellow),(-.102,.08,.079,'f19006'),
        (-.084,.079,.081,honey),(-.069,.083,.087,'ffa507'),(-.052,.085,.086,yellow),(-.033,.085,.083,honey),
        (-.012,.084,.085,yellow),(.008,.08,.081,yellow),(.033,.065,.061,gold),(.063,.04,.034,honey)],24,.011,
        [(outside+.4*s,5,22,.0024,'e48a04'),(outside+.46*s,5,22,.0016,hi)])
    rod((0,0,-.313),(0,0,-.286),.063,ink,18)
    rod((0,0,-.307),(0,0,-.304),.064,chrome,18)
    finish()
    begin('Glove'+suffix)
    ball((0,-.019,.021),(.052,.049,.041),'1a2636',16,8,p=.83)
    ball((0,-.019,.05),(.043,.039,.015),'344052',12,6,p=.8)
    block((0,-.019,.064),(.043,.021,.006),ink)
    block((0,-.019,.067),(.025,.006,.003),silver)
    for j in range(4):
        x=s*(.036-.024*j)
        d=.002 if j>0 else -.003
        sweep([(x,-.021,.041),(x,.004,.042),(x,.023,.038),(x,.035+d,.021)], [.014,.014,.014,.012],ink,8,7)
        sweep([(x,.034+d,.025),(x,.04+d,.011),(x,.037+d,-.012),(x,.022+d,-.027),(x,.012+d,-.031)],
              [.011,.012,.011,.01,.004],skin,8,8)
        ball((x,.023,.049),(.009,.011,.004),metal,8,4)
        rod((x-.009,.039+d,.018),(x+.009,.039+d,.018),.0025,skin2,5)
    sweep([(-s*.033,-.027,.023),(-s*.048,-.028,.002),(-s*.053,-.021,-.021),(-s*.048,-.007,-.036)],.016,ink,8,8)
    ball((-s*.045,.001,-.034),(.016,.017,.013),skin,10,6)
    finish()

def T(x,y,z):
    return V((x,y-.192,z+1.108))
begin('Body',T(0,0,0))
ball(T(0,.01,.004),(.187,.161,.117),jean,22,10,p=.75)
garment([
    (.022,.179,.154,ink),(.065,.183,.16,black,.01),(.091,.186,.165,ink,.025),(.095,.201,.166,honey,.026),
    (.109,.208,.175,gold,.028),(.122,.218,.173,yellow,.031),(.14,.203,.162,'e88f0b',.04),(.15,.199,.158,honey,.043),
    (.172,.204,.174,yellow,.049),(.188,.201,.170,'ffab0c',.052),(.21,.194,.154,gold,.058),(.217,.193,.151,honey,.063),
    (.233,.199,.162,yellow,.071),(.269,.197,.16,'ffb607',.093),(.29,.191,.157,gold,.103),(.306,.204,.159,yellow,.109),
    (.36,.217,.168,yellow,.133),(.414,.23,.162,yellow,.156),(.472,.225,.161,'ffb80c',.179),(.516,.202,.15,hi,.208),
    (.557,.155,.14,gold,.243),(.578,.109,.118,honey,.268)],36,.012,
    [(pi/2,4,21,.007,honey),(pi/2+.055,4,21,.004,hi)],T(0,0,0),.78)
rod(T(0,.22,.46),T(0,.332,.668),.078,skin2,18)
# Sculpted nylon collar with a dark brushed lining. The lip slopes down at the back.
hood=[
    (.416,.126,.118,.074,honey),(.441,.136,.154,.073,gold),(.457,.151,.164,.073,yellow),
    (.469,.146,.151,.077,'ffad09'),(.483,.131,.149,.081,'dd7b06'),(.491,.126,.141,.085,honey),
    (.509,.146,.168,.098,'f9a20b'),(.532,.16,.173,.108,'ffb514'),(.539,.159,.163,.117,hi),
    (.558,.139,.149,.128,gold),(.567,.129,.143,.134,'ce6809'),(.572,.136,.159,.142,'e89008'),
    (.586,.144,.171,.153,yellow),(.596,.147,.165,.161,hi),(.607,.138,.152,.168,yellow),
    (.611,.133,.142,.177,'ffe88a'),(.612,.123,.131,.187,'b8560a'),(.598,.118,.126,.191,'7a350c'),
    (.515,.102,.091,.19,orange)]
def collar(i,t):
    z,w,h,y,c=hood[i]
    dx=.011*sin(3*t+i*.35)+.006*sin(6*t-i*.16)
    dy=.007*cos(4*t+i*.12)+.008*sin(3*t-i*.18)
    dz=.015*cos(3*t+i*.073)+.014*cos(2*t+i*.27)+.022*sin(t)
    return T(w*cos(t)+dx,h*sin(t)+y+dy,z+dz)
connect([[vert(collar(i,t*tau/44),row[-1]) for t in range(44)] for i,row in enumerate(hood)])
pipe([collar(14,t*tau/44) for t in range(44)],.0035,'ffe082',6,True)
pipe([collar(12,t*tau/44) for t in range(44)],.0024,honey,5,True)
for s in [-1,1]:
    def strap(x):
        return [T(s*(.139+x),.324,.352),T(s*(.154+x),.34,.456),T(s*(.154+x),.297,.525),T(s*(.153+x),.194,.557),
                T(s*(.153+x),.094,.556),T(s*(.153+x),.014,.527),T(s*(.148+x),-.051,.485),T(s*(.138+x),-.13,.373)]
    sweep(strap(0),.032,ink,10,18)
    for offset in [-.022,.022]:
        sweep(strap(offset),.016,shadow,8,18)
    sweep([p+V((0,.033 if i<2 else (-.031 if i>5 else 0),.034 if 2<=i<=5 else .009)) for i,p in enumerate(strap(0))],.009,teal,7,24)
    pipe([T(s*.139,.324,.352),T(s*.171,.265,.29),T(s*.209,.205,.237),T(s*.205,.018,.111),T(s*.195,-.148,.141)],.023,shadow)
    sweep([T(s*.064,.31,.565),T(s*.077,.348,.529),T(s*.084,.339,.461),T(s*.067,.325,.425)],.004,ink,6,9)
    rod(T(s*.067,.325,.425),T(s*.064,.323,.407),.005,chrome)
# Raised seam piping, spring buckles, folded papers and a wax seal.
bagRot=rot(-26,-6,-2)
def B(x,y,z): return T(0,-.139,.264)+bagRot@V((x,y,z))
def pack(x,y,z,s,c,b=.12): block(B(x,y,z),s,c,b,bagRot)
def stitch_line(a,b,n,thick,c):
    for i in range(n):
        rod(a.lerp(b,(i+.1)/n),a.lerp(b,(i+.7)/n),thick,c,4)

loft(B(0,0,0),[
    (-.204,.17,.061,ink),(-.198,.205,.083,shadow),(-.184,.224,.098,shadow),(-.161,.232,.111,ink),
    (-.131,.232,.111,'1e3455'),(-.121,.229,.109,'3b6985'),(-.106,.227,.107,ink),(-.074,.229,.108,'1e3857'),
    (.011,.221,.103,'233c61'),(.092,.226,.103,'203753'),(.149,.22,.091,ink),(.177,.199,.067,shadow)],
    32,bagRot,.38,mod=lambda i,t:(.003*cos(6*t+i),.007*sin(6*t+i),.002*cos(5*t),.98+.06*cos(12*t+i)))
# The thick top flap wraps around a rounded bag.
def flap(x,z,y=0):
    d=abs(x/.231)
    return B(x,-.151+.031*d**3+.013*(z/.17)**2+.13*max(0,(z-.152)/.056)**2 + .0016*sin(x*47+z*11) + y,z+.021*d**4*max(0,.15-z*7)-.007*cos(12*x))
rows=[(-.058,shadow),(-.052,ink),(-.046,'395979'),(-.042,denim),(-.015,'213c63'),(.009,'26446c'),(.069,'234467'),
      (.116,'2a4c73'),(.144,'29486e'),(.158,'345378'),(.168,'34527a'),(.18,denim),(.194,ink),(.207,shadow)]
rings=[]
for z,c in rows:
    ring=[vert(flap(.231*(i/12-1),z),c) for i in range(25)]
    ring.extend([vert(flap(.231*(i/12-1),z,.024),ink) for i in range(24,-1,-1)])
    rings.append(ring)
connect(rings)
pipe([flap(.23*(i/12-1),-.045,-.002) for i in range(25)],.005,'527492',6)
for s in [-1,1]:
    pipe([flap(.226*s,z,-.002) for z,c in rows],.005,'4d6e8e')
    stitch_line(flap(s*.205,.008,-.007),flap(s*.205,.123,-.007),12,.0012,eggshell)
    stitch_line(flap(s*.145,-.028,-.004),flap(0,-.028,-.004),14,.0012,eggshell)
    # Leather buckle tongues and brushed steel adjusters
    pipe([B(.17*s,-.106,-.17),B(.17*s,-.129,-.115),B(.17*s,-.154,-.056),B(.17*s,-.146,.053)],.017,shadow)
    pack(.17*s,-.146,-.075,(.039,.021,.147),'1b2533')
    pack(.17*s,-.163,-.061,(.056,.022,.054),chrome)
    pack(.17*s,-.174,-.061,(.043,.012,.039),ink)
    pack(.17*s,-.179,-.057,(.031,.006,.008),silver)
    pack(.17*s,-.153,.016,(.046,.009,.038),leather)
    rod(B(.17*s,-.157,.016),B(.17*s,-.164,.016),.007,chrome)
    pack(.171*s,-.158,-.123,(.034,.009,.009),teal)
    # Side pockets and loose airmail envelopes
    loft(B(s*.222,0,-.086),[(-.074,.024,.044,shadow),(-.062,.037,.069,ink),(-.021,.042,.08,'1e3657'),
                            (.047,.043,.081,denim),(.057,.044,.08,teal),(.064,.046,.078,ink),(.09,.044,.077,ink)],18,bagRot,.64)
    for j in range(3):
        q=bagRot@rot(-10+j*5,s*(j*6+5),j*7)
        p=B(s*(.226+.013*j),-.014,.084+j*.023)
        block(p,(.012,.12,.204),[eggshell,cream,white][j],.02,q)
        block(p+q@V((s*.005,.03,.066)),(.005,.032,.039),[teal,blue,red][j],.1,q)
        for k in range(3):
            block(p+q@V((s*.005,0,.013-k*.01)),(.005,.068,.003),metal,.05,q)
    pack(.069*s,-.119,-.145,(.125,.012,.025),teal)
    stitch_line(B(.12*s,-.123,-.17),B(.011*s,-.123,-.17),9,.0016,chrome)
# Embroidered patch and stamped seal
pack(0,-.153,.056,(.257,.019,.148),ink,.1)
pack(0,-.166,.056,(.238,.01,.129),white,.1)
for s in [-1,1]:
    rod(B(s*.115,-.173,.118),B(0,-.173,.039),.006,ink)
    rod(B(s*.11,-.173,-.004),B(s*.033,-.173,.06),.005,ink)
    rod(B(s*.106,-.173,.119),B(s*.02,-.173,.062),.002,eggshell)
rod(B(0,-.169,.048),B(0,-.182,.048),.025,'b0152d',16)
rod(B(0,-.182,.048),B(0,-.188,.048),.021,red,16)
rod(B(0,-.188,.048),B(0,-.19,.048),.015,'c11d27',16)
finish()
begin('Head',(0,0,0))
# One continuous facial surface. Sections from jaw to forehead define the
# underlying skull. Localised displacements form cheekbones, nose and orbits.
from math import exp, sqrt
sections=[
    (-.204,.029,.153,.094),(-.199,.045,.164,.073),(-.185,.071,.172,.037),(-.17,.094,.173,-.006),
    (-.158,.106,.166,-.026),(-.148,.113,.163,-.045),(-.136,.119,.162,-.06),(-.125,.123,.164,-.071),
    (-.116,.125,.165,-.078),(-.108,.126,.165,-.087),(-.098,.128,.165,-.095),(-.089,.129,.163,-.10),
    (-.079,.13,.161,-.11),(-.069,.132,.16,-.122),(-.062,.134,.161,-.128),(-.057,.136,.162,-.131),
    (-.052,.137,.163,-.133),(-.048,.138,.164,-.135),(-.042,.14,.164,-.139),(-.034,.142,.163,-.144),
    (-.026,.144,.161,-.15),(-.017,.143,.16,-.159),(-.009,.143,.159,-.164),(0,.143,.159,-.168),
    (.013,.144,.16,-.171),(.023,.145,.164,-.175),(.031,.146,.168,-.178),(.042,.147,.171,-.179),
    (.056,.147,.17,-.179),(.074,.143,.166,-.18),(.096,.139,.161,-.179),(.127,.12,.143,-.163),
    (.145,.101,.125,-.144),(.164,.066,.094,-.119),(.176,.028,.049,-.068)]
def gauss(a,b,x,y):
    return exp(-(a/x)**2-(b/y)**2)
def skull(z):
    for (z0,w0,f0,b0),(z1,w1,f1,b1) in zip(sections,sections[1:]):
        if z<=z1:
            t=clamp((z-z0)/(z1-z0))
            return w0+t*(w1-w0),f0+t*(f1-f0),b0+t*(b1-b0)
    return sections[-1][1:]
def surface(x,z,rear=False):
    w,f,b=skull(z)
    y=(f+b)/2 + (-1 if rear else 1)*(f-b)/2*max(0,1-(x/w)**2)**.39
    if rear:return y
    u=abs(x)
    y+=.016*gauss(u-.085,z+.043,.042,.036)
    y-=.016*gauss(u-.057,z-.001,.037,.023)
    y+=.008*gauss(u-.057,z-.031,.043,.017)
    y+=.028*gauss(u,z+.015,.019,.047)
    y+=.038*gauss(u,z+.046,.026,.022)
    y+=.021*gauss(u-.023,z+.056,.012,.014)
    y+=.007*gauss(u,z+.109,.047,.031)
    y-=.005*gauss(u-.046-.4*(z+.082)*-1,z+.087,.006,.02)
    return y
def on_face(x,z,h=0):
    return V((x,surface(x,z)+h,z))
def facecolor(x,z,rear):
    u=abs(x)
    c=mix('ed9f6b','ffbe8b',gauss(u,z-.034,.091,.149))
    c=mix(c,'da6b51',.63*gauss(u-.092,z+.049,.034,.029)+.65*gauss(u,z+.053,.04,.021))
    c=mix(c,'ac573a',.6*gauss(u-.053,z-.001,.042,.026))
    c=mix(c,'bc593f',.36*gauss(u-.054,z+.077,.021,.032))
    c=mix(c,skin2,.41*gauss(u,z+.069,.03,.008))
    if rear:return skin2
    beard=clamp((u-.067)*12+(-z-.088)*17)*.94
    beard=max(beard,.57*gauss(u-.026,z+.084,.038,.011))
    beard=max(beard,.47*gauss(u-.132,z+.061,.012,.05))
    return mix(c,'3b2530',beard*(.85+.18*random.random()))
rings=[]
for z,w,f,b in sections:
    ring=[]
    for i in range(-27,45):
        theta=i*pi/54 if i<=27 else pi/2+(i-27)*pi/18
        x=w*sin(theta)
        ring.append(vert((x,surface(x,z,i>27),z),facecolor(x,z,i>27)))
    rings.append(ring)
connect(rings)
for s in [-1,1]:
    def eye(u,v,pad=0):
        x=s*(.057+.039*u)
        z=.001+.003*u+(.018 if v>0 else .012)*v*max(.001,1-u*u)**.64
        y=.159-.012*u-.006*u*u+.008*(1-v*v)*(1-u*u)
        return V((x,y+pad,z))
    # Almond-shaped whites with eyelids closed around the edges.
    lids=[]
    for i in range(17):
        u=i/8-1
        ring=[]
        for j in range(9):
            c=mix('fff9da','bfa192',.36*abs(u)+.32*abs(j/4-1))
            ring.append(vert(eye(u,j/4-1),c))
        ring.append(vert(eye(u,1,-.018),skin2))
        ring.append(vert(eye(u,-1,-.018),skin2))
        lids.append(ring)
    connect(lids)
    for v in [-1,1]:
        path=[eye(i/8-1,v,.0006) for i in range(17)]
        pipe(path,.0037 if v>0 else .0027,'61392f' if v>0 else 'be624c',7)
        outer=[V((x,y-.001,z+.004*v)) for x,y,z in path]
        pipe(outer,.0046,'ee9e67' if v<0 else 'db875e',7)
    eyeRot=rot(0,0,-s*18)
    pupil=eye(-.1,.07,.0006)
    ball(pupil,(.014,.004,.014),'402020',18,8,eyeRot)
    ball(pupil+eyeRot@V((0,.003,0)),(.013,.0035,.013),'8c4c26',16,8,eyeRot)
    ball(pupil+eyeRot@V((0,.0056,.001)),(.008,.0027,.009),'1d1b27',16,8,eyeRot)
    ball(pupil+eyeRot@V((-.003,.009,.006)),(.0034,.002,.0034),white,10,5)
    ball(pupil+eyeRot@V((.004,.008,-.006)),(.002,.001,.002),eggshell,8,4)
    # Uneven brow angle and under-eye creases give the courier a tense expression.
    brow=[on_face(s*x,z+(.007 if s<0 else .001),.006) for x,z in [(.012,.031),(.031,.037),(.058,.041),(.083,.039),(.102,.03),(.114,.019)]]
    sweep(brow,[.005,.009,.009,.007,.004,.001],hair,10,17)
    sweep([p+V((0,.005,.004)) for p in brow],[.001,.003,.003,.002,.001],hair2,6,12)
    sweep([on_face(s*x,z,.001) for x,z in [(.03,-.022),(.056,-.026),(.084,-.021),(.103,-.012)]],[.0005,.0015,.001,.0005],skin2,5,10)
    sweep([on_face(s*x,z,.001) for x,z in [(.038,-.064),(.052,-.079),(.064,-.096)]],[.0005,.0015,.0005],'ab5538',5,9)
    ball(on_face(s*.017,-.061,.001),(.009,.005,.0035),'692e24',10,5,rot(0,-14*s,-s*10))
    # Folded outer ear and tragus
    ball((s*.143,-.004,-.043),(.029,.03,.053),'d47754',16,8,rot(-17,0,-s*15))
    ball((s*.159,.007,-.043),(.014,.019,.035),'aa4932',14,8,rot(-17,0,-s*15))
    sweep([(s*.158,-.009,-.071),(s*.172,-.019,-.034),(s*.168,-.011,-.004),(s*.154,.006,.001),(s*.149,.014,-.018)],
          [.002,.006,.006,.005,.003],skin,7,14)
    ball((s*.16,.024,-.051),(.009,.008,.01),skin,10,6)
    # Helmet webbing and adjustable chin strap
    sweep([(s*.134,-.107,-.004),(s*.151,-.053,-.073),(s*.122,.014,-.122),(s*.088,.057,-.174),(s*.041,.076,-.189),(0,.078,-.197)],.01,shadow,8,15)
    sweep([(s*.15,.051,.056),(s*.146,.049,.004),(s*.14,.043,-.063),(s*.119,.029,-.128)],.009,black,8,10)
    block((s*.129,.033,-.11),(.025,.038,.029),metal)
    block((s*.143,.035,-.112),(.007,.021,.016),black)
# Curved lip profile and teeth
def mouth(u,v,h=0):
    x=.053*u
    rise=.004*u-.007*u*u
    z=-.108+rise+v*(.016+.002*u-.001*cos(u*pi*2))*max(0,1-u*u)**.55
    return on_face(x,z,.004+h)
rings=[]
for i in range(21):
    u=i/10-1
    rings.append([vert(mouth(u,v,h),c) for v,h,c in [(-1,0,'803338'),(-.64,.001,'702329'),(0,.001,'390f1e'),(1,0,'43101c'),(1,-.011,skin),(-1,-.011,skin)]])
connect(rings)
for v in [-1,1]:
    sweep([mouth(i/10-1,v,.001) for i in range(21)],[.001,.004,.005,.003,.001] if v<0 else [.001,.003,.002,.003,.001],'d77156' if v<0 else '91392e',7,20)
for i in range(-3,4):
    u=.218*i
    block(mouth(u,.6,.002),(.012,.003,.011*(1-.5*u*u)),cream,.22,rot(0,-7*u,-21*u))
# Painted and sculpted five o'clock shadow. The shortest hairs are flush with the skin.
for i in range(340):
    z=random.uniform(-.189,-.062)
    x=random.uniform(-.96,.96)*skull(z)[0]
    if abs(x)<.065 and z>-.145:continue
    if abs(x)<.122-(z+.07)*-.87:continue
    rod(on_face(x,z,.0003),on_face(x+.001,z-.003,.0007),(.0007,.00025),'51332f',3)
# Waves layered in curved locks, with alternating flyaways and chestnut highlights.
ball((0,-.071,.003),(.147,.12,.143),hair,24,12)
for i in range(26):
    a=.92*pi*(i/25-.5)
    r=random.random()
    h=random.random()
    offset=.017*r
    side=1 if a>0 else -1
    top=.042+.015*h
    base=-.112+.039*abs(a)/1.57-.033*r
    def lock(u,d=0):
        curve=a+.135*sin(6*u+.81+h*2)+.066*(h-.5)+d
        width=.131+offset+.014*sin(7*u+3.0)-.014*u
        depth=.135+offset+.018*sin(7*u+3.0)+.025*u
        return V((width*sin(curve),-depth*cos(curve)-.018*(1-abs(sin(curve)))-.005,top+(base-top)*u))
    c=random.choice(['271924','34212a','38262b','472b29','2d2027'])
    path=[lock(u/8) for u in range(9)]
    sweep(path,[.018,.024,.027,.029,.027,.016,.0005],c,8,11)
    for j in [-1,1]:
        pts=[]
        for k in range(8):
            f=k/7
            p=lock(f,.046*j)
            p+=V((sin(a),-cos(a),0))*(.011+.02*sin(f*pi))
            pts.append(p)
        sweep(pts,[.001,.0024,.002,.001,.0003],random.choice(['714b3e','59362e','1e1721']),5,9)
for s in [-1,1]:
    for j in range(4):
        path=[(s*(.12+.004*j),.063-j*.013,.072),(s*(.139+.004*j),.057-j*.011,.029),
              (s*(.135+.004*j),.05-j*.007,-.016),(s*(.138+.001*j),.043-j*.004,-.049-.006*j)]
        sweep(path,[.023,.015,.013,.001],hair if j%2 else hair2,8,9)
# Vented helmet. Raised aerodynamic lobes leave recessed dark channels.
R=rot(13)
def H(x,y,z): return V((0,-.016,.082))+R@V((x,y,z))
loft(H(0,0,0),[
    (-.052,.172,.208,shadow),(-.035,.194,.232,metal),(-.008,.199,.239,shadow),(.008,.188,.23,ink),
    (.053,.184,.22,black),(.106,.151,.183,shadow),(.146,.102,.107,ink),(.162,.025,.03,ink)],28,R,p=.9)
loft(H(0,0,0),[
    (-.041,.19,.231,shadow),(-.035,.195,.234,metal),(-.032,.195,.237,'bccbd5'),(-.027,.196,.24,cream),(-.008,.202,.246,white),
    (.002,.202,.248,white),(.013,.201,.244,eggshell),(.028,.195,.234,'ccd7de'),(.044,.17,.219,ink)],48,R,p=.9)
for k in range(-3,4):
    a=k*.419
    rings=[]
    for i in range(25):
        t=i*pi/24
        width=.231-.084*abs(sin(t))**.51
        if abs(k)==3: width+=.075
        if k==0: width*=1.1
        ring=[]
        for j in range(12):
            u=tau*j/12
            angle=a+sp(cos(u),.57)*width
            h=sp(sin(u),.58)
            y=-cos(t)*(.232+h*.016)
            x=sin(angle)*sin(t)*(.19+h*.017)
            z=cos(angle)*sin(t)*(.166+h*.015)+.006
            c=white if h>.25 else (eggshell if h>-.15 else chrome)
            ring.append(vert(H(x,y,z),c))
        rings.append(ring)
    connect(rings)
for s in [-1,1]:
    sweep([H(.195*s,.044,.021),H(.19*s,-.067,.019),H(.159*s,-.155,.017),H(.101*s,-.215,.014),H(.049*s,-.238,.01)],[.001,.008,.01,.008,.008],teal,8,16)
    # Striping and small reflective dots on the side shell.
    for i in range(3):
        q=R@rot(0,0,s*(33+i*7))
        a=.57+i*.132
        block(H(s*.209*sin(a),-.25*cos(a),-.012),(.011,.005,.013),'7e96b0',.18,q)
    pts=[H(.202*s*sin(a),-.248*cos(a),-.023) for a in [.49,.8,1.15,1.5,1.85,2.1,2.46]]
    sweep(pts,[.001,.0018,.003,.003,.002,.001,.0005],chrome,6,16)
    for k in [1,2]:
        pts=[]
        for i in range(18):
            t=.23+2.47*i/17
            a=k*.419
            pts.append(H(s*.208*sin(a)*sin(t),-.249*cos(t),.182*cos(a)*sin(t)+.006))
        sweep(pts,[.001,.002,.0028,.003,.001,.0003],'c2d0d5',6,18)
block(H(0,-.23,-.025),(.145,.044,.055),ink,.106,R)
block(H(0,-.254,-.021),(.104,.019,.034),'b11222',.13,R)
for i in range(-2,3):
    block(H(i*.019,-.265,-.021),(.014,.009,.017),red2,.18,R)
    block(H(i*.019,-.27,-.021),(.009,.005,.009),'ffb892',.15,R)
for s in [-1,1]:
    rod(H(s*.062,-.25,-.024),H(s*.062,-.256,-.024),.006,metal,10)
    rod(H(s*.062,-.256,-.024),H(s*.062,-.257,-.024),.003,shadow,6)
finish()
if not os.environ.get('QUICK'):
    for obj in bpy.data.objects:
        occlude(obj)
bpy.ops.export_scene.gltf(filepath=out_path, export_format='GLB', export_texcoords=False, export_animations=False, export_vertex_color='ACTIVE',export_yup=True)
print('Mesh stats:',sum(len(o.data.vertices) for o in bpy.data.objects),'vertices,',sum(len(p.vertices)-2 for o in bpy.data.objects for p in o.data.polygons),'triangles')

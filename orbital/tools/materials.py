"""Bake original seamless game materials. Optional offline authoring tool.
Uses Python, NumPy and Pillow. No files are required at runtime except the small WebP atlases."""
import math, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
out=Path(__file__).resolve().parent.parent/'surfaces'
out.mkdir(exist_ok=True)
R=random.Random(1384)
U=R.uniform
rng=np.random.default_rng(4382)
def col(c,k=1):
    if isinstance(c,str): c=bytes.fromhex(c)
    return tuple(min(255,max(0,round(v*k))) for v in c)
def field(n,rx,ry=None):
    a=rng.normal(size=(ry or rx,rx)).astype(np.float32)
    b=np.pad(a,((2,2),(2,2)),mode='wrap')
    w,h=round(2*n/rx),round(2*n/(ry or rx))
    return np.asarray(Image.fromarray(b).resize((n+w*2,n+h*2),Image.Resampling.BICUBIC))[h:h+n,w:w+n]
def material(base,light):
    return Image.fromarray(np.clip(np.asarray(base)+light[:,:,None],0,255).astype('uint8'))
def save(im,name,q):
    im.save(out/(name+'.webp'),quality=q,method=6)
S=384
atlas=Image.new('RGB',(S*4,S*4))
# Window spacing is measured in metres by the renderer. Each panel includes
# a shallow reveal, an inner frame, glazing and blinds at varying heights.
def elevation(k):
    wall,glass,nx,ny,margin,head,sill=[
    ('a9b7bc','587587',24,12,1,1,2),('c4c6c1','536976',16,12,1,6,5),
    ('c1bbac','43515a',12,12,5,7,7),('ced0ce','637579',16,12,3,3,7),
    ('64787c','334853',24,12,1,1,3),('ddd5be','515e63',12,12,7,5,6),
    ('a1b0ad','476869',16,12,1,2,4),('a07c69','474d52',12,12,6,5,7),
    ('e2e0d6','546975',12,12,3,2,5),('506679','344e66',24,12,1,1,1),
    ('c0c0b9','596877',16,12,4,4,6),('acab9f','3d5159',12,12,3,5,5),
    ('676361','474e54',8,4,2,10,6),('454b51','32404c',12,4,1,17,3),
    ('aa9d89','394649',8,4,5,10,6),('a4acae','465868',16,8,1,1,1)][k]
    im=Image.new('RGB',(S,S),col(wall));d=ImageDraw.Draw(im)
    a,b=S//nx,S//ny
    def rect(x,y,w,h,c,f=1):
        d.rectangle((x,y,x+w-1,y+h-1),fill=col(c,f))
    isGlass=k in (0,1,4,6,9,15)
    sky=field(S,6,2)*16+field(S,14,4)*6
    for iy in range(ny):
        y=iy*b
        rect(0,y,S,1,wall,.59)
        rect(0,y+1,S,1,wall,1.1)
        fl=U(.90,1.12)
        for ix in range(nx):
            x=ix*a
            if k==7:
                for j in range(0,b,3):
                    for u in (0,a//2):rect(x+u,y+j,a//2-1,2,wall,U(.89,1.09))
            rect(x,y,1,b,wall,.83)
            X=x+margin;Y=y+head;w=a-margin*2;h=b-head-sill
            rect(X-1,Y-1,w+2,h+3,wall,1.1)
            rect(X-1,Y-1,w+1,h+1,wall,.49)
            rect(X,Y,w,h,glass,.59)
            lit=R.random()<(.028 if k<12 else .26)
            pane=col(glass,U(.77,1.18)*fl)
            if lit:pane=col(R.choice(['dbc59e','f9e1b2','f8dcaf','dfcead']),U(.78,1.07))
            for j in range(h-2):
                skyVal=sky[Y+j,X]/115 if isGlass else 0
                rect(X+1,Y+1+j,w-2,1,pane,1.11-j/h*.24+skyVal)
            if R.random()<(.39 if not isGlass else .17):
                end=int(U(.13,.84)*h)
                curtain=col('a8a7a0',U(.68,1.18))
                for l in range(1,end):
                    rect(X+1,Y+l,w-2,1,curtain,.82+(l%2)*.12)
            if k not in (0,4,9):
                rect(X+w//2,Y,1,h,wall,.73)
                rect(X,Y+h//3,w,1,glass,.75)
            rect(X,Y,w,2 if not isGlass else 1,glass,.45)
            rect(X,Y+h,w,1,wall,1.12)
            if isGlass and (ix%4==0 or k==6):
                rect(x,y,1,b,'d8dcdb')
            if k in (3,5,8,11,14) and ix%3!=2:
                rect(x,y+b-10,a,10,'33332e',1.2)
                rect(x,y+b-9,a,6,'798385')
                for u in range(0,a,4):rect(x+u,y+b-10,1,7,wall,.71)
                rect(x,y+b-10,a,1,wall,1.16)
                rect(x,y+b-4,a,4,wall,.88)
                rect(x,y+b-4,a,1,wall,1.12)
            if k in (2,7,10,11) and R.random()<.21:
                rect(x+a-12,y+b-9,11,9,'383733')
                rect(x+a-11,y+b-9,10,7,'bcb7a5')
                d.ellipse((x+a-10,y+b-8,x+a-6,y+b-4), fill='#626361')
            if k in (12,13,14):
                # Retail frontage with glazing, interior lighting, entrance and signage.
                rect(x,y,a,15,R.choice(['272f34','424947','815046','2e474e','cdbda2']))
                rect(x,y+15,a,4,'171e21')
                for j in range(4,a-4,5):
                    if R.random()<.7:rect(x+j,y+5,3,5,'d1c9ad',U(.8,1.2))
                rect(x+4,y+21,a-8,2,'f0cf97')
                rect(x+a//2,y+24,2,68,'d2caba')
                for _ in range(9):
                    rect(x+R.randrange(2,a-6),y+R.randrange(52,86),4,5,R.choice(['5e6156','a89a70','8d5948','7e8780']))
                rect(x,y+89,a,7,'414547')
        if k in (1,6,8):rect(0,y+b-2,S,2,wall,.75)
    return material(im,field(S,36,3)*2+field(S,4)*2.8+field(S,S)*3)
for k in range(16):
    atlas.paste(elevation(k),((k%4)*S,(k//4)*S))
save(atlas,'walls',89)
# Pavement, kerbs, lane paint, gratings, tar seams and zebra crossings.
N=768
road=Image.new('RGB',(N,N),'#575859')
for quarter in range(4):
    d=ImageDraw.Draw(road)
    for y in range(55):
        v=92-9*math.exp(-((y-26)/14)**2)+3*math.cos(y*.33)
        d.line((55,y,712,y),fill=col((v,v+.7,v+1)))
    for x in range(92,670,72):
        d.rectangle((x,0,x+31,1),fill='#d3c69d')
    for y,c in [(50,'414347'),(51,'414347'),(52,'353739'),(53,'90908b'),(55,'b8b4ab'),(56,'aaa9a3')]:
        d.line((71,y,696,y),fill='#'+c,width=2)
    for x in range(72,696,36):
        d.line((x,54,x,57),fill='#686965')
    for x in [191,574]:
        d.rectangle((x,43,x+16,50),fill='#383936')
        for j in range(8):d.line((x+2*j,44,x+2*j,49),fill='#666862')
    d.line((123,47,643,47),fill='#c1a870',width=2)
    for y in range(4,49,9):
        for x in [76,664]:
            d.rectangle((x,y,x+27,y+3),fill='#dedbd1')
    d.rectangle((110,1,112,49),fill='#dbdad0')
    d.polygon([(139,28),(151,23),(151,26),(166,26),(166,30),(151,30),(151,33)],fill='#ccc9c1')
    d.ellipse((442,19,454,31),fill='#37393a',outline='#81817c')
    d.arc((445,22,451,28),0,360,fill='#646660')
    road=road.transpose(Image.Transpose.ROTATE_90)
d=ImageDraw.Draw(road)
d.rounded_rectangle((54,54,713,713),21,fill='#aaa89f',outline='#cdcdc5',width=3)
d.rounded_rectangle((58,58,709,709),18,outline='#8f8e86',width=1)
for y in range(60,709,12):
    for x in range(60,707,16):
        if ((x<70 or x>683) and (y<69 or y>683)):continue
        d.rectangle((x,y,x+14,y+10),fill=col('b5b2aa',U(.93,1.04)))
for _ in range(4):
    d=ImageDraw.Draw(road)
    for x in [78,660]:
        d.rectangle((x,57,x+27,63),fill='#d4ae6d')
    road=road.transpose(Image.Transpose.ROTATE_90)
save(material(road,field(N,7)*2+field(N,55)*2+field(N,N)*4.4),'streets',86)
N=512
meadow=field(N,3)*6+field(N,8)*7+field(N,28)*6+field(N,100)*6+field(N,N)*9
save(material([116,126,85],meadow),'field',77)
# Slanting surface normals and sun glints.
wave=field(N,12,108)*.6+field(N,35,260)*.44+field(N,48,N)*.41+field(N,5,52)*.25
save(material([86,113,122],field(N,5)*5+wave*12+np.maximum(0,wave-1.25)**2*33),'sea',84)
roof=Image.new('RGB',(512,512),'#a5a49f')
d=ImageDraw.Draw(roof)
for x in range(0,512,64):
    for y in range(0,512,64):
        d.rectangle((x,y,x+62,y+62),fill=col('b4b2aa',U(.93,1.06)))
for x,y,a,b in [(30,112,210,15),(187,85,9,201),(176,275,225,8),(320,160,7,300)]:
    d.rectangle((x+4,y+7,x+a+7,y+b+10),fill='#686862')
    d.rectangle((x,y,x+a,y+b),fill='#d2d2cb',outline='#878784')
for x,y in [(35,32),(382,121),(382,282),(223,148)]:
    d.rectangle((x+12,y+16,x+98,y+159),fill='#71726e')
    d.rectangle((x,y,x+84,y+138),fill='#bdbeba',outline='#e4e3dc',width=3)
    for j in [9,73]:
        d.ellipse((x+14,y+j,x+70,y+j+56),fill='#505659',outline='#8a8d8c',width=3)
        for deg in range(0,360,45):d.pieslice((x+17,y+j+3,x+67,y+j+53),deg,deg+24,fill='#757876')
        for r in range(4,28,5):d.ellipse((x+42-r,y+j+28-r,x+42+r,y+j+28+r),outline='#464b4d')
save(material(roof,field(512,13)*5+field(512,512)*6),'mechanical',87)
# Canopy clusters with gaps, shaded from the top left. Colour and species
# vary separately, so whole parks can share one 1024 x 256 texture.
canopy=Image.new('RGBA',(1024,256))
for species in range(4):
    tree=Image.new('RGBA',(256,256));d=ImageDraw.Draw(tree)
    base=[(83,101,60),(84,104,76),(107,119,68),(78,95,62)][species]
    d.line([(129,254),(127,188),(123,131)],fill='#514539',width=7)
    d.line([(126,254),(125,191),(120,132)],fill='#a2957e',width=2)
    leaves=[]
    for k in range(65):
        t=k*2.4
        rr=U(.2,1)**.5
        x=math.cos(t)*rr*82
        y=math.sin(t)*rr*75
        if species==3:x*=1-.56*max(0,-y/77)
        x+=128;y+=108
        d.line([(127,210-R.randrange(40)),(x*.47+127*.53,y*.41+179*.59),(x,y)],fill='#56493b',width=R.randrange(1,4))
        b=(1.41-.0018*x-.002*y)*U(.8,1.2)
        for n in range(8):
            a=U(0,6.28);cx=x+math.cos(a)*U(0,22);cy=y+math.sin(a)*U(0,17)
            leaves.append((U(0,1),cx,cy,b*U(.84,1.12)))
    for _,cx,cy,k in sorted(leaves):
        r=U(8,17)
        for j in range(54):
            a=U(0,6.28);s=U(0,1)**.55;dx=s*math.cos(a);dy=s*math.sin(a);x=cx+dx*r;y=cy+dy*r
            lit=k*U(.72,1.22)*(.99-.25*dx-.32*dy)
            if j<8:lit*=.73
            w=U(1.2,4.2) if j>8 else 6.5
            d.ellipse((x-w,y-w*.7,x+w,y+w*.7),fill=col(base,lit))
    canopy.paste(tree,(species*256,0))
save(canopy,'canopy',84)
N=192
xx,yy=np.mgrid[-1:1:192j,-1:1:192j]
a=field(N,5)*.51+field(N,10)*.3+field(N,24)*.17+field(N,42)*.09+field(N,90)*.06
d=xx*xx+yy*yy
density=np.clip(1-d*1.05+.22*a,0,1)*np.maximum(0,1-d)**.45
light=135-yy*37-xx*65+a*26
save(Image.fromarray(np.clip(np.stack((light*.99,light*.97,light*.94,density*212),axis=-1),0,255).astype('uint8')),'vapour',84)

# A second local street tile keeps the kerbs continuous at garden edges.
side=592
garden=road.copy()
garden.paste(material([114,123,85],meadow).resize((side,side)),(88,88))
d=ImageDraw.Draw(garden)
for a,b in [((88,88),(680,680)),((88,680),(680,88)),((88,384),(680,384)),((384,88),(384,680))]:
    d.line([a,b],fill='#8c866e',width=21)
    d.line([a,b],fill='#bcb5a3',width=18)
save(material(garden,field(768,7)*2+field(768,55)*2+field(768,768)*4.4),'park',81)

# Model-space surface of a cinder cone. Ridges and rim follow the same
# periodic height field as terrain.js so daylight hits each gully consistently.
N=768
z,x=np.mgrid[-1.2:1.2:768j,-1.2:1.2:768j]
r=np.hypot(x,z)
a=np.arctan2(z,x)
s=np.sin
gully=s(a*9+r*4)*.054+s(a*6-r*6)*.056+s(a*19+r*6)*.034+s(a*32-r*7)*.013
w=r/(1+gully+.045*s(3*a))
h=np.maximum(0,(1-w)/.8)**1.47*(1+gully*.67+.045*s(a*3))
h=np.where(w<.2,.75+1.2*w+gully*.33,h)
noise=field(N,10)*.75+field(N,25)*.46+field(N,50)*.25+field(N,120)*.15+field(N,300)*.06
h+=.043*noise
gz,gx=np.gradient(h*210)
sun=np.clip((.72+gx*.85-gz*.54)/np.sqrt(1+gx*gx+gz*gz),-.8,1.3)
ash=field(N,320)*7+field(N,N)*13
light=32*sun+ash+noise*8+23*h-12
basalt=np.stack([light+84,light+78,light+73],axis=-1)
hot=np.clip((.157-w+noise*.024)*58,0,1)
for i,angle in enumerate([.41,1.1,2.04,2.36,-.83,-2.2]):
    dist=abs(a-angle-.088*s(19*w+2*i)-.026*s(64*w)-.032*noise)*r
    hot=np.maximum(hot,np.clip((.015-.012*r-dist)*144,0,1)*np.clip((.58+i%3*.12-w)*13,0,1))
lava=np.stack([np.minimum(255,245+ash),87+noise*62+ash,14+ash*.54],axis=-1)
crust=np.clip(hot*(.88+field(N,187)*.21),0,1)[:,:,None]
save(Image.fromarray(np.clip(basalt*(1-crust)+lava*crust,0,255).astype('uint8')),'crater',86)

# Broken concrete, dust and residual floor slabs for collapsed lots.
N=384
rubble=material([99,95,88],field(N,6)*12+field(N,25)*4+field(N,N)*13)
d=ImageDraw.Draw(rubble)
for i in range(2300):
    a=U(0,6.28)
    x=U(0,N)
    y=U(0,N)
    L=U(2,27)
    B=L*U(.16,.7)
    k=U(.57,1.68)
    def slab(u,v):
        return [(u+p*math.cos(a)-q*math.sin(a),v+p*math.sin(a)+q*math.cos(a)) for p,q in [(0,0),(L,0),(L*U(.6,1),B),(0,B)]]
    d.polygon(slab(x+3,y-2),fill='#41403e')
    d.polygon(slab(x,y),fill=col('6f6a63',k))
save(material(rubble,field(N,N)*9),'rubble',76)
# Mountain crags, with exposed faces and lower belts of scrub.
N=512
z,x=np.mgrid[-1:1:512j,-1:1:512j]
r=np.hypot(x,z)
a=np.arctan2(z,x)
noise=field(N,8)*.6+field(N,22)*.26+field(N,53)*.14+field(N,107)*.075
h=np.maximum(0,1-r+.14*noise+.059*s(13*a+r*3)*r+.049*s(6*a+1)*r)
gz,gx=np.gradient(h*160)
sun=np.clip((.6+gx*.98-gz*.53)/np.sqrt(1+gx*gx+gz*gz),-.8,1.3)
light=36*sun+noise*12+field(N,N)*13
scrub=np.clip((.57-h+noise*.32)*4.9,0,1)[:,:,None]
base=np.asarray([130,124,113])*(1-scrub)+np.asarray([74,84,57])*scrub
save(material(base,light),'ridge',81)

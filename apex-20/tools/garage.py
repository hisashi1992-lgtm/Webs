import json
import bpy as b, sys,math,mathutils,os
from math import *
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=64;s.cycles.max_bounces=4;s.cycles.use_denoising=False
s.render.resolution_percentage=100;s.render.resolution_x=1188;s.render.resolution_y=540
s.render.image_settings.file_format='WEBP';s.render.image_settings.quality=82;s.render.film_transparent=True
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.view_settings.exposure=-.82;s.world=b.data.worlds.new('space');s.world.color=(.055,.067,.093)
def rgb(c):
 return tuple((i/255)**2.2 for i in bytes.fromhex(c))+(1,)
def mat(c,m=.2,r=.25,coat=0):
 a=b.data.materials.new(c);a.use_nodes=True;p=a.node_tree.nodes.get('Principled BSDF').inputs
 p['Base Color'].default_value=rgb(c);p['Metallic'].default_value=m;p['Roughness'].default_value=r;p['Coat Weight'].default_value=coat
 return a
def paint(a,c):
 a.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=rgb(c)
body=mat('eb0d14',.53,.24,.42);accent=mat('fff1d9',.38,.2,.36);ink=mat('ffffff',.3);carbon=mat('191b21',.48,.29);dark=mat('09090a',.07,.46);tire=mat('111116',.015,.69);rim=mat('343944',.78,.28);silver=mat('a9b3bb',.89,.21);side=mat('ff2824',.13,.41);yellow=mat('ffbf19',.3,.23);black=mat('10111b',.71,.13)
def fin(o,m,bev=0):
 o.data.materials.append(m)
 if bev:
  z=o.modifiers.new('Bevel','BEVEL');z.width=bev;z.segments=3
  o.modifiers.new('normal','WEIGHTED_NORMAL')
 return o
def cube(p,size,m=carbon,bev=.009,r=0):
 b.ops.mesh.primitive_cube_add(size=1,location=p);o=b.context.object;o.dimensions=size;b.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler[1]=r
 return fin(o,m,bev)
def tube(a,d,r,m=carbon):
 v=Vector(d)-Vector(a);b.ops.mesh.primitive_cylinder_add(radius=r,depth=v.length,vertices=20,location=Vector(a)+.5*v)
 o=b.context.object;o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
 return fin(o,m,min(.005,r/3))
def obj(p,f,m,smooth=False,bev=0):
 mesh=b.data.meshes.new('body');mesh.from_pydata(p,[],f);mesh.update()
 o=b.data.objects.new('panel',mesh);s.collection.objects.link(o)
 for f in mesh.polygons:f.use_smooth=smooth
 return fin(o,m,bev)
def ext(r,cy,w,m):
 n=len(r);p=[(x,cy+a*w/2,z)for a in [-1,1] for x,z in r];faces=[list(range(n)),list(range(n,n*2))[::-1]]+[(i,i+n,(i+1)%n+n,(i+1)%n)for i in range(n)]
 return obj(p,faces,m,False,.006)
def loft(r,m,pow=.64,n=56):
 p=[];faces=[]
 for i,(x,y,w,l,h) in enumerate(r):
  for j in range(n):
   a=j*2*pi/n;sn=sin(a);cs=cos(a)
   p.append((x,y+w*copysign(abs(cs)**pow,cs),(l+h)*.5+(h-l)*.5*copysign(abs(sn)**pow,sn)))
   if i:
    k=i*n+j;u=i*n+(j+1)%n;faces.append((k-n,u-n,u,k))
 o=obj(p,faces,m,True)
 mod=o.modifiers.new('body','SUBSURF');mod.levels=1;mod.render_levels=2
 return o
def tyre(x,y,z,side,prof,m,n=112):
 p=[];f=[]
 for i,(d,r) in enumerate(prof):
  for j in range(n):
   a=j*2*pi/n;p.append((x+r*sin(a),y+side*d,z+r*cos(a)))
   if i:
    k=i*n+j;u=i*n+(j+1)%n;face=[k-n,u-n,u,k];f.append(face if side==1 else face[::-1])
 obj(p,f,m,True)
def label(txt,p,size,rot=(pi/2,0,0),m=ink,shear=.19):
 b.ops.object.text_add(location=p,rotation=rot)
 o=b.context.object;o.data.body=txt;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=size;o.data.shear=shear;o.data.extrude=.0009;o.data.offset=.001
 return fin(o,m)
# The decal UVs follow the surface of each part. The livery is defined in JS.
tiles={}
cover=mat('fafafa',.36,.21,.34)
flap=mat('fafafa',.34,.25,.42)
def uv(o,key,box,top=False,reverse=False):
 name=key+('R' if reverse else '')
 if name not in tiles:
  shader=mat('fafafa',.37,.24,.36)
  tree=shader.node_tree
  tex=tree.nodes.new('ShaderNodeTexImage');tex.extension='EXTEND'
  tree.links.new(tex.outputs[0],tree.nodes.get('Principled BSDF').inputs['Base Color'])
  tiles[name]=(shader,tex)
 o.data.materials[0]=tiles[name][0]
 coords=o.data.uv_layers.new(name='Panel')
 x0,x1,z0,z1=box
 for loop in o.data.loops:
  x,y,z=o.data.vertices[loop.vertex_index].co
  u,v=((-y+.295)/.59,(x-x0)/(x1-x0)) if top else ((x-x0)/(x1-x0),(z-z0)/(z1-z0))
  coords.data[loop.index].uv=(1-u if reverse else u,v)
 return o
# lower chassis / driver tub
cube((.12,0,.105),(3.18,1.79,.076),carbon,.032)
cube((1.93,0,.16),(.89,1.25,.16),carbon,.03)
uv(loft([(-2.89,0,.005,.17,.18),(-2.88,0,.117,.11,.238),(-2.62,0,.145,.15,.295),(-2.21,0,.17,.207,.391),(-1.84,0,.2,.24,.476),(-1.28,0,.26,.19,.582),(-.86,0,.304,.12,.636),(-.11,0,.345,.1,.657),(.84,0,.305,.12,.547),(2.06,0,.136,.16,.31)],body),'nose',(-2.89,-.95,0,0),True)
uv(loft([(-.015,0,.14,.38,.736),(.17,0,.26,.24,.99),(.41,0,.307,.264,.97),(.97,0,.24,.16,.754),(1.66,0,.187,.149,.48),(2.2,0,.11,.18,.265)],body,.9),'cover',(0,2.2,.18,1.045))
uv(ext([(.24,.62),(.84,.715),(1.8,.405),(1.75,.588),(.34,1.005)],0,.054,body),'cover',(0,2.2,.18,1.045))
loft([(.025,0,.12,.838,.95),(.095,0,.175,.786,1.014),(.244,0,.189,.78,1.021),(.446,0,.17,.784,.961)],cover)
loft([(.002,0,.024,.884,.89),(.011,0,.122,.83,.972),(.11,0,.126,.83,.984)],dark,.81)
cube((.214,0,1.028),(.139,.095,.09),carbon,.02);cube((.192,0,1.085),(.091,.411,.058),black,.02);cube((.189,0,1.109),(.109,.18,.031),yellow,.011)
loft([(-.916,0,.086,.561,.607),(-.692,0,.251,.568,.669),(-.32,0,.29,.535,.659),(.139,0,.226,.575,.69)],dark)
tube((-.893,0,.57),(-.728,0,.841),.028,carbon)
loft([(-1.145,0,.05,.569,.578),(-1.012,0,.23,.58,.633),(-.75,0,.256,.588,.661),(-.617,0,.097,.579,.662)],black)
# suspension / axle / floor / mirrors
for k in [-1,1]:
 for j in range(21):
  def t(a):return (-.404-.367*cos(a),k*.318*sin(a),.846-.019*sin(a))
  tube(t(j*pi/42),t((j+1)*pi/42),.027,carbon)
 tube(t(pi/2),(.075,k*.253,.766),.027,carbon);tube((.075,k*.253,.766),(.21,k*.161,.539),.037,carbon)
 def pod(x,y,w,l,h):return (x,k*y,w,l,h)
 uv(loft([pod(-.836,.535,.203,.413,.47),pod(-.763,.55,.312,.337,.593),pod(-.444,.552,.346,.232,.621),pod(.18,.522,.356,.144,.568),pod(.71,.519,.295,.156,.41),pod(1.32,.393,.225,.137,.26),pod(1.6,.29,.141,.136,.15)],body,.47),'pod',(-.836,1.6,.136,.623),False,k>0)
 loft([pod(-.835,.568,.262,.403,.489),pod(-.817,.564,.27,.353,.553),pod(-.742,.56,.276,.323,.542)],dark,.49)
 cube((-.791,.565*k,.571),(.205,.599,.029),body,.013,-.17)
 cube((-.937,k*.561,.547),(.182,.613,.025),accent,.011,-.14)
 tube((-1.05,.226*k,.531),(-.906,.781*k,.684),.014,carbon);tube((-.685,.72*k,.562),(-.882,.801*k,.672),.012,body)
 cube((-.908,.756*k,.673),(.106,.21,.085),body,.029);cube((-.851,.758*k,.675),(.017,.174,.064),silver,.008)
 for j in range(8):
  cube((.007+j*.069,.47*k,.591-j*.014),(.024,.277,.022),carbon,.007,.2)
 for j in range(4):
  ext([(-1.41,.121),(-.582,.12),(-.8,.342),(-1.2,.334)],k*(.61+.085*j),.018,carbon)
 cube((-.12,.917*k,.144),(2.38,.049,.077),carbon,.013)
 cube((.03,.943*k,.162),(1.99,.012,.023),accent,.005)
 for j in range(4):
  x=-2.997+.139*j;h=.071+.039*j
  loft([(x,0,.99,h,h+.013),(x+.038,0,1.074,h-.012,h+.052),(x+.157,0,1.071,h+.036,h+.065),(x+.212,0,1.061,h+.083,h+.089)],carbon if j in [0,1,2] else body,.16,44) if k==-1 else None
 uv(ext([(-3.028,.049),(-2.297,.055),(-2.336,.35),(-2.73,.269),(-2.986,.213)],1.079*k,.04,body),'front',(-3.03,-2.29,.046,.35),False,k>0)
 cube((-2.671,1.099*k,.055),(.753,.148,.031),carbon,.009)
 cube((-2.465,.434*k,.193),(.225,.018,.131),carbon,.006)
 uv(ext([(2.036,.43),(2.398,.497),(2.567,.831),(2.577,1.08),(2.039,.998)],.608*k,.037,body),'end',(2.036,2.577,.43,1.08),False,k>0)
 cube((2.266,.147*k,.55),(.152,.036,.555),carbon,.015,-.12)
 for x,r,w,y in [(-1.774,.383,.171,.921),(1.657,.396,.211,.89)]:
  for h in [.261,.502]:
   for f in [-.46,.43]:
    tube((x+f,.156*k,h+.016),(x,y*k,h-.058),.024,carbon)
  tube((x-.02,.184*k,.205),(x+.03,.776*k,.536),.021,silver)
  tube((x-.39,.176*k,.412),(x-.078,.806*k,.41),.021,carbon)
  def wheel(a,m):tyre(x,y*k,r,k,a,m)
  wheel([(-w+.021,0),(-w,.269),(-w,r-.051),(-w+.013,r-.025),(-w+.029,r-.01),(-w+.058,r-.002),(-w+.085,r),(w-.085,r),(w-.057,r-.002),(w-.026,r-.01),(w-.009,r-.026),(w,r-.048),(w+.004,r-.076),(w,.25),(w-.02,.23)],tire)
  wheel([(w+.004,.314),(w+.005,.321),(w+.004,.327)],side)
  wheel([(w-.004,.264),(w+.001,.273),(w+.004,.277)],side)
  wheel([(w-.038,.01),(w-.009,.066),(w-.019,.12),(w-.027,.18),(w,.239),(w,.25),(w-.013,.259)],rim)
  wheel([(w-.016,.211),(w+.002,.219),(w+.002,.228),(w-.011,.237)],dark)
  wheel([(w-.021,.035),(w+.012,.047),(w+.011,.056),(w-.01,.061)],silver)
  tube((x,(y+w-.073)*k,r),(x,(y+w+.019)*k,r),.04,carbon)
  for j in range(12):
   a=j*pi/6
   cube((x+.17*sin(a),(y+w-.017)*k,r+.17*cos(a)),(.021,.011,.059),carbon,.004,a)
  if k<0:
   for txt,shift in [('P ZERO',0),('P I R E L L I',pi)]:
    for j,c in enumerate(txt):
     a=(j-(len(txt)-1)/2)*.155+shift
     label(c,(x+.296*sin(a),-y-w-.007,r+.296*cos(a)),.045,(pi/2,a,0),side)
cube((2.266,0,.756),(.48,1.196,.07),carbon,.031,-.267)
cube((2.438,0,.944),(.232,1.185,.074),flap,.019,-.816)
cube((2.508,0,1.039),(.102,1.197,.014),accent,.006,-.74)
cube((2.286,0,.588),(.241,1.195,.034),carbon,.016,-.3)
cube((2.262,0,.463),(.351,.151,.151),carbon,.036)



for k in [-1,1]:
 cube((2.27,.629*k,.58),(.321,.011,.025),accent,.004,-.14)

 for j in range(4):
  cube((-.96+j*.052,.702*k,.211),(.021,.201,.11),carbon,.004,.4)


 tube((-.582,.843*k,.292),(.32,.836*k,.234),.017,carbon)
 tube((-.17,.857*k,.28),(.67,.763*k,.226),.013,accent)
 cube((.901,.5*k,.266),(.562,.018,.046),carbon,.005,.18)
 for j in range(6):
  cube((-.95-j*.029,.25*k,.473-j*.006),(.011,.044,.106),accent,.004,-.46)



def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def light(pos,wat,c,w,h,t=(0,0,.33)):
 data=b.data.lights.new('light','AREA');data.energy=wat;data.shape='RECTANGLE';data.color=rgb(c)[:3];data.size=w;data.size_y=h
 o=b.data.objects.new('box',data);s.collection.objects.link(o);o.location=pos;aim(o,t);return data
light((-.1,0,5.2),520,'ffffff',6.7,1.32)
light((-1.1,3,2.8),880,'c5e6ff',7.9,.36)
light((-4.8,-3.3,2.1),355,'ffffff',4,.7)
light((3.5,-1,3.5),460,'ffe9da',3,1.3)
light((.9,-4.8,1.3),185,'d9eaff',3.5,1.14)
rimlight=light((2.7,2,.91),680,'ff4136',4,.56)
b.ops.object.camera_add(location=(-5.46,-8.43,3.19));cam=b.context.object;aim(cam,(-.603,0,.375));s.camera=cam;cam.data.lens=55.5
args=sys.argv[sys.argv.index('--')+1:]
directory=os.path.abspath(args[0])
teams=json.load(open(os.path.join(directory,'teams.json')))
for i in args[1:]:
 name,base,trim,top,wing=teams[int(i)]
 paint(body,base);paint(accent,trim);paint(cover,top);paint(flap,wing)
 rimlight.color=rgb(trim if i!='0' else 'ff4336')[:3]
 for key,(_,tex) in tiles.items():
  if tex.image:b.data.images.remove(tex.image)
  tex.image=b.data.images.load(os.path.join(directory,name+'-'+key+'.png'))
 s.render.filepath=os.path.join(directory,name+'.webp')
 b.ops.render.render(write_still=True)

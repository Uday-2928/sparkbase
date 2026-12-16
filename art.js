import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const canvas=document.querySelector('canvas')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.1,40)
camera.position.z=10
const studio=document.createElement('canvas')
studio.width=1024;studio.height=512
const ctx=studio.getContext('2d')
const grad=ctx.createLinearGradient(0,0,0,512)
;['#ffffff','#aaa','#141414','#f2f2f2','#363636','#999'].forEach((c,i)=>grad.addColorStop([0,.38,.49,.51,.72,1][i],c))
ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512)
for(const [x,y,w,h] of [[55,105,80,190],[415,70,115,180],[610,90,12,245],[735,100,78,210],[852,62,18,230],[220,270,120,50]]){
 ctx.fillStyle='white';ctx.fillRect(x,y,w,h)
}
const env=new T.CanvasTexture(studio)
env.mapping=T.EquirectangularReflectionMapping
env.colorSpace=T.SRGBColorSpace
scene.environment=env
function light(x,y,z,color,strength){
 const l=new T.DirectionalLight(color,strength);l.position.set(x,y,z);scene.add(l)
}
light(-4,6,3,0xffffff,2.3)
light(3,1,-4,0xffffff,3)
light(1,-4,1,0xcccccc,1)
const graphite=new T.MeshPhysicalMaterial({color:0x474747,metalness:.53,roughness:.23,clearcoat:1,clearcoatRoughness:.14})
const metal=new T.MeshStandardMaterial({color:0xeeeeee,metalness:1,roughness:.12,envMapIntensity:1.45})

const group=new T.Group(),objects=[new T.Group(),new T.Group()]
scene.add(group);group.add(objects[0])
function mesh(parent,geo,material,x=0,y=0,z=0){
 const m=new T.Mesh(geo,material);m.position.set(x,y,z);parent.add(m);return m
}
const knot=mesh(objects[0],new T.TorusKnotGeometry(1.18,.4,192,32),graphite)
knot.rotation.x=.55
for(let j=0;j<3;j++){
 const tile=mesh(objects[1],new RoundedBoxGeometry(2.95,.54,2.95,6,.2),j===1?metal:graphite,0,j*.82-.82)
 tile.rotation.y=.65+j*.12
}
objects[1].rotation.set(.5,0,-.2)
const ornaments=[]
function sparkle(x,y,r,angle){
 const p=[]
 for(let j=-40;j<=40;j++){
 const t=j/40;p.push(new T.Vector2(r*(.04+.96*(1-Math.sqrt(Math.abs(t)))**2),r*t))
 }
 const star=mesh(scene,new T.LatheGeometry(p,64),metal,x,y,.8)
 star.rotation.z=angle;ornaments.push(star)
}
sparkle(-1.85,1.48,.54,-.24)
sparkle(1.92,-1.19,.47,.24)
const ring=mesh(scene,new T.TorusGeometry(.35,.12,32,80),graphite,-2.05,-.74,.4)
ring.rotation.set(.5,.9,.4);ornaments.push(ring)
const orb=mesh(scene,new T.SphereGeometry(.18,40,24),metal,2.02,1.81)
ornaments.push(orb)
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let selected=0,drag=null,spin=0,target=0,last=0,visible=true
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight,a=w/h
 const half=Math.max(3.24,2.75/a)
 Object.assign(camera,{left:-half*a,right:half*a,top:half,bottom:-half})
 camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(w,h,false)
 draw()
}
function draw(){renderer.render(scene,camera)}
new ResizeObserver(resize).observe(canvas)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas)
canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(drag===null)return
 target+=(e.clientX-drag)*.012;drag=e.clientX
 if(reduced){group.rotation.y=target;draw()}
}
canvas.onlostpointercapture=()=>drag=null
document.querySelectorAll('.showcase .switch button').forEach((button,i)=>button.onclick=()=>{
 group.remove(objects[selected]);selected=(selected+1)%objects.length
 group.add(objects[selected]);target=0;spin=-.7;group.rotation.y=0
 document.querySelector('.showcase .switch output').firstChild.textContent='0'+(selected+1)+' / 02'
 draw()
})
resize()
if(!reduced)renderer.setAnimationLoop(ms=>{
 if(!visible||ms-last<32)return
 last=ms
 const t=ms*.001
 spin+=(target-spin)*.16
 group.rotation.y=spin+.16*Math.sin(t*.75)
 group.position.y=.07*Math.sin(t*1.5)
 ornaments.forEach((m,i)=>m.position.y+=.0018*Math.cos(t*1.4+i))
 ring.rotation.y=.9+.28*Math.sin(t)
 draw()
})



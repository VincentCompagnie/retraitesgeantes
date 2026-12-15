// Orthographic renders for the inventory and the three stand selectors.
// Run from the repository root with node art/portraits-hyper.mjs.
import {chromium} from 'playwright'
import {createServer} from 'vite'
import {existsSync} from 'node:fs'
import {mkdir, writeFile} from 'node:fs/promises'
const server=await createServer({server:{port:3322,host:'127.0.0.1',hmr:false}})
await server.listen()
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--enable-unsafe-swiftshader']})
try {
  const page=await browser.newPage()
  await page.route('**/src/main.js*',r=>r.fulfill({contentType:'text/javascript',body:'import "/src/style.css"'}))
  await page.goto(server.resolvedUrls.local[0])
  const artwork=await page.evaluate(async()=>{
    const {createStand,createLoot}=await import('/src/hyper-props.js')
    const T=await import('/node_modules/three/build/three.module.js')
    await document.fonts.load('400 64px Anton')
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
    renderer.setSize(256,256)
    const scene=new T.Scene()
    const camera=new T.OrthographicCamera(-1,1,1,-1,.1,80)
    scene.add(new T.HemisphereLight(0xfffaff,0x829cc4,1.63))
    for(const [x,y,z,c,i] of [[-5,6,3,0xffedcc,2.4],[2,3,-4,0xb7eaff,3.8],[5,0,3,0xffffff,.72]]){
      const light=new T.DirectionalLight(c,i)
      light.position.set(x,y,z);scene.add(light)
    }
    const results={}
    for(const key of ['sample','coupon','till','water','fridge']){
      const stand=key==='fridge'?createLoot(0):key==='water'?createLoot(1):createStand(key)
      scene.add(stand.root)
      const tilt={sample:3,coupon:5,till:5,water:4,fridge:3}[key]
      camera.position.set(key==='fridge'?-4.3:3.85,tilt,8)
      camera.lookAt(0,0,0)
      camera.updateMatrixWorld()
      const box=new T.Box3()
      stand.root.updateMatrixWorld()
      stand.root.traverseVisible(mesh=>{
        if(!mesh.geometry)return
        const transform=new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld)
        const v=mesh.geometry.attributes.position
        const pos=new T.Vector3()
        for(let i=0;i<v.count;i++)box.expandByPoint(pos.fromBufferAttribute(v,i).applyMatrix4(transform))
      })
      const center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
      const half=Math.max(size.x,size.y)*.515
      Object.assign(camera,{left:center.x-half,right:center.x+half,top:center.y+half,bottom:center.y-half})
      camera.updateProjectionMatrix()
      renderer.render(scene,camera)
      results[key]=renderer.domElement.toDataURL('image/webp',.94).split(',')[1]
      stand.dispose()
    }
    renderer.dispose()
    return results
  })
  await mkdir('public/hyper',{recursive:true})
  for(const [key,data] of Object.entries(artwork))await writeFile('public/hyper/'+key+'.webp',Buffer.from(data,'base64'))
}finally{await browser.close();await server.close()}

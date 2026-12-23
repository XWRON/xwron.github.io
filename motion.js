// Button navigation shares the same scroll position as the reversible plate animation.
let glideFrame=0
function stopGlide(){
 cancelAnimationFrame(glideFrame);glideFrame=0
}
function glide(hash){
 stopGlide()
 const target=$(hash.slice(1)),start=scrollY
 const top=target.getBoundingClientRect().top+start-$('head').offsetHeight
 const end=Math.max(0,Math.min(top,document.documentElement.scrollHeight-innerHeight))
 const distance=end-start
 if(location.hash!==hash)history.pushState(null,'',hash)
 const unfold=hash==='#projects'&&start<hero.offsetHeight*.65
 const duration=unfold?1840:Math.max(480,Math.min(1280,Math.abs(distance)*.65))
 const begin=performance.now()
 function advance(now){
   const t=reduce.matches||Math.abs(distance)<2?1:Math.max(0,Math.min(1,(now-begin)/duration))
   const eased=t*t*(3-2*t)
   scrollTo({top:start+distance*eased,behavior:'instant'})
   if(t<1)glideFrame=requestAnimationFrame(advance)
   else{
     glideFrame=0
     target.setAttribute('tabindex','-1')
     target.focus({preventScroll:true})
     target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true})
   }
 }
 advance(begin)
}
for(const name of ['wheel','touchstart','pointerdown','popstate','resize'])addEventListener(name,stopGlide,{passive:true})
addEventListener('keydown',e=>{
 if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape','Tab'].includes(e.key))stopGlide()
})
const leaving=new WeakMap()
function cancelDismiss(d){
 leaving.get(d)?.cancel()
 leaving.delete(d)
}
function dismissPanel(d){
 if(!d.open||leaving.has(d))return
 if(d===caseBox){cancelWarp();$('demo')?.pause()}
 if(reduce.matches){d.close();return}
 const a=d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px) scale(.987)'}],{duration:280,easing:'cubic-bezier(.35,0,.3,1)',fill:'both'})
 leaving.set(d,a)
 a.onfinish=()=>{
   if(leaving.get(d)!==a)return
   d.close();cancelDismiss(d)
 }
}
function softReveal(el){
 if(!el||reduce.matches)return
 el.animate([{opacity:.12,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:410,easing:'cubic-bezier(.2,.7,.2,1)'})
}

function installPreview(plates){
 const map=document.createElement('div'),caption=document.createElement('a')
 map.className='xPick';map.setAttribute('role','group')
 caption.className='xCaption';caption.tabIndex=-1
 caption.innerHTML='<strong></strong><span></span>'
 heroPrism.removeAttribute('aria-hidden')
 heroPrism.append(map,caption)
 const links=projects.map((p,i)=>{
   const link=document.createElement('a')
   link.href='#project-'+p.id
   link.dataset.index=i
   map.append(link)
   return link
 })
 let selected=-1,frame=0,finger=null,point=0,hideTimer=0
 function label(){
   map.ariaLabel=T('按图层浏览项目','Explore projects by layer')
   links.forEach((link,i)=>link.ariaLabel=projects[i].num+' · '+productName(i))
   if(selected!==-1)describe(selected)
 }
 function describe(i){
   caption.href=links[i].hash
   caption.firstChild.textContent=projects[i].num+'　'+productName(i)+'　↗'
   caption.lastChild.textContent=window.projectSummaries[i]
   if(!finger)softReveal(caption.firstChild)
 }
 function wave(){
   frame=0
   const i=selected
   if(i<0)return
   plates.forEach((p,k)=>{
     const d=k-point,f=Math.exp(-d*d*.65)
     const x=(k-2.5)*6.4+Math.tanh(d)*3.2
     p.style.setProperty('--dx',x.toFixed(2)+'%')
     p.style.setProperty('--dy',(4-11*f-(k===i?6:0)).toFixed(2)+'%')
     p.style.setProperty('--zoom',k===i?'.82':'.69')
     p.style.zIndex=k===i?'9':String(6-Math.abs(k-i))
     p.classList.toggle('raised',k===i)
   })
 }
 function show(i,position=i){
   clearTimeout(hideTimer)
   if(scrollY>4||caseBox.open||viewer.open||glideFrame)return
   if(i!==selected){
     selected=i;describe(i)
     heroPrism.classList.add('inspecting')
   }
   point=position
   if(!frame)frame=requestAnimationFrame(wave)
 }
 function clear(){
   clearTimeout(hideTimer)
   finger=null
   heroPrism.classList.remove('tracing')
   if(selected<0)return
   selected=-1
   heroPrism.classList.remove('inspecting','tracing')
   for(const p of plates){
     p.classList.remove('raised')
     p.style.removeProperty('z-index')
     for(const prop of ['--dx','--dy','--zoom'])p.style.removeProperty(prop)
   }
 }
 function hideSoon(){hideTimer=setTimeout(clear,105)}
 function hover(e){
   if(e.pointerType!=='mouse'||!e.target.dataset.index)return
   const i=+e.target.dataset.index
   show(i,i+e.offsetX/e.target.clientWidth-.5)
 }
 map.addEventListener('pointermove',hover)
 map.addEventListener('pointerover',hover)
 // Keep vertical scrolling native. Touch events stay on the first link,
 // so sample the finger against the whole, stationary six-column hit area.
 let blockTap=false
 function trace(x){
   const pos=Math.max(0,Math.min(5,(x-finger.left)*6/finger.width-.5))
   show(Math.round(pos),pos)
 }
 map.addEventListener('pointerdown',e=>{
   blockTap=false
   if(e.pointerType==='mouse')return
   if(!e.isPrimary){clear();return}
   const {left,width}=map.getBoundingClientRect()
   finger={id:e.pointerId,left,width,x:e.clientX,y:e.clientY}
   blockTap=true
   map.setPointerCapture(e.pointerId)
   heroPrism.classList.add('tracing')
   trace(e.clientX)
 })
 map.addEventListener('pointermove',e=>{
   if(finger?.id!==e.pointerId)return
   const dx=Math.abs(e.clientX-finger.x),dy=Math.abs(e.clientY-finger.y)
   if(!finger.dragging&&dy>9&&dy>dx){clear();return}
   if(dx>4)finger.dragging=true
   if(finger.dragging)trace(e.clientX)
 })
 map.addEventListener('pointerup',e=>{
   if(finger?.id!==e.pointerId)return
   trace(e.clientX)
   finger=null
   heroPrism.classList.remove('tracing')
 })
 map.addEventListener('pointercancel',clear)
 map.addEventListener('click',e=>{
   if(blockTap&&e.detail){e.preventDefault();blockTap=false}
 })
 map.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))show(+e.target.dataset.index)})
 map.addEventListener('focusout',hideSoon)
 map.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hideSoon()})
 caption.addEventListener('pointerenter',()=>clearTimeout(hideTimer))
 caption.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hideSoon()})
 document.addEventListener('pointerdown',e=>{if(!heroPrism.contains(e.target))clear()},{passive:true})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')clear()})
 function syncPicker(){
   const off=scrollY>4
   if(map.inert!==off)map.inert=off
   if(off)clear()
 }
 syncPicker()
 addEventListener('scroll',syncPicker,{passive:true})
 caseBox.addEventListener('close',clear)
 window.refreshX=label
 label()
}

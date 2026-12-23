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
 }
 // Two time-based low-pass stages keep the crest and the trailing layers
 // continuous across project boundaries, even when pointer samples skip links.
 let crest=0,lead=0,last=0
 const layers=plates.map(()=>({lift:0,spread:0}))
 function wave(now){
   frame=0
   const active=selected>=0
   const dt=last?Math.min(50,now-last):16
   last=now
   const ease=ms=>1-Math.exp(-dt/ms)
   lead+=(point-lead)*ease(34)
   crest+=(lead-crest)*ease(42)
   let moving=active&&Math.abs(crest-point)>.001
   plates.forEach((p,k)=>{
     const state=layers[k],d=k-crest
     const weight=active?Math.exp(-.6*d*d):0
     const outward=active?1:0
     state.lift+=(weight-state.lift)*ease(active?42:112)
     state.spread+=(outward-state.spread)*ease((active?76:100)+Math.abs(d)*9)
     const f=state.lift,s=state.spread
     moving||=Math.abs(f-weight)>.001||Math.abs(s-outward)>.001
     p.style.setProperty('--dx',((k-2.5)*5.8*s+Math.tanh(d)*3*s).toFixed(3)+'%')
     p.style.setProperty('--dy',(3*s-15*f).toFixed(3)+'%')
     p.style.setProperty('--zoom',(1-.285*s+.12*f).toFixed(4))
     p.style.setProperty('--shine',(1-.16*s+.94*f).toFixed(3))
   })
   if(moving)frame=requestAnimationFrame(wave)
   else{
     last=0
     if(!active)resetWave()
   }
 }
 function resetWave(){
   cancelAnimationFrame(frame)
   frame=last=0
   plates.forEach((p,k)=>{
     layers[k].lift=layers[k].spread=0
     for(const prop of ['--dx','--dy','--zoom','--shine'])p.style.removeProperty(prop)
   })
 }
 function show(i,position=i){
   clearTimeout(hideTimer)
   if(scrollY>4||caseBox.open||viewer.open||glideFrame)return
   if(selected<0&&!frame)crest=lead=i
   if(i!==selected){
     selected=i;describe(i)
     heroPrism.classList.add('inspecting')
   }
   point=Math.min(5,Math.max(0,position))
   if(!frame&&!reduce.matches)frame=requestAnimationFrame(wave)
 }
 function clear(){
   clearTimeout(hideTimer)
   finger=null
   heroPrism.classList.remove('tracing','inspecting')
   selected=-1
   if(reduce.matches||caseBox.open)resetWave()
   else if(!frame&&layers[0].spread>0)frame=requestAnimationFrame(wave)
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
   if(selected>=0)point=selected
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

// Six original glass plates. All positions are document coordinates, not viewport snapshots.
;(()=>{
 const shelf=$('shelf'),home=$('home')
 const cluster=document.createElement('div')
 cluster.className='plates'
 const native=typeof ScrollTimeline==='function' && 'rangeEnd' in Animation.prototype && CSS.supports('animation-range','0px 100px')
 const timeline=native?new ScrollTimeline({source:document.scrollingElement,axis:'block'}):null
 const animations=[]
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const mix=(a,b,p)=>a+(b-a)*p
 let end=0,enabled=false,scheduled=0,lastTime=-1,amplitude=-1
 const controls=[home.querySelector('.intro'),home.querySelector('.down')]
 function hideControls(hidden){
   if(home.classList.contains('departed')===hidden)return
   home.classList.toggle('departed',hidden)
   for(const control of controls)control.inert=hidden
 }
 const defs=`<defs>
 <linearGradient id="face" x1=".04" y1=".1" x2=".94" y2=".83"><stop offset="0" stop-color="#12151d"/><stop offset=".12" stop-color="#313244"/><stop offset=".19" stop-color="#222f3e"/><stop offset=".25" stop-color="#17292f"/><stop offset=".33" stop-color="#0d1219"/><stop offset=".42" stop-color="#080a10"/><stop offset=".53" stop-color="#11121c"/><stop offset=".61" stop-color="#232033"/><stop offset=".67" stop-color="#323049"/><stop offset=".735" stop-color="#243344"/><stop offset=".79" stop-color="#1d3639"/><stop offset=".86" stop-color="#121c25"/><stop offset=".97" stop-color="#090b12"/><stop offset="1" stop-color="#161621"/></linearGradient>
 <linearGradient id="glass" x1=".06" y1="0" x2=".94" y2=".96"><stop offset="0" stop-color="#6b728b"/><stop offset=".09" stop-color="#243740"/><stop offset=".16" stop-color="#0b0e16"/><stop offset=".36" stop-color="#141929"/><stop offset=".49" stop-color="#0a0e16"/><stop offset=".58" stop-color="#161427"/><stop offset=".68" stop-color="#34324f"/><stop offset=".79" stop-color="#1d3a41"/><stop offset=".86" stop-color="#0d101b"/><stop offset="1" stop-color="#07090f"/></linearGradient>
 <linearGradient id="edge" x1="0" y1=".08" x2=".78" y2=".97"><stop offset="0" stop-color="#c5d6ec"/><stop offset=".11" stop-color="#555980"/><stop offset=".19" stop-color="#749ba0"/><stop offset=".25" stop-color="#293745"/><stop offset=".36" stop-color="#151a26"/><stop offset=".47" stop-color="#474b6e"/><stop offset=".56" stop-color="#9584b4"/><stop offset=".62" stop-color="#55456f"/><stop offset=".74" stop-color="#4b7d8d"/><stop offset=".82" stop-color="#93bcad"/><stop offset=".88" stop-color="#524d69"/><stop offset=".95" stop-color="#27263c"/><stop offset="1" stop-color="#8c90a0"/></linearGradient>
 <linearGradient id="side" x2=".24" y2="1"><stop offset="0" stop-color="#434258"/><stop offset=".15" stop-color="#11141d"/><stop offset=".38" stop-color="#0a0c13"/><stop offset=".56" stop-color="#252139"/><stop offset=".72" stop-color="#152435"/><stop offset="1" stop-color="#070912"/></linearGradient>
 <linearGradient id="shine" x1=".12" y1=".02" x2=".78" y2=".99"><stop offset="0" stop-color="#11141c"/><stop offset=".08" stop-color="#23243b"/><stop offset=".138" stop-color="#393859"/><stop offset=".17" stop-color="#314457"/><stop offset=".23" stop-color="#1f3439"/><stop offset=".35" stop-color="#121621"/><stop offset=".51" stop-color="#090a0f"/><stop offset=".68" stop-color="#161725"/><stop offset=".76" stop-color="#354252"/><stop offset=".80" stop-color="#395156"/><stop offset=".86" stop-color="#2c2e49"/><stop offset=".93" stop-color="#151826"/><stop offset="1" stop-color="#090b12"/></linearGradient>
 <path id="x" d="M-238 -196Q-244 -204 -233 -204H-89Q-80 -204 -74 -196L233 194Q241 204 230 204H83Q75 204 69 196ZM119 -204H252Q262 -204 255 -195L102 -8L34 -95L104 -197Q110 -204 119 -204ZM-105 6L-37 93L-110 197Q-116 204 -125 204H-254Q-264 204 -257 195Z" fill-rule="nonzero"/>
 <g id="plate" stroke-linejoin="round">
  <use href="#x" fill="url(#side)" stroke="url(#side)" stroke-width="6"/>
  <use href="#x" x="7" y="3" fill="url(#glass)" stroke="url(#edge)" stroke-width="2.8"/>
  <use href="#x" x="9" y="4" fill="url(#face)" fill-opacity=".93" stroke="#b7c7df" stroke-opacity=".29" stroke-width="1.4"/>
 </g>
</defs>`
 const face=`<g transform="translate(9 4)" stroke-linejoin="round">
  <use href="#x" fill="url(#face)" stroke="url(#edge)" stroke-width="3"/>
  <path d="M-235 -201L-148 -201 159 201H81Q76 201 72 195Z" fill="url(#glass)" opacity=".48"/>
  <path d="M-230 -200H-89Q-82 -200 -78 -194L229 200Z" fill="url(#shine)" opacity=".52"/>
  <use href="#x" fill="url(#shine)" opacity=".52" stroke="#cedaf2" stroke-opacity=".48" stroke-width=".9"/>
 </g>

`
 const pearl=`<defs>
 <linearGradient id="face" x1=".04" y1=".1" x2=".94" y2=".83"><stop offset="0" stop-color="#fafcff"/><stop offset=".12" stop-color="#e2e8f1"/><stop offset=".19" stop-color="#f4f8fa"/><stop offset=".25" stop-color="#eef7f7"/><stop offset=".33" stop-color="#fbfcff"/><stop offset=".42" stop-color="#ffffff"/><stop offset=".53" stop-color="#f1f4fa"/><stop offset=".61" stop-color="#e7e8f3"/><stop offset=".67" stop-color="#edeaf6"/><stop offset=".735" stop-color="#e9f1fa"/><stop offset=".79" stop-color="#d8edea"/><stop offset=".86" stop-color="#eef3f6"/><stop offset=".97" stop-color="#fbfcff"/><stop offset="1" stop-color="#e5eaf3"/></linearGradient>
 <linearGradient id="glass" x1=".06" y1="0" x2=".94" y2=".96"><stop offset="0" stop-color="#f8fdff"/><stop offset=".09" stop-color="#bac5d6"/><stop offset=".16" stop-color="#e5ebf1"/><stop offset=".36" stop-color="#b1bccc"/><stop offset=".49" stop-color="#dae3ec"/><stop offset=".58" stop-color="#c2c9dd"/><stop offset=".68" stop-color="#b9b7d2"/><stop offset=".79" stop-color="#bed6dd"/><stop offset=".86" stop-color="#a4afbe"/><stop offset="1" stop-color="#f0f2f7"/></linearGradient>
 <linearGradient id="edge" x1="0" y1=".08" x2=".78" y2=".97"><stop offset="0" stop-color="#ffffff"/><stop offset=".11" stop-color="#9eaec4"/><stop offset=".19" stop-color="#ccdde1"/><stop offset=".25" stop-color="#a8b2c3"/><stop offset=".36" stop-color="#77869e"/><stop offset=".47" stop-color="#b8bdd5"/><stop offset=".56" stop-color="#e2d5ec"/><stop offset=".62" stop-color="#aba1c4"/><stop offset=".74" stop-color="#9ac3d0"/><stop offset=".82" stop-color="#d9eee7"/><stop offset=".88" stop-color="#b1acc7"/><stop offset=".95" stop-color="#8794aa"/><stop offset="1" stop-color="#f6faff"/></linearGradient>
 <linearGradient id="side" x2=".24" y2="1"><stop offset="0" stop-color="#abb6c6"/><stop offset=".15" stop-color="#8692a9"/><stop offset=".38" stop-color="#939fb0"/><stop offset=".56" stop-color="#a9a7c3"/><stop offset=".72" stop-color="#8fa6b7"/><stop offset="1" stop-color="#6e7b94"/></linearGradient>
 <linearGradient id="shine" x1=".12" y1=".02" x2=".78" y2=".99"><stop offset="0" stop-color="#e9f2fe"/><stop offset=".08" stop-color="#e7eafa"/><stop offset=".138" stop-color="#e4def5"/><stop offset=".17" stop-color="#d9e5f7"/><stop offset=".23" stop-color="#e1f7f3"/><stop offset=".35" stop-color="#fbffff"/><stop offset=".51" stop-color="#ffffff"/><stop offset=".68" stop-color="#e9eef5"/><stop offset=".76" stop-color="#d7edea"/><stop offset=".80" stop-color="#e1e6f8"/><stop offset=".86" stop-color="#f0f3fa"/><stop offset=".93" stop-color="#ffffff"/><stop offset="1" stop-color="#e9edf3"/></linearGradient>
 <path id="x" d="M-238 -196Q-244 -204 -233 -204H-89Q-80 -204 -74 -196L233 194Q241 204 230 204H83Q75 204 69 196ZM119 -204H252Q262 -204 255 -195L102 -8L34 -95L104 -197Q110 -204 119 -204ZM-105 6L-37 93L-110 197Q-116 204 -125 204H-254Q-264 204 -257 195Z" fill-rule="nonzero"/>
 <g id="plate" stroke-linejoin="round">
  <use href="#x" fill="url(#side)" stroke="url(#side)" stroke-width="6"/>
  <use href="#x" x="7" y="3" fill="url(#glass)" stroke="url(#edge)" stroke-width="2.8"/>
  <use href="#x" x="9" y="4" fill="url(#face)" fill-opacity=".93" stroke="#b7c7df" stroke-opacity=".29" stroke-width="1.4"/>
 </g>
</defs>`
 const sources=[]
 const plates=Array.from({length:6},(_,i)=>{
   const p=document.createElement('div'),image=new Image()
   p.className='plate';image.alt=''
   const glass='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-305 -280 610 560">'+defs+'<g transform="matrix(.9 -.19 .085 1 0 0)"><use href="#plate"/>'+(i===5?face:'')+'</g></svg>'
   const src=art=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art)
   sources.push([src(glass.replace(defs,pearl)),src(glass)])
   image.src=sources[i][Number(root.classList.contains('dark'))]
   p.append(image);cluster.append(p)
   return p
 })
 cluster.setAttribute('aria-hidden','true')
 heroPrism.append(cluster)
 installPreview(plates)
 document.addEventListener('palettechange',()=>{
   const mode=Number(root.classList.contains('dark'))
   plates.forEach((p,i)=>p.firstElementChild.src=sources[i][mode])
 })
 function track(el,frames){
   const options=native?{timeline,rangeStart:'0px',rangeEnd:end+'px',fill:'both'}:{duration:1000,fill:'both'}
   const animation=el.animate(frames,options)
   if(!native)animation.pause()
   animations.push(animation)
 }
 function fade(el,from,to,enter){
   track(el,[{offset:0,opacity:enter?0:1},{offset:from,opacity:enter?0:1},{offset:to,opacity:enter?1:0},{offset:1,opacity:enter?1:0}])
 }
 function sync(){
   if(!enabled)return
   hideControls(scrollY>=end*.29)
   if(scrollY>2&&heroPrism.style.transform)heroPrism.style.transform=''
   const next=1-smooth(scrollY/(end*.16))
   if(amplitude!==next){
     amplitude=next
     cluster.style.setProperty('--float',next)
   }
   if(!native){
     const t=1000*clamp(scrollY/end)
     if(t!==lastTime){lastTime=t;for(const a of animations)a.currentTime=t}
   }
 }
 function layout(){
   scheduled=0
   for(const a of animations)a.cancel()
   animations.length=0;lastTime=-1
   const icons=[...shelf.querySelectorAll('.objIcon')]
   enabled=!reduce.matches&&icons.length===6
   home.classList.toggle('unfold',enabled)
   shelf.classList.toggle('landing',enabled)
   if(!enabled){hideControls(false);return}
   const h=home.offsetHeight,w=heroPrism.offsetWidth,scale=w/720
   const cx=heroPrism.offsetLeft,cy=heroPrism.offsetTop
   // Use the untransformed layout even when the overview is receding behind the reel.
   const targets=icons.map(icon=>{
     let x=icon.offsetWidth/2,y=icon.offsetHeight/2
     for(let n=icon;n;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}
     return {x,y,size:icon.offsetWidth}
   })
   end=Math.max(1,h-66)
   const cols=targets.filter(v=>Math.abs(v.y-targets[0].y)<4).length
   const rows=6/cols
   const pitch=targets[1].x-targets[0].x
   const fanSize=Math.min(pitch*.60,rows===1?150:Math.min(108,h*.12),w*.42)
   const width=610*scale
   const mid=end*.51+Math.min(h,innerHeight)*.43
   plates.forEach((p,i)=>{
     const dest=targets[i],row=Math.floor(i/cols),col=i%cols
     const fromX=cx+(-56+20.82*i)*scale,fromY=cy+(-39+7.82*i)*scale
     const side=(col-(cols-1)/2)/cols
     const fanY=mid+(row-(rows-1)/2)*fanSize*1.53+Math.abs(side)*62
     const icon=icons[i].cloneNode(true)
     const factor=width/134
     icon.style.setProperty('--tone',brandColors[i])
     if(p.childElementCount>1)p.lastElementChild.remove()
     p.append(icon)
     p.style.width=width+'px'
     const frames=[]
     const delay=col*.008
     for(let k=0;k<=48;k++){
       const t=k/48,u=clamp((t-delay)/(.93-delay+row*.021))
       const spread=smooth(u/.60),land=smooth((u-.5)/.5)
       const x=mix(fromX,dest.x,spread)
       const y=mix(mix(fromY,fanY,smooth(u/.66)),dest.y,land)
       const size=mix(mix(width,fanSize/.82,smooth(u/.5)),dest.size,land)
       const turn=(side*18-5)*Math.sin(u*Math.PI)
       frames.push({offset:t,transform:'translate3d('+(x-cx)+'px,'+(y-cy)+'px,0) rotate('+turn+'deg) scale('+size/width+')'})
     }
     track(p,frames)
     track(p.firstElementChild,[
       {offset:0,transform:'scale(1)',opacity:1},
       {offset:.46+delay,transform:'scale(1)',opacity:1},
       {offset:.57+delay,transform:'scale(.58)',opacity:.92},
       {offset:.63+delay,transform:'scale(.32)',opacity:0},
       {offset:1,transform:'scale(.32)',opacity:0}
     ])
     track(icon,[
       {offset:0,scale:String(.42*factor),opacity:0},
       {offset:.46+delay,scale:String(.42*factor),opacity:0},
       {offset:.57+delay,scale:String(.94*factor),opacity:1},
       {offset:.62+delay,scale:String(factor),opacity:1},
       {offset:1,scale:String(factor),opacity:1}
     ])
     fade(icon.querySelector('svg'),.56+delay,.65+delay,true)
     fade(icons[i].parentElement,rows===1?.68:.84,.91+row*.02,true)
     fade(p,.91+row*.021,.95+row*.021,false)
     fade(icons[i],.91+row*.021,.95+row*.021,true)
   })
   fade(home.querySelector('.intro'),.045,.29,false)
   fade(home.querySelector('.down'),0,.13,false)
   fade($('projects').querySelector('.heading'),.81,.96,true)
   sync()
 }
 function schedule(){if(!scheduled)scheduled=requestAnimationFrame(layout)}
 window.syncUnfold=()=>{
   if(enabled!==(!reduce.matches))schedule()
   else sync()
 }
 new ResizeObserver(schedule).observe(shelf)
 new ResizeObserver(schedule).observe(home)
 new MutationObserver(schedule).observe(shelf,{childList:true})
 addEventListener('resize',schedule,{passive:true})
 addEventListener('pageshow',schedule)
 document.fonts.ready.then(schedule)
 layout()
})()

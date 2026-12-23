// Anchor the transitions to the content, so changing direction retraces the same path.
;(()=>{
 const shelf=$('shelf'),bridge=$('confluence'),rays=bridge.querySelector('svg')
 const highlights=$('reel'),heading=document.querySelector('#projects .subhead')
 const awards=$('awards'),proofs=$('proofs'),records=$('records'),contact=$('contact')
 const native=typeof ScrollTimeline==='function'&&'rangeEnd' in Animation.prototype&&CSS.supports('animation-range','0px 100px')
 const timeline=native?new ScrollTimeline({source:document.scrollingElement,axis:'block'}):null
 const tracks=[]
 let pending=0,scrub=0,limit
 function topOf(el){
   let y=0
   for(let n=el;n;n=n.offsetParent)y+=n.offsetTop
   return y
 }
 function run(el,start,end,frames){
   start=Math.max(0,start);end=Math.min(end,limit)
   if(!el||end<=start+1)return
   const options=native?{timeline,rangeStart:start+'px',rangeEnd:end+'px',fill:'both'}:{duration:1000,fill:'both'}
   const animation=el.animate(frames,options)
   if(!native)animation.pause()
   tracks.push({animation,start,end,time:-1})
 }
 function seek(){
   scrub=0
   const y=scrollY
   for(const track of tracks){
     const t=Math.max(0,Math.min(1,(y-track.start)/(track.end-track.start)))*1000
     if(track.time!==t){track.animation.currentTime=t;track.time=t}
   }
 }
 function layout(){
   pending=0
   for(const t of tracks)t.animation.cancel()
   tracks.length=0
   if(reduce.matches)return
   const h=innerHeight,mobile=innerWidth<=700
   limit=document.documentElement.scrollHeight-h
   const gate=topOf(bridge),grid=topOf(highlights),first=topOf(proofs),log=topOf(records),end=topOf(contact)
   const unfolded=$('home').offsetHeight-62
   // A separate track for every shelf column. The six threads meet at the screen.
   const columns=getComputedStyle(shelf).gridTemplateColumns.split(' ').length
   const count=Math.max(1,columns)
   rays.innerHTML=Array.from({length:6},(_,i)=>{
     const x=(i%count+.5)*1200/count+(Math.floor(i/count)-(6/count-1)/2)*48
     const path='M'+x+' 0 C'+x+' 78 600 26 600 100 Q600 128 600 150'
     return '<path d="'+path+'" pathLength="1"/><path d="'+path+'" pathLength="1" class="trace"/>'
   }).join('')
   const from=Math.max(unfolded,gate-h*.78),to=Math.max(from+160,grid-h*.46)
   run(shelf,from,to,[{transform:'perspective(1300px) rotateX(0deg) scale(1)',opacity:1},{transform:'perspective(1300px) rotateX(13deg) scale(.89)',opacity:.45}])
   rays.querySelectorAll('.trace').forEach((ray,i)=>{
     run(ray,from+(i%3)*10,to,[{strokeDashoffset:'.35',opacity:.2},{strokeDashoffset:'-.52',opacity:1,offset:.6},{strokeDashoffset:'-1',opacity:0}])
   })
   run(bridge.querySelector('i'),from,to,[{opacity:0,transform:'scale(.12)'},{opacity:1,transform:'scale(1)',offset:.64},{opacity:0,transform:'scale(1.65)'}])
   run(heading.querySelector('h2'),grid-h*1.23,grid-h*.62,[{opacity:.45,transform:'translateX(-4vw)'},{opacity:1,transform:'none'}])
   run($('filter'),grid-h*1.16,grid-h*.62,[{opacity:.52,transform:'translateX(4vw)'},{opacity:1,transform:'none'}])
   // Push through the first screen, then let it retreat as the certificates fan out.
   const enter=grid-h*1.04,settle=grid-h*.49
   const retreat=grid+highlights.offsetHeight-h*.42,away=grid+highlights.offsetHeight-30
   const rel=x=>(x-enter)/(away-enter)
   run(highlights,enter,away,[
     {transform:'perspective(1500px) translate3d(16%,0,-320px) rotateY(-13deg)',opacity:.38},
     {transform:'perspective(1500px) translate3d(0,0,0) rotateY(0deg)',opacity:1,offset:rel(settle)},
     {transform:'perspective(1500px) translate3d(0,0,0) rotateY(0deg)',opacity:1,offset:rel(retreat)},
     {transform:'perspective(1500px) translate3d(-8%,0,-270px) rotateY(9deg)',opacity:.28}
   ])
   const head=awards.querySelector('.heading')
   run(head,topOf(head)-h,topOf(head)-h*.62,[{opacity:.15,transform:'translateX(7vw)'},{opacity:1,transform:'none'}])
   for(const [i,card] of Array.from(proofs.children).entries()){
     const side=(i-(proofs.children.length-1)/2)*2/(proofs.children.length-1),shift=mobile?18+i*9:-side*78
     run(card,first-h+.01,first-h*.48,[
       {opacity:.2,transform:'perspective(1200px) translate3d('+shift+'%,4%,-290px) rotateZ('+(-side*12)+'deg) rotateY('+(side*32)+'deg)'},
       {opacity:.94,transform:'perspective(1200px) translate3d('+(shift*.42)+'%,1%,-95px) rotateZ('+(-side*6)+'deg) rotateY('+(side*13)+'deg)',offset:.49},
       {opacity:1,transform:'none'}
     ])
   }
   // A shrinking gallery hands off to a dated index, one row at a time.
   run(proofs,first+proofs.offsetHeight-h*.35,first+proofs.offsetHeight-30,[{opacity:1,scale:'1'},{opacity:.32,scale:'.9'}])
   const title=$('journey').querySelector('.heading')
   run(title,topOf(title)-h,topOf(title)-h*.64,[{opacity:.16,transform:'translateX(-7vw)'},{opacity:1,transform:'none'}])
   for(const [i,row] of Array.from(records.children).entries()){
     const y=topOf(row)
     run(row,y-h,y-h*.69,[{opacity:.12,transform:'translateX('+(i%2?'6':'-6')+'vw)'},{opacity:1,transform:'none'}])
     run(row.querySelector('time'),y-h*.89,y-h*.55,[{opacity:.45,translate:'0 6px'},{opacity:1,translate:'0 0'}])
   }
   // The two cropped faces of the opening X frame the final invitation.
   const arrival=Math.max(log,end-h),land=Math.min(limit,end-h*.45)
   contact.querySelectorAll('.echo i').forEach((wing,i)=>{
     run(wing,arrival,land,[{opacity:0,transform:'translateX('+(i?55:-55)+'%) scale(.65) rotate('+(i?-20:20)+'deg)'},{opacity:1,transform:'none'}])
   })
   run(contact.querySelector('h2'),arrival,land,[{opacity:.1,transform:'perspective(950px) translateZ(-180px)'},{opacity:1,transform:'none'}])
   run(contact.querySelector('.row'),arrival+(land-arrival)*.26,land,[{opacity:.1,transform:'translateY(28px)'},{opacity:1,transform:'none'}])
   if(!native)seek()
 }
 function refresh(){if(!pending)pending=requestAnimationFrame(layout)}
 function illuminate(e){
   if(reduce.matches)return
   const card=e.target.closest('a')
   if(!card||card.contains(e.relatedTarget))return
   const i=Array.prototype.indexOf.call(shelf.children,card)
   const line=rays.querySelectorAll('.trace')[i]
   if(!line)return
   line.animate([{strokeDashoffset:'.25',opacity:.1},{strokeDashoffset:'-.5',opacity:1,offset:.57},{strokeDashoffset:'-1',opacity:0}],{duration:850,easing:'ease-in-out'})
 }
 shelf.addEventListener('pointerover',illuminate)
 shelf.addEventListener('focusin',illuminate)
 if(!native)addEventListener('scroll',()=>{if(!scrub)scrub=requestAnimationFrame(seek)},{passive:true})
 const sizes=new ResizeObserver(refresh)
 for(const el of [$('home'),shelf,heading,highlights,awards,$('journey'),contact])sizes.observe(el)
 const changes=new MutationObserver(refresh)
 for(const el of [proofs,records,shelf])changes.observe(el,{childList:true})
 reduce.addEventListener('change',refresh)
 addEventListener('resize',refresh)
 document.fonts.ready.then(refresh)
 layout()
})()

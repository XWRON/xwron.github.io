/* XWRON — one continuous journey through six projects.
   The original chapter renderer is reused; worlds are mounted only when their
   neighbourhood comes into view, then kept for the rest of the visit. */
const J={
  worlds:[], mounted:new Set(), observer:null, trail:null, dots:[], count:null,
  warp:null, warpTimer:0, warpOutTimer:0, warpRaf:0, warpStart:0, warping:false, pickTimer:0,
  warpToken:0, seen:new Set(), aheadTimer:0, lastScrollAt:-1e9,
  passage:-1, wasPassage:false, trailAt:-1, p:[0,0,0,0,0]
};

const jtT={
  zh:{
    journey:'旅程', progress:'项目进度', arriving:n=>'正在抵达 · 第 '+n+' 站', opening:'下一站，正在展开',
    oldEnd:'把一件事，做深。', nextStart:'下一站',
    ends:[['同一个问题，不同的判断。','圆桌让分歧变得可见，也让决定更有依据。'],['镜子里，先看见未来的自己。','实时试衣，让选择发生在购买之前。'],['把注意力，还给真正需要的人。','从走访记录，到一份可核查的反馈。'],['让表达，抵达更多地方。','七种语气，一条不偏离事实的主线。'],['把不确定，变成看得懂的准备。','从天气变化，到一份住户用得上的清单。'],['把秩序，还给你的数字生活。','先确认，再移动；每一份归档都有回执。']],
    leads:['戴上 Quest 3，在自己的房间里试衣。','把走访记录整理成可核查的公益反馈。','把一句话，带到每个平台。','让复杂的准备，变成一张安心的清单。','让每一份文件，都知道自己该去哪。','新的故事，正在发生。'],
    taglines:['多个模型同桌讨论，下一步由你决定。','把试衣间，搬进现实。','让反馈，回到具体的人。','把一句话，带到每一个平台。','把复杂的准备，变成一张安心的清单。','给数字生活，重新找回秩序。'],
    scrollHint:'继续滚动，走进下一段设计'
  },
  en:{
    journey:'Journey', progress:'Project progress', arriving:n=>'NOW ARRIVING · STOP '+n, opening:'Opening the next stop',
    oldEnd:'Go deep on the thing that matters.', nextStart:'Next stop',
    ends:[['One idea, many perspectives.','Roundtable makes disagreement visible — and decisions better grounded.'],['First, see your future self in the mirror.','Live try-on lets the choice happen before the purchase.'],['Give attention back to the people who need it.','From field notes to feedback you can verify.'],['Carry one sentence to more places.','Seven voices, one line that never drifts from the facts.'],['Turn uncertainty into preparation you understand.','From changing weather to a checklist a resident can use.'],['Give your digital life its order back.','Confirm first, move second — every archive leaves a receipt.']],
    leads:['Try on clothes in your room with Quest 3.','Put technology in service of real people.','Carry one sentence to every platform.','Turn complex preparation into calm clarity.','Give every file a place it belongs.','A new story is taking shape.'],
    taglines:['Multiple models. One table. You decide what happens next.','Bring the fitting room into the real world.','Put feedback back in service of real people.','Carry one sentence to every platform.','Turn complex preparation into calm clarity.','Give your digital life its order back.'],
    scrollHint:'Keep scrolling into the next design'
  }
};
const jtCopy=()=>jtT[lang]||jtT.zh;
const jtPad=n=>String(n).padStart(2,'0');

function jtPassageHTML(i){
  const c=jtCopy(), a=projects[i], b=projects[i+1];
  return `<section class="passage" data-from="${i}" data-to="${i+1}" style="--next:${brandColors[i+1]}" aria-hidden="true">
    <div class="passageSticky">
      <div class="pScene"><span class="pBigNum">${jtPad(i+2)}</span><i class="pHalo"></i>
        <div class="pTrail">${Array.from({length:[2,4,7,9,3][i]},(_,n)=>`<i style="--n:${n}"></i>`).join('')}</div>
        <i class="pLens"></i>
        <div class="pIcons"><span class="pIconOld">${svg(iconPaths[i])}</span><span class="pIconNew">${svg(iconPaths[i+1])}</span></div>
      </div>
      <div class="pWords">
        <div class="pWord pWordOld"><small>${a.num} · ${T('这一段，先走到这里','END OF THIS STOP')}</small><strong>${c.ends[i][0]}</strong><span>${c.ends[i][1]}</span></div>
        <div class="pWord pWordNew"><small>${c.nextStart} · ${b.num} / 06</small><strong><em></em>${productName(i+1)}</strong><span>${c.leads[i]}</span></div>
      </div>
      <div class="pCue"><i></i>${c.scrollHint}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m0 0-6-6m6 6 6-6"/></svg></div>
    </div>
  </section>`;
}

function jtWorldHTML(i){
  return chapter(projects[i],i)+(i<projects.length-1?jtPassageHTML(i):'');
}

function jtBuild(){
  sizeWatch.disconnect();
  if(focusObserver){focusObserver.disconnect();focusObserver=null}
  clearTimeout(J.warpTimer);
  clearTimeout(J.aheadTimer);
  $('body').innerHTML=projects.map((p,i)=>`<div class="jWorld" data-j="${i}" style="--tone:${brandColors[i]}"><div class="jSkeleton" role="status"><span>${jtPad(i+1)} · ${productName(i)}</span></div></div>`).join('');
  J.worlds=Array.from($('body').children);
  if(J.observer){J.observer.disconnect();J.observer=null}
  J.mounted.clear();
  J.seen.clear();
  J.passage=-1;
  J.wasPassage=false;
  J.trailAt=-1;
  J.trail?.setAttribute('aria-label',jtCopy().progress);
  J.dots?.forEach((b,i)=>{
    b.title=productName(i);
    b.setAttribute('aria-label',jtPad(i+1)+' · '+b.title);
  });
  tourLocale=lang;
  renderedProject=-1;
  visibleProject=visibleStep=-1;
  geometryDirty=true;
  caseBox.classList.add('prepared');
}

function jtMeasure(i){
  const world=J.worlds[i],story=world?.querySelector('.story');
  if(!story)return null;
  const scroll=caseBox.scrollTop,inset=bar.offsetHeight+(getComputedStyle(rail).position==='sticky'?rail.offsetHeight:0);
  const wr=world.getBoundingClientRect(),sr=story.getBoundingClientRect(),p=world.querySelector('.passage');
  return {
    top:wr.top+scroll, storyTop:sr.top+scroll, storyBottom:sr.bottom+scroll, bottom:wr.bottom+scroll,
    stages:Array.from(story.querySelectorAll(":scope > .stage"),sec=>sec.getBoundingClientRect().top+scroll-inset),
    cuts:Array.from(story.querySelectorAll(':scope > .cut'),el=>({
      el,top:el.getBoundingClientRect().top+scroll,height:el.offsetHeight
    })),
    passage:p?p.getBoundingClientRect().top+scroll:null, passageHeight:p?p.offsetHeight:0, inset
  };
}
function measureTour(){for(let i=0;i<J.worlds.length;i++)if(J.mounted.has(i))jtMeasure(i);geometryDirty=false}

function jtObserveWorld(i){
  const world=J.worlds[i];if(!world||!J.mounted.has(i))return;
  if(!caseBox.open)return;
  sizeWatch.observe(world);
  for(const el of world.querySelectorAll('.stage'))sizeWatch.observe(el);
  if(focusObserver)for(const el of world.querySelectorAll('.editor .codepane'))focusObserver.observe(el);
}

function jtMount(i){
  const world=J.worlds[i];if(!world||J.mounted.has(i))return;
  const scroll=caseBox.scrollTop;
  // Remember what the reader is looking at. Mounting a neighbour above it can
  // make that neighbour taller and push the current world down. Re-anchor the
  // scroll position so on-demand rendering never moves the page under the eye.
  let anchor=null,anchorTop=0;
  if(caseBox.open){
    const middle=scroll+caseBox.clientHeight*.5;
    for(const w of J.worlds){
      const r=w.getBoundingClientRect();
      if(r.top+scroll<=middle&&r.bottom+scroll>=middle){anchor=w;anchorTop=r.top;break}
    }
  }
  world.innerHTML=jtWorldHTML(i);
  addCuts(world.querySelector('.story'),i);
  world.dataset.mounted='true';
  J.mounted.add(i);
  setupTour(i);
  if(anchor&&anchor!==world){
    const shift=anchor.getBoundingClientRect().top-anchorTop;
    if(Math.abs(shift)>.5)caseBox.scrollTop=Math.max(0,scroll+shift);
  }
  jtObserveWorld(i);
  geometryDirty=true;
  if(caseBox.open)jtQueue();
}

// Mount worlds a little before they arrive. Keep what was mounted: the
// journey should feel continuous when the visitor turns around mid-scroll.
function jtObserveMounted(){
  if(!('IntersectionObserver'in window)){for(let i=0;i<J.worlds.length;i++)jtMount(i);return}
  if(J.observer)J.observer.disconnect();
  J.observer=new IntersectionObserver(entries=>{
    for(const e of entries){
      if(!e.isIntersecting)continue;
      if(!caseBox.open)continue;
      jtMount(Number(e.target.dataset.j||0));
    }
  },{root:caseBox,rootMargin:'1000px 0px 2100px 0px'});
  for(const w of J.worlds)J.observer.observe(w);
}

function prepareTour(i=activeIndex){
  if(tourLocale===lang&&J.worlds.length){jtMount(i);jtObserveMounted();return}
  const wasOpen=caseBox.open,keepChapter=chapterIndex;
  jtBuild();
  jtMount(i);
  jtObserveMounted();
  if(wasOpen){
    watchTour();
    const m=jtMeasure(i);
    if(m)caseBox.scrollTop=Math.max(0,m.stages[keepChapter]??m.stages[0]??0);
    syncTour();
  }
}

function watchTour(){
  sizeWatch.disconnect();
  if(focusObserver){focusObserver.disconnect();focusObserver=null}
  sizeWatch.observe(bar);
  if('IntersectionObserver'in window){
    focusObserver=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){focusLine(e.target);focusObserver.unobserve(e.target)}
    },{root:caseBox,rootMargin:'240px 0px'});
  }
  for(let i=0;i<J.worlds.length;i++)jtObserveWorld(i);
  // Always observe the lanes themselves too: a neighbouring world can become
  // visible before its ResizeObserver entry has been registered.
  if(J.observer)for(const w of J.worlds)J.observer.observe(w);
}

function jtTrail(){
  if(!J.count||J.trailAt===activeIndex)return;J.trailAt=activeIndex;
  J.dots.forEach((b,k)=>{
    b.classList.toggle('isActive',k===activeIndex);
    b.classList.toggle('isDone',k<activeIndex);
    if(k===activeIndex)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  });
  J.count.textContent=jtPad(activeIndex+1)+' / '+jtPad(projects.length);
}

function syncTour(){
  queued=false;
  if(!caseBox.open||!J.worlds.length)return;
  const scroll=caseBox.scrollTop,view=caseBox.clientHeight;
  if(geometryDirty||!J.frames){
    J.measurements=[];
    J.inset=bar.offsetHeight+(getComputedStyle(rail).position==='sticky'?rail.offsetHeight:0);
    J.frames=J.worlds.map(w=>{
      const r=w.getBoundingClientRect();
      return {top:r.top+scroll,bottom:r.bottom+scroll};
    });
    J.height=caseBox.scrollHeight;
    geometryDirty=false;
  }
  const frames=J.frames,inset=J.inset;
  let wi=0;
  // Chapters align just below the sticky toolbar. A world is therefore in
  // charge once its top crosses that reading line, not only the viewport top.
  for(let i=1;i<frames.length;i++)if(frames[i].top<=scroll+inset+1.25)wi=i;
  let active=wi,step=0,inPassage=false;
  if(J.mounted.has(wi)){
    const metrics=J.measurements[wi]??=jtMeasure(wi);
    scrubCuts(metrics,scroll,view);
    followCut(metrics,scroll,view);
    const p=J.worlds[wi].querySelector('.passage');
    if(J.currentScene!==p){
      J.currentScene?.classList.remove('near');
      p?.classList.add('near');
      J.currentScene=p;
    }
    if(p){
      followPassage(wi,p,metrics.passage-scroll,metrics.passageHeight,view,crossing.dir);
      const top=metrics.passage-scroll,denom=Math.max(1,metrics.passageHeight-view);
      const v=Math.min(1,Math.max(0,-top/denom));
      const value=v.toFixed(4);if(p.style.getPropertyValue('--p')!==value)p.style.setProperty('--p',value);
      inPassage=top<=.75&&top+metrics.passageHeight>=view-.75;
      if(v>=.5&&wi<projects.length-1){active=wi+1;step=0}
    }
    // Past the halfway mark the next project owns the experience, even while
    // its opening still sits below the visual top edge. Don't fall back to the
    // outgoing project's final chapter during that handoff gap.
    if(active===wi){
      const m=metrics;
      if(m){
        const cut=scroll+Math.min(136,view*.15);
        for(let j=1;j<m.stages.length;j++)if(m.stages[j]<=cut)step=j;
        // The final stage can be shorter than the space reserved below it;
        // reaching the end of the scroller still means the outcome is in view.
        if(m.stages.length===6&&scroll+view>=frames[wi].bottom-2)step=5;
      }
    }
  }
  activeIndex=Math.max(0,Math.min(projects.length-1,active));
  chapterIndex=Math.max(0,Math.min(5,step));
  renderedProject=activeIndex;
  if(J.wasPassage!==inPassage){caseBox.classList.toggle('isPassage',inPassage);J.wasPassage=inPassage}
  if(visibleProject!==activeIndex){
    setPicker(activeIndex);
    caseBox.style.setProperty('--tone',brandColors[activeIndex]);
    visibleProject=activeIndex;
    J.trailAt=-1;
    jtAhead();
  }
  if(visibleStep!==chapterIndex){
    for(const b of rail.children){
      const selected=+b.dataset.ch===chapterIndex;
      b.setAttribute('aria-pressed',String(selected));
      if(selected)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
    }
    visibleStep=chapterIndex;
  }
  const hash='#project-'+projects[activeIndex].id+tourSuffix(activeIndex,chapterIndex);
  if(location.hash!==hash&&location.hash.startsWith('#project-'))history.replaceState(history.state,'',hash);
  bar.querySelector('.meter').style.transform='scaleX('+Math.min(1,Math.max(0,scroll/Math.max(1,J.height-view)))+')';
  const v=$('demo');
  if(v&&!v.paused&&(activeIndex!==1||chapterIndex!==0||inPassage))v.pause();
  jtTrail();
}
function queueSync(){if(!queued){queued=true;requestAnimationFrame(syncTour)}}
const jtQueue=queueSync;

function jtLand(i,step,instant){
  animation?.cancel();animation=null;
  jtMount(i);
  geometryDirty=true;
  const m=jtMeasure(i);
  if(!m)return;
  const y=Math.max(0,m.stages[step]??m.stages[0]??0);
  caseBox.scrollTo({top:y,behavior:instant?'instant':'smooth'});
  syncTour();
}

function jtWarp(i,step,entry=false){
  const w=J.warp;
  if(!w||reduce.matches){jtLand(i,step,true);return}
  if(!J.worlds.length||tourLocale!==lang)prepareTour(i);
  w.style.setProperty('--warp-next',brandColors[i]);
  w.style.setProperty('--warp-tone',brandColors[activeIndex]);
  w.querySelector('small').textContent='XWRON　 /　 '+jtPad(i+1)+'　—　06';
  w.querySelector('.jWarpIcon').innerHTML=svg(iconPaths[i]);
  w.querySelector('strong').textContent=productName(i);
  w.querySelector('.jWarpCore>span').textContent=window.projectSummaries[i];
  clearTimeout(J.warpTimer);clearTimeout(J.warpOutTimer);cancelAnimationFrame(J.warpRaf);
  w.classList.remove('isOn','isOut');w.classList.toggle('entry',entry);void w.offsetWidth;w.classList.add('isOn');
  const token=++J.warpToken;
  J.warping=true;
  J.warpStart=performance.now();
  let frames=0;
  // The curtain is given time to become opaque before any heavy DOM work
  // starts. The click handler only paints the compact, branded cover; the
  // destination is assembled while it covers the screen.
  function curtain(){
    if(token!==J.warpToken)return;
    frames++;
    if(frames<3||performance.now()-J.warpStart<(entry?180:240)){
      J.warpRaf=requestAnimationFrame(curtain);return;
    }
    if(!entry)jtLand(i,step,true);
    // Do not lift the curtain until the new world has been painted and frame
    // cadence has settled. Only the target is built here: pre-building two
    // neighbours under the veil doubled the amount of paint work.
    let last=0,quiet=0;
    const landed=performance.now();
    (function reveal(now){
      if(token!==J.warpToken)return;
      const gap=last?now-last:0;last=now;
      if(gap>0&&gap<48)quiet++;else if(gap>0)quiet=0;
      if(now-landed<310||(quiet<3&&now-landed<350)){
        J.warpRaf=requestAnimationFrame(reveal);return;
      }
      w.classList.add('isOut');
      J.warpOutTimer=setTimeout(()=>{
        if(token!==J.warpToken)return;
        w.classList.remove('isOn','isOut');
        J.warping=false;
        jtAhead();
      },420);
    })(performance.now());
  }
  J.warpRaf=requestAnimationFrame(curtain);
}

function jump(i,j=0,instant=false){
  stopCrossing();
  if(!projects[i])return;
  j=Math.max(0,Math.min(5,Number(j)||0));
  if(!J.worlds.length||tourLocale!==lang)prepareTour(i);
  if(J.warping&&(instant||reduce.matches||i===activeIndex))cancelWarp();
  if(instant||reduce.matches||i===activeIndex)return jtLand(i,j,instant||reduce.matches);

  // Picker jumps read as a transition, not as a 16,000px flight through
  // someone else's chapter. Their first render happens under the veil, never
  // inside the click. The local-scroll path above stays untouched.
  return jtWarp(i,j);
}

function cancelWarp(){
  cancelAnimationFrame(J.warpRaf);clearTimeout(J.warpOutTimer);
  J.warpToken++;J.warping=false;
  J.warp?.classList.remove('isOn','isOut','entry');
}
function leaveTour(){
  stopCrossing();
  menuState(false);
  sizeWatch.disconnect();
  if(focusObserver){focusObserver.disconnect();focusObserver=null}
  $('demo')?.pause();
  visibleProject=visibleStep=-1;
  clearTimeout(J.warpTimer);clearTimeout(J.warpOutTimer);cancelAnimationFrame(J.warpRaf);clearTimeout(J.pickTimer);
  J.warpToken++;J.warping=false;
  clearTimeout(J.aheadTimer);
  J.warp?.classList.remove('isOn','isOut');
  caseBox.classList.remove('isPassage');
  J.wasPassage=false;
  restoreTour();
}

// Prepare the next stop after the reader has settled. Large chapters are built
// only while the page is idle, so the frame that carries the visitor through a
// passage never has to construct its destination.
function jtAhead(){
  clearTimeout(J.aheadTimer);
  J.aheadTimer=setTimeout(jtAheadIdle,450);
}
function jtAheadIdle(){
  if(!caseBox.open)return;
  if(J.wasPassage||J.warping||performance.now()-J.lastScrollAt<650){J.aheadTimer=setTimeout(jtAheadIdle,220);return}
  const from=activeIndex,next=from+1;
  if(next>=projects.length||J.mounted.has(next)||!J.worlds.length)return;
  jtMount(next);
}

function openCase(p,play){
  stopReel();
  const index=projects.indexOf(p),entering=!caseBox.open;
  if(entering){
    prepareTour(index);
    root.classList.add('pageclip');
    root.classList.add('reading');
    caseBox.showModal();
    bar.focus({preventScroll:true});
    geometryDirty=true;
    watchTour();
    jtObserveMounted();
  }
  jtMount(index);
  const part=location.hash.split('/'),codeIndex=Number(part[2]||1)-1;
  if(part[1]==='build'&&Number.isInteger(codeIndex)&&codeIndex>=0&&codeIndex<3)viewCode(index,codeIndex);
  const step=Math.max(0,routes.indexOf(part[1]));
  jump(index,step,true);
  if(!reduce.matches){
    if(entering)caseBox.animate([{opacity:0},{opacity:1}],{duration:245,easing:'ease-out'});
    if(!play)jtWarp(index,step,true);
    else softReveal($('demo'));
  }
  if(play){$('demo').scrollIntoView({block:'center',behavior:'instant'});$('demo').play().catch(()=>{})}
}

function initJourney(){
  caseBox.classList.add('journey');
  const line=bar.querySelector('.tourline');
  if(line&&!line.querySelector('.jTrail')){
    const t=document.createElement('div');t.className='jTrail';t.setAttribute('role','group');t.setAttribute('aria-label',jtCopy().progress);
    t.innerHTML=`<span class="jTrailLabel" data-en="Journey">${jtCopy().journey}</span><div class="jTrailDots">${projects.map((p,i)=>`<button type="button" class="jTrailDot" data-jump="${i}" ${tone(i)} aria-label="${jtPad(i+1)} · ${productName(i)}" title="${productName(i)}"><span class="visuallyHidden"></span></button>`).join('')}</div><span class="jTrailCount" aria-hidden="true">01 / 06</span>`;
    line.insertBefore(t,line.querySelector('.projectSwitch'));
    J.trail=t;J.dots=Array.from(t.querySelectorAll('[data-jump]'));J.count=t.querySelector('.jTrailCount');
  }
  if(!J.warp){
    const w=document.createElement('div');w.className='jWarp';w.setAttribute('aria-hidden','true');
    w.innerHTML='<div class="jWarpCore"><small></small><div class="jWarpIcon"></div><strong></strong><span></span></div>';
    caseBox.appendChild(w);J.warp=w;
  }
  caseBox.addEventListener('click',e=>{
    const b=e.target.closest('[data-jump]');if(!b)return;
    jump(Number(b.dataset.jump),0);
  });
  caseBox.addEventListener('scroll',()=>{J.lastScrollAt=performance.now()}, {passive:true});
  // Hovering or focusing a destination is intent too: warm that world while
  // the pointer settles, so the click itself only has to run the transition.
  // The same cue works on the landing page's cards and shelf links.
  const target=e=>e.target.closest?.('[data-jump],[data-pick],.card[data-id],#shelf a[href^="#project-"]');
  const warmTarget=b=>{
    if(J.warping||!b)return;
    const raw=b.dataset.jump??b.dataset.pick;
    let i=raw==null?-1:Number(raw);
    if(raw==null){
      const id=b.dataset.id||(b.getAttribute('href')||'').replace(/^#project-/,'').split('/')[0];
      i=projects.findIndex(p=>p.id===id);
    }
    if(!Number.isInteger(i)||i<0||i>=projects.length)return;
    if(!caseBox.open){
      if(tourLocale!==lang||!J.worlds.length)prepareTour(i);
      else if(!J.mounted.has(i))jtMount(i);
      return;
    }
    if(tourLocale!==lang||!J.worlds.length||J.mounted.has(i))return;
    jtMount(i);
  };
  document.addEventListener('pointerover',e=>{
    const b=target(e);if(!b)return;
    clearTimeout(J.pickTimer);
    J.pickTimer=setTimeout(()=>warmTarget(b),70);
  });
  document.addEventListener('pointerdown',()=>clearTimeout(J.pickTimer));
  document.addEventListener('focusin',e=>{clearTimeout(J.pickTimer);J.pickTimer=setTimeout(()=>warmTarget(target(e)),120)});
}

// Defer chapter construction until a project link gets attention.
function warmUp(){
  if(tourLocale===lang&&J.worlds.length)return;
  if(warmUp.armed)return;
  warmUp.armed=true;
  let queued=false,done=false;
  const events=['pointerover','focusin'];
  const cleanup=()=>{for(const name of events)removeEventListener(name,onIntent)};
  const run=()=>{
    if(done)return;
    done=true;warmUp.armed=false;
    if(tourLocale!==lang||!J.worlds.length)prepareTour(activeIndex);
  };
  function onIntent(e){
    if(done||queued||e.target.closest?.('.xPick')||!e.target.closest?.('a[href^="#project-"],#grid'))return;
    queued=true;cleanup();
    if('requestIdleCallback'in window)requestIdleCallback(run,{timeout:1600});
    else setTimeout(run,60);
  }
  for(const name of events)addEventListener(name,onIntent,{passive:true});
}

// A native scroll enters a passage. After the gesture settles, finish its
// camera path once. Navigation, a new gesture or a change of mind can interrupt.
const crossing={frame:0,timer:0,dir:0,last:0,touch:false,armed:false}
function stopCrossing(){
 clearTimeout(crossing.timer)
 cancelAnimationFrame(crossing.frame)
 crossing.frame=0
 crossing.armed=false
 caseBox.classList.remove('crossing')
}
function followPassage(i,p,top,height,view,dir){
 if(!crossing.armed||crossing.frame||J.warping||crossing.touch||reduce.matches||!dir)return
 const exit=top+height-view
 if(dir>0?(top>view*.55||exit < -view*.18):(exit < -view*.52||top>view*.15))return
 clearTimeout(crossing.timer)
 crossing.timer=setTimeout(()=>{
   if(!crossing.armed||!caseBox.open||reduce.matches||J.warping||crossing.touch||viewer.open||!p.isConnected)return
   jtMount(i+1)
   const m=jtMeasure(i),start=caseBox.scrollTop,h=caseBox.clientHeight
   const first=m.passage,last=m.passage+m.passageHeight-h
   const target=dir===1?jtMeasure(i+1).stages[0]:Math.max(m.stages[5],m.passage-h)
   if((target-start)*dir<2)return
   const from=dir===1?first:last,to=dir===1?last:first
   const points=[[0,start]]
   let ms=0
   for(const [position,duration] of [[from,420],[to,1260],[target,560]]){
     if((position-points.at(-1)[1])*dir<=0)continue
     ms+=duration
     points.push([ms,position])
   }
   crossing.armed=false
   caseBox.classList.add('crossing')
   const begin=performance.now()
   function tick(now){
     if(!caseBox.open||reduce.matches||!p.isConnected||viewer.open){stopCrossing();return}
     const elapsed=now-begin
     let j=1
     while(j<points.length-1&&elapsed>points[j][0])j++
     const [a,y]=points[j-1],[b,z]=points[j]
     const u=Math.min(1,(elapsed-a)/(b-a))
     const eased=u*u*(3-2*u)
     caseBox.scrollTop=y+(z-y)*eased
     if(elapsed<ms)crossing.frame=requestAnimationFrame(tick)
     else{stopCrossing();queueSync()}
   }
   crossing.frame=requestAnimationFrame(tick)
 },85)
}
function installCrossings(){
 const arm=()=>{stopCrossing();crossing.dir=0;crossing.armed=true;crossing.last=caseBox.scrollTop}
 caseBox.addEventListener('wheel',e=>{if(!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){
   arm();crossing.dir=Math.sign(e.deltaY);queueSync()
 }},{passive:true})
 caseBox.addEventListener('pointerdown',stopCrossing,{passive:true})
 caseBox.addEventListener('touchstart',e=>{if(e.target.closest('input[type=range]')){stopCrossing();return}arm();crossing.touch=true;crossing.y=e.touches[0].clientY},{passive:true})
 caseBox.addEventListener('touchmove',e=>{
   if(e.touches.length!==1){stopCrossing();return}
   const y=e.touches[0].clientY
   if(Math.abs(crossing.y-y)>4){crossing.dir=Math.sign(crossing.y-y);crossing.y=y}
 },{passive:true})
 caseBox.addEventListener('touchend',e=>{crossing.touch=e.touches.length>0;if(!crossing.touch)queueSync()},{passive:true})
 caseBox.addEventListener('touchcancel',()=>{crossing.touch=false;stopCrossing()},{passive:true})
 caseBox.addEventListener('keydown',e=>{
   if(['ArrowDown','ArrowUp','PageUp','PageDown',' '].includes(e.key)&&!e.target.matches('button,input,a'))arm()
   else stopCrossing()
 })
 caseBox.addEventListener('scroll',()=>{
   if(!crossing.armed)return
   const y=caseBox.scrollTop
   if(y!==crossing.last){crossing.dir=Math.sign(y-crossing.last);crossing.last=y;clearTimeout(crossing.timer)}
 },{passive:true})
 caseBox.addEventListener('close',stopCrossing)
 window.addEventListener('resize',()=>{if(!matchMedia('(pointer:coarse)').matches)stopCrossing()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCrossing()})
}
// Never dispatch synthetic clicks. Demonstrate the gesture above the live target.
const tutor={timer:0,overlay:null,seen:new WeakSet()}
const groupSelector='.cut,.flowpick,.signal,.tabs,.trial,.showcase,.experiment,.visual,.archive,.fileDesk>div,.proofrow,.editor .codepane,.xPick,#shelf,#reel,#proofs'
const targetSelector='input[type=range],.peek,[data-node-jump],[data-source-jump],[data-test-jump],[data-screen],[data-film],[data-doc],[data-snippet],[data-flow],[data-trial],[data-feedback],[data-channel],[data-clock],[data-approve],[data-replay],.expandCode,summary'
function clearHint(){
 clearTimeout(tutor.timer)
 tutor.overlay?.remove()
 tutor.overlay=null
}
function guideTarget(group){
 if(group.matches('.xPick'))return group
 if(group.id==='shelf')return group.querySelector('a')
 if(group.id==='reel')return group.querySelector('.card.current .cardcopy a')||group.querySelector('.card.current')
 if(group.matches('.visual')&&group.querySelector('.quickApproval button'))return group.querySelector('.quickApproval button')
 const items=[...group.querySelectorAll(targetSelector)].filter(el=>el.getClientRects().length&&!el.disabled)
 return items.find(el=>el.matches('input'))||items.find(el=>el.getAttribute('aria-pressed')!=='true')||items[0]
}
function showGesture(group,target,rect){
 const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<=700
 const drag=target.matches('input,.xPick')||(mobile&&target.matches('.card'))
 const mirror=group.matches('.compare')
 const host=caseBox.open?caseBox:document.body
 const cue=document.createElement('div')
 cue.className='gestureCue'+(drag?' dragCue':'')
 cue.setAttribute('aria-hidden','true')
 const pointer=mobile?'M8 12V4a2 2 0 0 1 4 0v6-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v5q0 4-3 7H9l-6-8q0-3 3-2l2 2z':'M4 2l15 11-7 1 4 7-3 1-4-7-5 5Z'
 const hint=drag?(mobile?T('左右滑动','Swipe'):T('左右拖动','Drag')):mobile?T('轻点试试','Tap'):T('点击试试','Click')
 cue.innerHTML='<i></i><div><svg viewBox="0 0 24 24"><path d="'+pointer+'"/></svg><span>'+hint+'</span></div>'
 let x=rect.left+rect.width*.72,y=rect.top+rect.height*.58
 if(drag){
   const input=target.matches('input')
   const ratio=input?(target.valueAsNumber-Number(target.min))/(Number(target.max)-Number(target.min)):.55
   x=rect.left+rect.width*ratio
   y=rect.top+rect.height*(mirror?.43:target.matches('.card')?.69:.5)
   const move=Math.min(88,rect.width*.32)
   cue.style.setProperty('--travelX',(ratio>.48?-move:move)+'px')
 }
 if(target.matches('.peek'))y=rect.bottom-24
 if(x>innerWidth-108)cue.classList.add('flipHint')
 cue.style.left=x+'px';cue.style.top=y+'px'
 if(y>innerHeight-80||(!drag&&y>(caseBox.open?J.inset:60)+55))cue.classList.add('aboveHint')
 host.append(cue)
 tutor.overlay=cue
 tutor.seen.add(group)
 const choices=group.querySelectorAll('button:not([hidden],[data-deeper],[data-reset]),summary')
 if(choices.length<10)choices.forEach((item,i)=>{
   if(item.closest(groupSelector)!==group||!item.getClientRects().length)return
   item.animate([{outline:'1px solid transparent',outlineOffset:'0px'},{outline:'2px solid #88a2c5aa',outlineOffset:'3px'},{outline:'1px solid transparent',outlineOffset:'6px'}],{duration:820,delay:90*i})
 })
 cue.addEventListener('animationend',e=>{if(e.target===cue)cue.remove()})
}
function queueHint(delay=380){
 clearHint()
 if(reduce.matches||viewer.open||document.hidden||crossing.touch)return
 tutor.timer=setTimeout(()=>{
   if(J.warping||crossing.frame||glideFrame){queueHint(220);return}
   if(viewer.open||reduce.matches||document.hidden||crossing.touch)return
   const top=caseBox.open?J.inset:60,mid=(innerHeight+top)/2
   const scope=caseBox.open?(J.worlds[activeIndex]||caseBox):document.querySelector('main')
   let best=null,distance=Infinity
   for(const group of scope.querySelectorAll(groupSelector)){
     if(tutor.seen.has(group)||group.closest('[inert]')||group.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))continue
     const r=group.getBoundingClientRect()
     if(r.bottom<top+25||r.top>innerHeight-40)continue
     const target=guideTarget(group)
     if(!target)continue
     const rect=target.getBoundingClientRect(),y=rect.y+rect.height/2
     if(y<top+22||y>innerHeight-36||rect.width<1||rect.x>=innerWidth||rect.right<=0)continue
     const score=Math.abs(y-mid)
     if(score<distance){best=[group,target,rect];distance=score}
   }
   if(best)showGesture(...best)
 },delay)
}
function installHints(){
 const moved=()=>{if(crossing.frame)clearHint();else queueHint()}
 caseBox.addEventListener('scroll',moved,{passive:true})
 window.addEventListener('scroll',moved,{passive:true})
 caseBox.addEventListener('touchend',()=>queueHint(430),{passive:true})
 caseBox.addEventListener('close',()=>queueHint())
 window.addEventListener('resize',()=>queueHint())
 document.addEventListener('pointerdown',clearHint,true)
 document.addEventListener('keydown',clearHint,true)
 for(const name of ['input','click'])document.addEventListener(name,e=>{
   const group=e.target.closest(groupSelector)
   if(group)tutor.seen.add(group)
   clearHint()
   if(e.target.closest('[data-clock],[data-approve]')&&group){
     tutor.seen.delete(group);queueHint(700)
   }
 },true)
 queueHint(1700)
}
// A short transition finishes at the interaction, never at the next chapter.
// The four non-interactive result interludes hold briefly before revealing results.
function followCut(m,scroll,view){
 const dir=crossing.dir
 if(!dir||!crossing.armed||crossing.frame||crossing.touch||reduce.matches||J.warping)return
 const room=view-m.inset
 for(const cut of m.cuts){
   const top=cut.top-scroll-m.inset,h=cut.height
   const bias=dir*Math.max(0,h-room)/2
   const offset=top+(h-room)/2-bias
   const visible=Math.min(room,top+h)-Math.max(0,top)
   if(visible<Math.min(room*.25,h*.38)||dir*offset<14)continue
   const interactive=!!cut.el.querySelector('input,button:not([hidden])')
   clearTimeout(crossing.timer)
   crossing.timer=setTimeout(()=>{
     if(!crossing.armed||crossing.touch||J.warping||reduce.matches||!caseBox.open||viewer.open||!cut.el.isConnected)return
     const start=caseBox.scrollTop
     const center=cut.el.getBoundingClientRect().top+start+(cut.el.offsetHeight-view-m.inset)/2-bias
     if((center-start)*dir<10)return
     const next=interactive?center:dir>0?cut.top+h-m.inset:cut.top-view
     const duration=Math.min(680,360+Math.abs(center-start)*.85)
     const begin=performance.now()
     crossing.armed=false
     clearHint()
     function advance(now){
       if(!caseBox.open||viewer.open||reduce.matches||!cut.el.isConnected){stopCrossing();return}
       const t=(now-begin)/duration
       const out=!interactive&&t>1+680/duration
       const ratio=out?(now-begin-duration-680)/510:t
       const u=Math.min(1,Math.max(0,ratio)),ease=u*u*(3-2*u)
       caseBox.scrollTop=out?center+(next-center)*ease:start+(center-start)*ease
       if(u<1||(!interactive&&!out))crossing.frame=requestAnimationFrame(advance)
       else{stopCrossing();queueHint(240)}
     }
     crossing.frame=requestAnimationFrame(advance)
   },120)
   break
 }
}
function installAppearance(){
 const buttons=[document.querySelector('.tools'),document.querySelector('.utility')].map(host=>{
   const b=document.createElement('button')
   b.className='appearance';b.type='button';host.prepend(b)
   b.onclick=()=>{
     const dark=root.classList.toggle('dark')
     try{localStorage.setItem('xwron.theme',dark?'dark':'light')}catch{}
     refresh()
     document.dispatchEvent(new Event('palettechange'))
   }
   return b
 })
 function refresh(){
   const dark=root.classList.contains('dark')
   const name=dark?T('切换到浅色','Switch to light'):T('切换到深色','Switch to dark')
   const path=dark?'M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0':'M20.8 14.4A9 9 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4Z'
   for(const b of buttons){b.title=b.ariaLabel=name;b.innerHTML=svg(path)}
   const src=dark?'prism.svg?v=raven':'pearl.svg?v=shell'
   document.querySelectorAll('.signature,#home .object>img').forEach(el=>el.setAttribute('src',src))
   document.querySelector('link[rel=icon]').setAttribute('href',src)
 }
 refresh()
 new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['lang']})
}
installAppearance()
installCrossings()
installHints()
initJourney();
render();
route();
warmUp();

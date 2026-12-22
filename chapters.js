// Keep the six chapter anchors intact. Each interval is part of the same scroll surface.
function labCue(i){
 if(i===1)return `<div class="cutWaves" aria-hidden="true">${Array.from({length:27},(_,k)=>`<i style="--amp:${(18+Math.abs(Math.sin((k+i)*1.76))*70).toFixed(1)}%;--n:${k}"></i>`).join('')}</div>`
 const pair=[
   ['01　02','04　05'],[],
   [T('正文','Text')+'　12',T('配图','Image')+'　21'],
   [T('草稿','Draft'),T('复核','Check')],
   ['2 h','1 h'],
   [T('待审批','Pending'),T('已拒绝','Declined')]
 ][i]
 return `<div class="cutPair" aria-hidden="true"><b>${pair[0]}</b><b>${pair[1]}</b></div>`
}
function addCuts(story,i){
 const z=details()[i]
 const questions=T([
   '怎样让不同的意见都被听见？','镜子里的衣服，怎样跟上人的动作？','哪些信息可以交给捐赠人？',
   '换个平台，怎样保留事实？','同一场台风，每户人家要做的准备一样吗？','文件移动之前，谁来确认？'
 ],[
   'How can every perspective be heard?','How does the outfit follow you in the mirror?','What can be shared with a donor?',
   'Can the format change without changing the facts?','Does every household need the same plan?','Who approves a move?'
 ])
 const actions=T(['模拟一次事件丢失','把回传时间调到 600 ms','改动一处人数','去掉免责声明','把时间拨到峰值前 1 小时','模拟拒绝移动'],
                 ['Drop an event','Set the return delay to 600 ms','Change the headcount','Remove the disclaimer','Set one hour to peak','Decline the move'])
 const resultSymbols=['M5 12l4 4L19 6 M5 18h14','M3 9q0-3 4-3h10q4 0 4 3v6q0 3-3 3h-2l-4-4-4 4H6q-3 0-3-3z','M6 4h12v5q0 6-6 6T6 9zM6 6H3q0 6 4 6m11-6h3q0 6-4 6M12 15v5M8 20h8','M5 3h14v11H5zM9 14l-2 7 5-3 5 3-2-7M9 8l2 2 4-4','M3 12l6 6L21 5','M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10']
 const head=(n)=>`<div class="cutRoute"><span>${jtPad(n)}　${labels()[n-1]}</span><i></i><span>${jtPad(n+1)}　${labels()[n]}</span></div>`
 const layers=[0,1,2].map(n=>`<i style="--n:${n}">${n===2?svg(iconPaths[i]):''}</i>`).join('')
 const source=z[6].map((name,k)=>{
   const sample=extracts[i][k],line=sample.lines.find((line,n)=>n+sample.a>=sample.lo&&line.trim())||sample.lines.find(line=>line.trim())||''
   return `<button type="button" data-source-jump="${k}" style="--n:${k}"><span><em>0${k+1}</em>${name}<b>↗</b></span><code>${safeCode(line.trim().slice(0,90))}</code></button>`
 }).join('')
 const scenes=[
  `<div class="cutQuestion"><div class="cutModel" aria-hidden="true">${layers}</div><strong>${questions[i]}</strong></div>`,
  `<div class="cutNetwork">${z[4].map((node,k)=>`<button type="button" style="--n:${k}" data-node-jump="${k}"><i>${jtPad(k+1)}</i><b>${node}</b></button>`).join('')}</div>`,
  `<div class="cutSources">${source}</div>`,
  `<div class="cutLaunch">${labCue(i)}<button type="button" data-test-jump="${[1,600,1,1,1,2][i]}"><i>${svg('M9 5l10 7-10 7z')}</i><span>${actions[i]}</span></button></div>`,
  `<div class="cutSeal"><div aria-hidden="true"><i></i><i></i><i></i>${svg(resultSymbols[i])}</div><strong>${z[9]}</strong></div>`
 ]
 const stages=story.querySelectorAll(':scope > .stage')
 scenes.forEach((art,k)=>{
   stages[k].insertAdjacentHTML('afterend',`<div class="cut cut${k+1}"><div class="cutInner">${head(k+1)}${art}</div></div>`)
 })
}
function scrubCuts(metrics,scroll,view){
 if(reduce.matches||!metrics)return
 const line=scroll+view,span=view-metrics.inset
 for(const cut of metrics.cuts){
   const t=Math.max(0,Math.min(1,(line-cut.top)/(span+cut.height)))
   const u=Math.round(t*1000)
   if(cut.last===u)continue
   cut.last=u
   const box=cut.el
   box.style.setProperty('--t',u/1000)
   box.previousElementSibling.style.setProperty('--away',Math.max(0,Math.min(1,(t-.2)*2.5)))
   box.nextElementSibling.style.setProperty('--into',Math.max(0,Math.min(1,(.77-t)*2.7)))
 }
}
$('body').addEventListener('click',e=>{
 const button=e.target.closest('.cut button')
 if(!button)return
 const story=button.closest('.story'),i=Number(story.dataset.project),data=button.dataset
 let step
 if('nodeJump'in data){flow(i,+data.nodeJump);step=2}
 if('sourceJump'in data){viewCode(i,+data.sourceJump);step=3}
 if('testJump'in data){
   const slider=story.querySelector('.experiment input')
   if(slider)slider.value=data.testJump
   calculate(i,+data.testJump);step=4
 }
 if(step!==undefined){jump(i,step);const target=story.querySelectorAll(':scope > .stage')[step];target.tabIndex=-1;target.focus({preventScroll:true})}
})

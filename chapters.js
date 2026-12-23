// The small demonstrations are local to the chapter and never block scrolling.
function invitation(i){
 const captions=T(['交换观点','拖动分界线','查看内部版','改成短帖','切换到临近阶段','打开文件夹'],['Swap perspectives','Drag the divider','Show internal view','Make a short post','Approach the peak','Open folder'])
 const back=T(['恢复座次','','查看公开版','还原长文','回到准备阶段','收起文件'],['Reset seats','','Show public view','Restore article','Back to preparation','Close folder'])
 if(i===1)return `<label class="mirror"><span><i></i></span><input type="range" min="5" max="95" value="50" aria-label="${captions[i]}"><small>↔　${captions[i]}</small></label>`
 const art=[
  `<i class="debate"><b>A</b><b>B</b><b>C</b><b>D</b></i>`,'',
  `<i class="receipt">${T('活动记录','Activity log')} · 12<br><b>${T('参与者 A','Person A')}</b><b>ID 0086</b></i>`,
  `<i class="post"><b>ABF</b><em></em><em></em><em></em><em></em></i>`,
  `<i class="radar"><b>${T('峰值前','Peak in')} <span>3</span> h</b></i>`,
  `<i class="folder"><b>${T('合同','Contract')}.pdf</b><em></em></i>`
 ]
 return `<button class="peek" type="button" aria-pressed="false" data-on="${back[i]}" data-off="${captions[i]}">${art[i]}<small>${captions[i]} ↗</small></button>`
}
$('body').addEventListener('input',e=>{
 if(e.target.matches('.mirror input'))e.target.parentElement.style.setProperty('--split',e.target.value+'%')
})
$('body').addEventListener('click',e=>{
 const b=e.target.closest('.peek')
 if(!b)return
 const on=b.getAttribute('aria-pressed')!=='true'
 b.setAttribute('aria-pressed',on)
 b.querySelector('small').textContent=(on?b.dataset.on:b.dataset.off)+' ↗'
 const time=b.querySelector('.radar span')
 if(time)time.textContent=on?'1':'3'
})
function launch(i){
 const options=T([
 ['丢失 03','补齐 03'],['快速回传','延迟回传'],['人数有误','项目错配'],['删去声明','添加无来源主张'],['准备','临近','峰值'],['拒绝','批准']
 ],[
 ['Drop 03','Restore 03'],['Fast return','Slow return'],['Wrong count','Wrong ID'],['Omit disclaimer','Unsourced claim'],['Prepare','Near','Peak'],['Decline','Approve']
 ])[i]
 const legend=T(['重放事件流','选择模拟回传时间','找出反馈里的矛盾','哪种草稿会被退回？','把时间拨到…','移动采购合同？'],['Replay events','Simulate return time','Check the discrepancy','Which draft fails review?','Set the clock','Move the contract?'])[i]
 const values=[[1,2],[80,600],[1,2],[1,2],[2,1,0],[2,1]][i]
 const marks=[['01  02  ×  04','01  02  03  04'],['80 ms','600 ms'],['12 ≠ 21','A ≠ B'],['−','+'],['−2 h','−1 h','0 h'],['×','✓']][i]
 return `<div class="fork"><strong>${legend}</strong><div>${options.map((v,n)=>`<button type="button" data-test-jump="${values[n]}" style="--n:${n}"><b>${marks[n]}</b>${v} ↗</button>`).join('')}</div></div>`
}
function finish(i,title,symbol){
 const motifs=['09','P1　/　P2','WowLand','ABF','4 + 3','.skill']
 return `<div class="finale"><div aria-hidden="true"><b>${motifs[i]}</b>${svg(symbol)}</div><strong>${title}</strong></div>`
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
 const resultSymbols=['M5 12l4 4L19 6 M5 18h14','M3 9q0-3 4-3h10q4 0 4 3v6q0 3-3 3h-2l-4-4-4 4H6q-3 0-3-3z','M6 4h12v5q0 6-6 6T6 9zM6 6H3q0 6 4 6m11-6h3q0 6-4 6M12 15v5M8 20h8','M5 3h14v11H5zM9 14l-2 7 5-3 5 3-2-7M9 8l2 2 4-4','M3 12l6 6L21 5','M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10']
 const head=(n)=>`<div class="cutRoute"><span>${jtPad(n)}　${labels()[n-1]}</span><i></i><span>${jtPad(n+1)}　${labels()[n]}</span></div>`
 const source=z[6].map((name,k)=>{
   const sample=extracts[i][k],line=sample.lines.find((line,n)=>n+sample.a>=sample.lo&&line.trim())||sample.lines.find(line=>line.trim())||''
   return `<button type="button" data-source-jump="${k}" style="--n:${k}"><span><em>0${k+1}</em>${name}<b>↗</b></span><code>${safeCode(line.trim().slice(0,90))}</code></button>`
 }).join('')
 const scenes=[
  `<div class="cutQuestion">${invitation(i)}<strong>${questions[i]}</strong></div>`,
  `<div class="cutNetwork">${z[4].map((node,k)=>`<button type="button" style="--n:${k}" data-node-jump="${k}"><i>${jtPad(k+1)}</i><b>${node}</b></button>`).join('')}</div>`,
  `<div class="cutSources">${source}</div>`,
  launch(i),finish(i,z[9],resultSymbols[i])
 ]
 const stages=story.querySelectorAll(':scope > .stage')
 scenes.forEach((art,k)=>{
   const angle=[[1,0,-1,0,1],[-1,1,0,-1,0],[0,-1,1,0,-1],[1,0,1,-1,1],[0,1,-1,1,0],[-1,-1,0,1,-1]][i][k]
   stages[k].style.setProperty('--exit',angle)
   stages[k+1].style.setProperty('--entry',angle)
   stages[k].insertAdjacentHTML('afterend',`<div class="cut cut${k+1} ${projects[i].id}Cut"><div class="cutInner">${head(k+1)}${art}</div></div>`)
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

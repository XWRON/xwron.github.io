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
 if(e.target.matches('.latency input')){
   const parent=e.target.parentElement
   parent.querySelector('output').value=e.target.value+' ms'
   parent.querySelector('button').dataset.testJump=e.target.value
 }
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
function addCuts(story,i){
 const z=details()[i]
 const questions=T([
   '怎样让不同的意见都被听见？','镜子里的衣服，怎样跟上人的动作？','哪些信息可以交给捐赠人？',
   '换个平台，怎样保留事实？','同一场台风，每户人家要做的准备一样吗？','文件移动之前，谁来确认？'
 ],[
   'How can every perspective be heard?','How does the outfit follow you in the mirror?','What can be shared with a donor?',
   'Can the format change without changing the facts?','Does every household need the same plan?','Who approves a move?'
 ])
 const source=z[6].map((name,k)=>{
   const sample=extracts[i][k],line=sample.lines.find((line,n)=>n+sample.a>=sample.lo&&line.trim())||sample.lines.find(line=>line.trim())||''
   return `<button type="button" data-source-jump="${k}" style="--n:${k}"><span><em>0${k+1}</em>${name}<b>↗</b></span><code>${safeCode(line.trim().slice(0,90))}</code></button>`
 }).join('')
 // Each row has its own composition. The chapter selector remains the index.
 const btn=(kind,n,html)=>`<button type="button" data-${kind}-jump="${n}" style="--n:${n}">${html}</button>`
 const node=n=>btn('node',n,z[4][n])
 const src=n=>btn('source',n,z[6][n]+' ↗')
 const test=(n,name)=>btn('test',n,name)
 const strip=(n)=>Array.from({length:n},(_,k)=>`<i style="--n:${k}"></i>`).join('')
 const scene=(name,html)=>[name,html]
 const scenes=[
 ()=>[
 scene('voices',`<div class="cutQuestion">${invitation(i)}<strong>${questions[i]}</strong></div>`),
 scene('dialogue',`<div>${node(0)}${node(1)}</div><span>↘　↙</span><div>${node(2)} → ${node(3)}</div>`),
 scene('terminal',`<div class="cutSources">${source}</div>`),
 scene('broken',`<strong>01　02　${test(1,'03')}　04　05</strong><p>${T('点掉 03，看看重放会怎样。','Remove 03 to test replay.')}</p>${test(2,T('补齐事件 ↗','Restore the event ↗'))}`),
 scene('bars',`<div>${strip(9)}</div><strong>${z[9]}</strong>`)],
 ()=>[
 scene('compare',`${invitation(i)}<strong>${questions[i]}</strong>`),
 scene('film',`<div>${[0,1,2,3].map(node).join('')}</div>`),
 scene('shutter',`<div>${strip(12)}</div><aside>${[0,1,2].map(src).join('')}</aside>`),
 scene('latency',`<strong>80 ms + <output>260 ms</output></strong><input aria-label="${T('模拟回传','Return delay')}" type="range" min="0" max="900" step="10" value="260">${test(260,T('带入延迟实验 ↗','Try this delay ↗'))}`),
 scene('splitFilm',`<div>P1<small>${T('真机链路验证','Device pipeline verified')}</small></div><div>P2<small>${T('匹配策略实验中','Matching in progress')}</small></div>`)],
 ()=>[
 scene('privacy',`<strong>${questions[i]}</strong>${invitation(i)}`),
 scene('audit',`<div>${z[4].map((x,k)=>btn('node',k,'✓　'+x)).join('')}</div>`),
 scene('redact',`<strong>${T('哪些字段要留下？','Which fields stay?')}</strong><div>${src(0)}${src(1)}${src(2)}</div>`),
 scene('mismatch',`<span>${T('正文','Text')}　12</span>≠${test(1,T('配图　21','Image　21'))}<p>${T('点出有误的配图，或','Tap the incorrect image or ')}${test(2,T('检查项目编号 ↗','check project IDs ↗'))}</p>`),
 scene('awardPhoto',`<button data-doc="0"><img loading="lazy" src="g55.webp" alt="WowLand"><span>${z[9]} ↗</span></button>`)],
 ()=>[
 scene('typecase',`${invitation(i)}<strong>${questions[i]}</strong>`),
 scene('branching',`${node(0)}<span>↙　　 ↘</span><div>${node(1)} ${node(2)}</div><span>↘　　 ↙</span>${node(3)}`),
 scene('deck',`<div class="cutSources">${source}</div>`),
 scene('editLine',`<strong>${T('改一笔，再送审。','Edit before review.')}</strong><p>${test(1,'− '+T('免责声明','Disclaimer'))}${test(2,'+ '+T('无来源的主张','Unsourced claim'))}</p>`),
 scene('stamp',`<button data-doc="1">ABF<small>${z[9]} ↗</small></button>`)],
 ()=>[
 scene('eye',`${invitation(i)}<strong>${questions[i]}</strong>`),
 scene('wind',`<div>${strip(7)}</div><aside>${[0,1,2,3].map(node).join('')}</aside>`),
 scene('forecast',`<div>${[0,1,2].map(src).join('')}</div>`),
 scene('clockFace',`<strong>${T('距离峰值','Time to peak')}</strong><div>${test(2,'−2 h')}${test(1,'−1 h')}${test(0,'0 h')}</div>`),
 scene('checks',`<div>${strip(4)}<br>${strip(3)}</div><p>${z[9]}</p>`)],
 ()=>[
 scene('inbox',`<strong>${questions[i]}</strong>${invitation(i)}`),
 scene('directories',`<div>${z[4].map((x,k)=>btn('node',k,'└─ '+x)).join('')}</div>`),
 scene('contract',`<div><b>office-inbox-archiver</b>${[0,1,2].map(src).join('')}</div>`),
 scene('sign',`<div>${T('移动申请','Move request')}　/　01<strong>${T('采购合同','Purchase contract')}.docx</strong><p>${test(2,T('拒绝','Decline'))}${test(1,T('批准','Approve'))}</p></div>`),
 scene('rename',`<span>${T('新建文档最终版2','New document final 2')}.docx</span><strong>${T('软件维护服务合同','Software maintenance contract')}</strong><small>↳ ${T('项目 B / 合同 / 2026','B / Contracts / 2026')}</small>`)]
 ][i]()
 const stages=story.querySelectorAll(':scope > .stage')
 scenes.forEach(([name,art],k)=>{
   const angle=[[1,0,-1,0,1],[-1,1,0,-1,0],[0,-1,1,0,-1],[1,0,1,-1,1],[0,1,-1,1,0],[-1,-1,0,1,-1]][i][k]
   stages[k].style.setProperty('--exit',angle)
   stages[k+1].style.setProperty('--entry',angle)
   stages[k].insertAdjacentHTML('afterend',`<div class="cut ${name}"><div class="cutInner">${art}</div></div>`)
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
// Condensed from the supplied v1.1.2 sample set and the local test record.
function archiveReport(){
 const files=T([
 ['新建文档最终版2','项目 B / 合同 / 2026','软件维护服务合同 · ¥18,000'],
 ['项目A-采购合同-2026','项目 A / 合同 / 2026','办公设备采购 · ¥50,000'],
 ['项目A-采购合同-2026-副本','重复组 · 等待选择','保留两份，不自动删除'],
 ['项目A-发票-办公用品','项目 A / 发票 / 2026','办公用品 · ¥680'],
 ['项目B-发票-差旅','项目 B / 发票 / 2025','差旅交通 · ¥1,260'],
 ['项目B-服务合同-2025','项目 B / 合同 / 2025','设备维护服务 · ¥24,000'],
 ['待补录材料','留在原位','正文为空 · 待人工确认']
 ],[
 ['New document final 2','B / Contracts / 2026','Software maintenance · ¥18,000'],
 ['A · Purchase contract','A / Contracts / 2026','Equipment · ¥50,000'],
 ['A · Purchase contract copy','Duplicate · Choose one','Keep both files'],
 ['A · Supplies invoice','A / Invoices / 2026','Supplies · ¥680'],
 ['B · Travel invoice','B / Invoices / 2025','Travel · ¥1,260'],
 ['B · Service contract','B / Contracts / 2025','Maintenance · ¥24,000'],
 ['Incomplete record','Keep in place','Empty body · Manual review']
 ])
 const tests=T([
 ['正常归档','确认后移动 3 份合同、2 张发票，逐份核对内容一致，报告已保存。'],
 ['空目录','未找到可整理文件，停止执行，报告目录保持为空。'],
 ['重复文件','用户指定移动 10:00 的副本，11:00 的原件留在原处。'],
 ['无法读取','正文为空的材料和另一次复测中的损坏副本都留在原位，可读合同正常归档。'],
 ['审批被拒','目录已建，模拟标签已记录。发票留在原位，移动和重新申请均为 0 次。']
 ],[
 ['Normal run','Three contracts and two invoices moved after confirmation. Contents matched and the report was saved.'],
 ['Empty folder','Stopped without writing a report.'],
 ['Duplicate','The selected 10:00 copy moved. The 11:00 original stayed.'],
 ['Unreadable','Both the blank and the damaged test copy stayed. The readable contract moved.'],
 ['Rejected','Folder created and mock tags recorded. The invoice stayed. No moves or retries.']
 ])
 return `<div class="storyWidth dossier"><span class="micro">UGREEN　/　V1.1.2</span>
 <h3>${T('七份文件，会被放到哪里？','Where do seven files belong?')}</h3>
 <p>${T('按交付包中的虚构样本重建归档建议。点开文件查看判断依据。','Proposed routes reconstructed from fictional samples. Open a file to inspect the evidence.')}</p>
 <div class="fileDesk"><div>${files.map(([name,path,note],k)=>`<details ${k===0?'open':''}><summary>${name}.docx</summary><b>↳ ${path}</b><p>${note}</p></details>`).join('')}</div>
 <div><strong>5 / 5</strong><b>${T('本地用例符合预期','Local cases matched expectations')}</b>
 <p>${T('2026.12.02 · 样本副本实际移动并核验。审批、标签为模拟，尚未在 Uliya NAS 上验证。','2026.12.02 · Copies were moved and checked locally. Approval and tags were simulated. No Uliya NAS device test.')}</p>
 ${tests.map(([name,note],k)=>`<details ${!k?'open':''}><summary>${name}</summary><p>${note}</p></details>`).join('')}</div></div></div>`
}
$('body').addEventListener('click',e=>{
 const btn=e.target.closest('[data-approve]')
 if(!btn)return
 const area=btn.closest('.visual'),out=area.querySelector('.quickApproval'),start=area.querySelector('[data-approve=start]')
 const mode=btn.dataset.approve
 if(!out.contains(start))start.hidden=true
 out.innerHTML=mode==='start'?`<p>${T('模拟 · 将采购合同移到项目 A / 合同 / 2026？','Demo · Move to A / Contracts / 2026?')}</p><button data-approve="yes">${T('批准','Approve')}</button><button data-approve="no">${T('拒绝','Decline')}</button>`:`<p>${mode==='yes'?T('模拟回执 · 已归档 1 份，副本留在原位。','Demo · One file archived. Copy retained.'):T('模拟回执 · 移动 0 份，不重复申请。','Demo · No moves or retries.')}</p><button data-approve="start">${T('再试一次','Retry')}</button> <a href="#project-ugreen/design">${T('了解归档规则 ↓','Explore the rules ↓')}</a>`
 if(e.detail===0)out.querySelector('button').focus({preventScroll:true})
})

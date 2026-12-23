// Each vignette starts with an example and answers the action in place.
function vignette(i,on){
 const pairs=T([
  ['示例议题 · 新功能今天上线吗？|A 想尽早收反馈，B 担心故障。首轮各自回答，看不到彼此的意见。','交叉讨论 · B 回应 A|“可以先开放给十位用户。” 既能收到反馈，也把故障影响控制在小范围。'],
  ['概念片 · 绿色上衣与红色开衫|左右拖动，比较两个镜头中的造型。两段画面的场景也不同。'],
  ['公开示例 · 阅读活动共 12 人参加|只展示活动和人数。姓名与记录编号留在内部，避免随配图发给捐赠人。','内部示例 · 参与者 A / ID 0086|审核人能用编号核对来源。切回公开版，检查哪些字段已隐藏。'],
  ['官网原稿示例|周六，志愿者为家长举办线上交流会，分享日常照护经验。活动回放仅限报名家庭观看。','短帖示例|周六照护交流会结束啦！回放仅限报名家庭。篇幅缩短，观看权限保持不变。'],
  ['峰值前 3 小时 · 准备|示例清单先列出物资缺口，再保存离线卡片。试试把时间拨到 1 小时。','峰值前 1 小时 · 最后核对|已进入临近阶段。清单改为确认离线卡能打开、联络情况已核对。'],
  ['收件箱 · 两份同名采购合同|打开文件夹，看助手如何处理重复文件。','10:00 副本 · 11:00 原件|建议保留较新的原件，但两份都不删除。你选定归档件后，还要等平台批准。']
 ],[
  ['Example · Ship today?|A wants early feedback. B worries about outages. Neither sees the other’s first answer.','Discussion · B replies to A|“Start with ten users.” A small pilot gathers feedback with less exposure.'],
  ['Concept film · Green top and red cardigan|Drag to compare outfits in two different scenes.'],
  ['Public example · 12 readers|Only the event and count are shared. Names and IDs stay out of donor images.','Internal example · Person A / ID 0086|Reviewers can trace the record. Switch back to see which fields disappear.'],
  ['Example article|Volunteers hosted a caregiver discussion on Saturday. Only registered families may watch the replay.','Short post|Saturday recap! Replay for registered families only. Shorter copy preserves the access restriction.'],
  ['3 hours before peak · Prepare|List supply gaps and save an offline card. Try moving to one hour.','1 hour before peak · Check|Verify that the offline card opens and household contact status is recorded.'],
  ['Inbox · Two purchase contracts|Open the folder to inspect a duplicate.','10:00 copy · 11:00 original|The newer file is suggested. Neither is deleted. Choose a file, then await platform approval.']
 ])
 return pairs[i][Number(on)].split('|')
}
function cutHint(i,k){
 return T([
 ['点一个环节，追踪“今天上线吗？”这场示例讨论。','选一段代码，看看断线后怎样恢复讨论。','模拟重放一场会议。点 03 移除这条记录，再尝试补齐。'],
 ['点一帧，看看摄像头画面怎样变成换装画面。','选择处理步骤，查看它对镜中画面的影响。','拖动回传时间。左边先换色，右边等指令和画面都到达再跟上。'],
 ['点一项，看看活动记录要经过哪些检查才能外发。','点一项，查看哪些错误会让系统暂停出图。','原始记录是 12 人。点配图检查人数，或模拟关联错项目。'],
 ['点一个环节，看看原稿怎样变成待审核的草稿。','选一条规则，查看草稿生成后还要检查什么。','示例草稿已经生成。选一处改动，看看它能否通过检查。'],
 ['点一个步骤，追踪问卷答案怎样变成离线清单。','选一条规则，检查清单为什么会增减。','选一个时间点，比较同一户人家的示例清单。'],
 ['点一个步骤，了解重复合同如何被核验。','选择一条归档规则，看看文件会不会被误移。','模拟审批。用户已选定原件，平台是否允许移动？']
 ],[
 ['Choose a step to trace a message through a meeting.','Pick a snippet to explore recovery after disconnection.','Remove event 03, then restore it to compare replay results.'],
 ['Tap a frame to trace the outfit pipeline.','Pick a step to see how it affects the mirror.','Drag to change the delay. The right swatch waits for the signal and frame.'],
 ['Choose a review step before sharing a record.','Pick a check to see what blocks an image.','The source says 12. Check the image or simulate a project mismatch.'],
 ['Trace an article into a draft for review.','Choose a rule to see what happens after drafting.','Change the draft and see if it passes review.'],
 ['Trace an answer into an offline list.','Select a rule to see why items change.','Pick a time to compare one household’s sample checklists.'],
 ['Select a step to check duplicate contracts.','Pick a safeguard against moving the wrong file.','Mock approval. The user chose the original. Should the platform allow the move?']
 ])[i][k-1]
}
function testResult(i,n){
 return T([
 {1:'缺少 03。虽然已收到 05，记录仍不完整，暂不能宣布恢复。',2:'01 至 05 连续，重放位置一致。保存健康状态后才通知恢复。'},
 {},{1:'配图把 12 人写成 21 人。退回配图，正文保留 12 人。',2:'正文属于项目 A，记录来自 B。暂停生成，先核对来源。'},
 {1:'退回草稿。缺少免责声明，生成成功也不能发布。',2:'退回核实。英文稿新增了原文没有的主张，需要提供来源。'},
 {2:'准备清单 · 核对物资缺口，保存离线卡片。恰好 2 小时仍属准备阶段。',1:'最后核对 · 检查联络情况，确认离线卡片能打开。',0:'峰值已到 · 转为查看离线卡片，记录水电状态。'},
 {1:'核验通过。原件移到项目 A / 合同 / 2026，副本留在收件箱。',2:'移动 0 份。两份文件留在原位，已建目录保留，不重复申请。'}
 ],[
 {1:'Event 03 is missing. Receiving 05 alone does not prove recovery.',2:'Events 01–05 replayed in order. Save the healthy state before reporting recovery.'},
 {},{1:'The image changed 12 to 21. Return the image and keep 12 in the text.',2:'A and B are different projects. Pause generation and verify the source.'},
 {1:'Returned. A completed draft still needs the disclaimer.',2:'The translation adds an unsupported claim. Verify it before publishing.'},
 {2:'Prepare · Check supply gaps and save a card. Exactly two hours still counts.',1:'Final checks · Confirm contacts and offline access.',0:'At peak · Open the card and record utility status.'},
 {1:'Verified. Original moved to A / Contracts / 2026. Copy stayed.',2:'No files moved. Existing folder kept. No retry.'}
 ])[i][n]
}
// The small demonstrations are local to the chapter and never block scrolling.
function invitation(i){
 const captions=T(['开始交叉讨论','拖动分界线','查看内部版','改成短帖','切换到临近阶段','打开文件夹'],['Start discussion','Drag the divider','Show internal view','Make a short post','Approach the peak','Open folder'])
 const back=T(['返回独立首轮','','查看公开版','对照原稿','回到准备阶段','收起文件'],['First round','','Show public view','Restore article','Back to preparation','Close folder'])
 if(i===1)return `<label class="mirror"><span><i></i></span><input type="range" min="5" max="95" value="50" aria-label="${captions[i]}"><small>↔　${captions[i]}</small></label>`
 const art=[
  `<i class="debate"><b>A</b><b>B</b><b>C</b><b>D</b></i>`,'',
  `<i class="receipt">${T('活动记录','Activity log')} · 12<br><b>${T('参与者 A','Person A')}</b><b>ID 0086</b></i>`,
  `<i class="post"><b>ABF</b><em></em><em></em><em></em><em></em></i>`,
  `<i class="radar"><b>${T('峰值前','Peak in')} <span>3</span> h</b></i>`,
  `<i class="folder"><b>${T('采购合同','Purchase')}.docx</b><em></em></i>`
 ]
 return `<button class="peek" type="button" aria-pressed="false" data-on="${back[i]}" data-off="${captions[i]}">${art[i]}<small>${captions[i]} ↻</small></button>`
}
function cutNote(i,k){
 if(k===0){
   const [title,body]=vignette(i,false)
   return `<section class="cutNote" aria-live="polite"><b>${title}</b><p>${body}</p></section>`
 }
 if(k===4)return ''
 const action=[null,T('查看完整流程','Explore flow'),T('打开对应源码','Open snippet'),T('继续实验','Open experiment')][k]
 return `<section class="cutNote"><p role="status">${cutHint(i,k)}</p><button type="button" data-deeper="${k+1}" hidden>${action} ↓</button></section>`
}
// Sample inputs and outputs; the linked chapters keep the full implementation notes.
function stepExample(i,n,code){
 const paths=T([
 ['A 和 B 同时收到“今天上线吗？”，各自作答，避免第一个回答影响后面的人。','B 读到 A 想收反馈的理由，提出先让十位用户试用。主持人还能单独追问 B。','把“先试用”这条发言和轮次一起保存。断线后，页面有记录可以重放。','从 02 直接跳到了 04？即使收到了最后一条，也先查清漏掉的 03。'],
 ['头显先拍下眼前的画面，给换装提供这一刻的人物姿态。','把画面裁到需要的大小，校正上下方向。否则送去换装的画面可能是倒的。','你选了红色开衫。系统把服装图片和描述交给当前会话，无需重开镜子。','镜子收到新画面才会更新。人动了也会改变亮度，所以亮度改变不能证明换装成功。'],
 ['同一个人参与了两个项目。先用记录编号锁定本次活动，避免把另一场的人数写进来。','把活动、人数和来源分开存放。生成正文和配图时，都能取用同一个人数。','正文与图片都应该写 12 人。内部编号只供审核，不能出现在捐赠人收到的图片里。','下周回访还只是建议。审核人核实前，外发稿不能把它写成已经确定的承诺。'],
 ['原文限定“仅报名家庭可看回放”。先把这条限制提取出来，改写时保留。','同一场活动，微博用短帖，抖音用分镜。两者都要说明谁可以看回放。','英文稿如果自行加上“所有人可看”，就要标记这处未经原文支持的说法。','稿件通过初筛后仍留在本地。由审核人核对授权，再决定是否发布。'],
 ['两户人家分别填写物资情况。一户已经备齐，另一户仍有缺口。','把距离峰值的时间从 2 小时改成 1 小时，清单会从准备转为最后核对。','物资已齐的家庭会跳过对应补给项。另一户仍能在清单里看到它。','把筛选后的清单保存成离线卡片，断网时仍可回看各自的条目。'],
 ['先把 10:00 的副本和 11:00 的原件列在一起。此时没有任何文件被移动。','你选了较旧的副本。助手给出“项目 A / 合同 / 2026”，另一份留在原位。','你确认了文件，平台还没批准。此时等待，避免同一批文件重复申请。','即使返回成功，也要到目标目录逐份核实。找不到的那份标为待核验。']
 ],[
 ['A and B answer “Ship today?” independently so the first answer does not bias the rest.','After seeing A’s need for feedback, B suggests a ten-person pilot. The host can follow up with B.','Save the pilot proposal with its round so it can be replayed after a disconnect.','02 jumps to 04. Check for missing 03 even if the final event arrived.'],
 ['The headset captures the current pose for the outfit preview.','Crop and orient the frame so the outfit input is upright.','A red cardigan updates the current session with an image and prompt.','Only a returned frame updates the mirror. Motion also changes brightness, so brightness alone cannot prove a change.'],
 ['One person joined two projects. Match the record ID to avoid mixing attendance counts.','Store the event, count and source separately. Copy and images share one count.','Both outputs should say 12. Keep internal IDs off the donor image.','A suggested visit is not a promise. Review it before sending.'],
 ['The source limits replay to registered families. Keep that condition.','A short post and a video script both need the replay restriction.','Flag a translation that expands viewing to everyone.','A screened draft stays local until a reviewer decides to publish.'],
 ['One household has all supplies. Another reports a gap.','Move from two hours to one to switch from preparation to final checks.','Skip the supply item only for the household with no gap.','Save each filtered list on a card that opens offline.'],
 ['Group the 10:00 copy with the 11:00 original without moving either.','Choosing the older copy routes it to A / Contracts / 2026. The other stays.','User confirmation still needs platform approval. Wait without retrying.','Check each destination. If a file cannot be located, leave it unverified.']
 ])
 return code?details()[i][7][n]:paths[i][n]
}
function explainCut(button){
 const box=button.closest('.cut'),i=+box.closest('.story').dataset.project,d=button.dataset
 const note=box.querySelector('.cutNote'),more=note.querySelector('[data-deeper]')
 const n=Number(d.nodeJump??d.sourceJump??d.testJump)
 const message='testJump'in d?testResult(i,n):stepExample(i,n,'sourceJump'in d)
 note.querySelector('p').textContent=message
 more.hidden=false
 more.dataset.choice=n
 box.querySelectorAll('[data-node-jump],[data-source-jump],[data-test-jump]').forEach(b=>b.setAttribute('aria-pressed',b===button))
 if(i===0&&'testJump'in d){
  const gap=box.querySelector('[data-test-jump="1"]')
  gap.textContent=n===1?'×':'03'
  gap.setAttribute('aria-label',T('模拟丢失事件 03','Drop event 03'))
  box.querySelector('.cutInner>p').textContent=n===1?T('缺少 03，试着补齐。','Missing 03. Try restoring it.'):T('已补齐，可再点 03 模拟丢失。','Restored. Tap 03 to remove it again.')
 }
}
function delayPreview(input){
 const box=input.closest('.cut'),n=+input.value,total=n+80
 const note=box.querySelector('.cutNote'),more=note.querySelector('[data-deeper]')
 const [pick,mirror]=box.querySelectorAll('.lagSample b')
 clearTimeout(box.returnTimer)
 pick.dataset.tint=mirror.dataset.tint==='warm'?'cool':'warm'
 box.querySelector('output').value=n+' ms'
 more.dataset.choice=n
 const status=note.querySelector('p')
 status.textContent=T('换装指令已发出，镜中仍是上一件。','Request sent. The previous outfit is still visible.')
 box.returnTimer=setTimeout(()=>{
   mirror.dataset.tint=pick.dataset.tint
   status.textContent=T('发指令 80 ms，加上画面回传，镜中晚了 '+total+' ms 换色。','With an 80 ms signal, the mirror followed '+total+' ms later.')
 },total)
}
$('body').addEventListener('input',e=>{
 const input=e.target
 if(input.matches('.latency input'))delayPreview(input)
 if(input.matches('.mirror input')){
   input.parentElement.style.setProperty('--split',input.value+'%')
   const label=+input.value>60?T('绿色上衣','Green top'):+input.value<40?T('红色开衫','Red cardigan'):T('两种造型对比','Both outfits')
   input.closest('.cut').querySelector('.cutNote b').textContent=T('概念片 · ','Concept film · ')+label
   input.setAttribute('aria-valuetext',label)
 }
})
$('body').addEventListener('click',e=>{
 const b=e.target.closest('.peek')
 if(!b)return
 const on=b.getAttribute('aria-pressed')!=='true'
 b.setAttribute('aria-pressed',on)
 b.querySelector('small').textContent=(on?b.dataset.on:b.dataset.off)+' ↻'
 const note=b.closest('.cut').querySelector('.cutNote')
 const [title,body]=vignette(+b.closest('.story').dataset.project,on)
 note.querySelector('b').textContent=title
 note.querySelector('p').textContent=body
 const time=b.querySelector('.radar span')
 if(time)time.textContent=on?'1':'3'
})
function addCuts(story,i){
 const z=details()[i]
 const questions=T([
   '怎样让不同的意见都被听见？','两段镜头，两种造型。','哪些信息可以交给捐赠人？',
   '换个平台，怎样保留事实？','时间变了，清单也会变吗？','两份合同，哪份要归档？'
 ],[
   'How can every perspective be heard?','Two shots, two looks.','What can be shared with a donor?',
   'Can the format change without changing the facts?','Does timing change the list?','Which copy gets filed?'
 ])
 const source=z[6].map((name,k)=>{
   const sample=extracts[i][k],line=sample.lines.find((line,n)=>n+sample.a>=sample.lo&&line.trim())||sample.lines.find(line=>line.trim())||''
   return `<button type="button" data-source-jump="${k}" style="--n:${k}"><span><em>0${k+1}</em>${name}<b>＋</b></span><code>${safeCode(line.trim().slice(0,90))}</code></button>`
 }).join('')
 // Each row has its own composition. The chapter selector remains the index.
 const btn=(kind,n,html)=>`<button type="button" data-${kind}-jump="${n}" style="--n:${n}">${html}</button>`
 const node=n=>btn('node',n,z[4][n])
 const src=n=>btn('source',n,z[6][n])
 const test=(n,name)=>btn('test',n,name)
 const strip=(n)=>Array.from({length:n},(_,k)=>`<i style="--n:${k}"></i>`).join('')
 const scene=(name,html)=>[name,html]
 const scenes=[
 ()=>[
 scene('voices',`<div class="cutQuestion">${invitation(i)}<strong>${questions[i]}</strong></div>`),
 scene('dialogue',`<div>${node(0)}${node(1)}</div><span>↘　↙</span><div>${node(2)} → ${node(3)}</div>`),
 scene('terminal',`<div class="cutSources">${source}</div>`),
 scene('broken',`<strong>01　02　${test(1,'03')}　04　05</strong><p>${T('点掉 03，看看重放会怎样。','Remove 03 to test replay.')}</p>${test(2,T('补齐事件','Restore the event'))}`),
 scene('bars',`<div>${strip(9)}</div><strong>${z[9]}</strong>`)],
 ()=>[
 scene('compare',`${invitation(i)}<strong>${questions[i]}</strong>`),
 scene('film',`<div>${[0,1,2,3].map(node).join('')}</div>`),
 scene('shutter',`<div>${strip(12)}</div><aside>${[0,1,2].map(src).join('')}</aside>`),
 scene('latency',`<div class="lagSample"><b>${T('选中','Selected')}</b><i>→</i><b>${T('镜中','Mirror')}</b></div><label>${T('模拟回传','Simulated return')}　<output>260 ms</output><input aria-label="${T('模拟回传','Return delay')}" type="range" min="0" max="900" step="10" value="260"></label>`),
 scene('splitFilm',`<div>P1<small>${T('真机链路验证','Device pipeline verified')}</small></div><div>P2<small>${T('匹配策略实验中','Matching in progress')}</small></div>`)],
 ()=>[
 scene('privacy',`<strong>${questions[i]}</strong>${invitation(i)}`),
 scene('audit',`<div>${z[4].map((x,k)=>btn('node',k,'✓　'+x)).join('')}</div>`),
 scene('redact',`<strong>${T('哪些字段要留下？','Which fields stay?')}</strong><div>${src(0)}${src(1)}${src(2)}</div>`),
 scene('mismatch',`<span>${T('正文','Text')}　12</span>≠${test(1,T('配图　21','Image　21'))}<p>${T('点出有误的配图，或','Tap the incorrect image or ')}${test(2,T('检查项目编号','check project IDs'))}</p>`),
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
   stages[k].insertAdjacentHTML('afterend',`<div class="cut ${name} interval${k}"><div class="cutInner">${art}${cutNote(i,k)}</div></div>`)
   if(i===1&&k===3){const more=stages[k].nextElementSibling.querySelector("[data-deeper]");more.hidden=false;more.dataset.choice=260}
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
 if(button.matches('[data-node-jump],[data-source-jump],[data-test-jump]'))return explainCut(button)
 if(!('deeper'in data))return
 const step=+data.deeper,n=+data.choice
 if(step===2)flow(i,n)
 if(step===3)viewCode(i,n)
 if(step===4){
   const slider=story.querySelector('.experiment input')
   if(slider)slider.value=n
   calculate(i,n)
 }
 jump(i,step)
 const target=story.querySelectorAll(':scope > .stage')[step]
 target.tabIndex=-1;target.focus({preventScroll:true})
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

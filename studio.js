function artwork(i){
 const folder=i===5
 return `<div class="art newArt" aria-hidden="true">${folder?`<div class="folio"><span></span><span></span><span></span><div>✓</div></div>`:`<div class="weather"><div class="orbit"></div><div class="paper"><small>09 / 09</small><b>${T('我的清单','My list')}</b><i></i><i></i><i></i></div></div>`}</div>`
}
function preview(i){
 if(i===5)return `<div class="visual ugreen sortDemo">${artwork(i)}<div class="filing">
 <small>${T('模拟收件箱 · 只读','Sample inbox · Read only')}</small>
 <strong>${T('文件名含糊，怎么归档？','Where does this file belong?')}</strong>
 <div class="timeStops">${T(['有项目名','缺项目名'],['Project known','No project']).map((x,n)=>`<button data-sort="${n}" aria-pressed="${!n}">${x}</button>`).join('')}</div>
 <div class="fileRoute" aria-live="polite">${routeCard(0)}</div></div></div>`
 return `<div class="visual typhoon trying">${artwork(i)}<div class="weatherIntro">
 <small>${T('台风时间轴 · 模拟情景','Storm timeline · Illustration')}</small>
 <strong>${T('离线卡，何时存、何时用？','When do you save or open the card?')}</strong>
 <div id="clockPreview">
 <label for="hoursPreview">${T('距峰值','Time to peak')}<output for="hoursPreview"></output></label>
 <input id="hoursPreview" type="range" min="0" max="3" step="0.5" value="3">
 <div class="timeStops">${phaseNames().map((name,n)=>`<button type="button" data-hours="${[0,1,3][n]}">${name}</button>`).join('')}</div>
 <div class="introTask" aria-live="polite"></div>
 </div></div></div>`
}
function routeCard(n){
 const file=T('新建文档最终版2.docx','New document final 2.docx')
 const source=T(['项目 B · 软件维护服务合同 · 2026','软件维护服务合同 · 2026'],['Project B · Service contract · 2026','Service contract · 2026'])[n]
 const path=T(['项目 B / 合同 / 2026','待补项目'],['B / Contracts / 2026','Project needed'])[n]
 const reason=T(['正文给出了项目、类型和年份。生成归档建议，文件仍在收件箱。','缺少项目归属，无法确定目录。先请用户补全，避免归错项目。'],['Three fields give a suggested path. The file stays in the inbox.','A project is missing. Ask the owner before suggesting a folder.'])[n]
 return `<b>${file}</b><span>${T('正文','Text')} · ${source}</span><em>↳ ${path}</em><p>${reason}</p>`
}
function phaseIndex(n){return n<=0?0:n<2?1:2}
function phaseNames(){return T(['进行中','临近','准备'],['During','Near','Prepare'])}
// Half-hour examples illustrate the three actual rule bands.
function scenario(n){
 return T([
 ['打开离线卡','峰值已到，切换到已保存的记录。断网时仍能查看。'],
 ['查看未确认项','只剩半小时，把仍未联系上的成员排在最前。'],
 ['核对联络记录','距峰值 1 小时，把离线卡里的名单与联络记录对照。'],
 ['试着离线打开','已不足 2 小时，清单从创建卡片切换到检查能否使用。'],
 ['保存离线卡','正好 2 小时仍在准备阶段。把刚才的清单留在本机。'],
 ['标出物资缺口','已有的物资从待办里移除，卡片只保留未完成项。'],
 ['建立家庭清单','向左滑，模拟时间推进。先把住户和房间信息写进卡片。']
 ],[
 ['Open the saved card','At peak, the saved record is available offline.'],
 ['Check open items','With half an hour left, show unconfirmed contacts first.'],
 ['Compare contacts','Compare the list on the card with the contact log.'],
 ['Test offline access','Under two hours, switch from creating to checking the card.'],
 ['Save the card','Two hours still counts as preparation. Save the list locally.'],
 ['Mark missing items','Remove items already in stock from the list.'],
 ['Create a list','Slide left to advance time. Begin with the household and room.']
 ])[Math.round(2*n)]
}
function drawPreview(input){
 const box=input.closest('.visual'),n=Number(input.value),phase=phaseNames()[phaseIndex(n)]
 box.querySelector('output').textContent=n+' h · '+phase
 box.querySelectorAll('[data-hours]').forEach(b=>b.setAttribute('aria-pressed',phaseIndex(+b.dataset.hours)===phaseIndex(n)))
 const [title,reason]=scenario(n)
 box.querySelector('.introTask').innerHTML=`<b>${title}</b><p>${reason}</p>`
 box.style.setProperty('--hours',n)
 box.querySelector('.paper small').textContent=n+' h'
 box.querySelector('.paper b').textContent=phase
 input.setAttribute('aria-valuetext',n+' h · '+phase)
}
$('body').addEventListener('click',e=>{
 const b=e.target.closest('[data-hours],[data-sort]')
 if(!b)return
 const box=b.closest('.visual')
 if(b.hasAttribute('data-sort')){
  box.querySelectorAll('[data-sort]').forEach(el=>el.setAttribute('aria-pressed',el===b))
  box.querySelector('.fileRoute').innerHTML=routeCard(+b.dataset.sort)
  return
 }
 const input=box.querySelector('input')
 input.value=b.dataset.hours
 drawPreview(input)
})
$('body').addEventListener('input',e=>{if(e.target.id==='hoursPreview')drawPreview(e.target)})
const detailCache={}
const details=()=>detailCache[lang]??=[
 [
 T('中断之后，先检查历史。','Check history after a disconnect.'),
 T('写入恢复了，会议就完整了吗？','Is a successful write enough?'),
 T('模拟一次数据库故障。','Simulate a storage failure.'),
 T('自用分支 · 事件恢复与总结','Local branch · Recovery and summaries'),
 T(['独立首轮','交叉讨论','事件存储','恢复检验'],['First pass','Discussion','Storage','Recovery']),
 T(['每个模型只收到同一个问题，保留独立判断。','发言进入共享上下文。主持人可以指定一个模型继续追问。','通过 SSE 传递增量事件，把快照、轮次和费用写进 SQLite。','重放事件，核对缺号与最终位置。健康状态写入成功后，再通知界面。'],['Each model starts with only the question.','Turns become shared context. The host may target one participant.','SSE delivers changes. SQLite stores snapshots, turns and cost.','Replay events and compare sequence numbers. Commit the health state before notifying clients.']),
 T(['查找缺口','提交恢复','复用总结'],['Find gaps','Commit health','Reuse summary']),
 T(['用序号集合找出漏写事件，再检查重放结果是否追上当前会议。','只有健康状态写回成功，才能结束降级。第二次写入失败时，内存也退回降级。','检查会议结算状态。若上次已经生成总结，直接返回原结果，避免再次计费。'],['Look for missing sequence numbers and compare the replay position to the meeting.','If the health write fails, roll memory back to the degraded state.','Check settlement first. Return an existing summary before spending more budget.']),
 '53 / 53',T('9 份本地历史回归报告 · v1.1.1','Across nine archived v1.1.1 test reports')],
 [
 T('从相机到头显，一帧的旅程。','Follow a frame to the headset.'),
 T('发出换装请求，画面何时变化？','When does the outfit change?'),
 T('换件上衣，镜子跟得上吗？','Can the mirror keep up?'),
 T('关联工程 Xmax · 团队 C# 节选，未核对比赛现场构建版本','Related Xmax C# project · Event build not verified'),
 T(['镜面采集','像素处理','更新服装','画面回传'],['Capture','Pixels','Outfit','Return']),
 T(['在编辑器使用网络摄像头，在 Quest 3 上改用透视相机。','按目标尺寸居中裁切、处理行序，再带上微秒时间戳推送 RGBA 帧。','从服装目录取提示词和图片地址，在现有会话中更新第三方 Xmax 生成条件。','通过 RTC 接收视频。Unity 展示返图，诊断模块对亮度网格采样。动作也会改变亮度，画面变化只是一条线索。'],['Use a webcam in the editor and a passthrough camera on Quest 3.','Crop to the center, orient the rows and timestamp the RGBA frame.','Pass the catalog prompt and image URL to the existing third-party Xmax session.','Unity displays RTC video. Sampling brightness helps diagnose changes, but movement can also trigger a difference.']),
 T(['裁切与翻转','推送视频帧','切换上装'],['Crop and flip','Send frame','Change outfit']),
 T(['尺寸相同直接复制。发生裁切时复用缓冲区，靠行偏移处理上下翻转。','把画面、宽高和采集时刻一起推到视频流里。物理镜面校正由开关控制。','记录切换前的画面特征，再异步更新生成条件。调用结束时，下一帧仍可能是旧衣服。'],['Copy directly at equal size. Reuse the buffer and change row offsets for flips.','Send pixels, dimensions and capture time together. Mirror correction is optional.','Keep a visual signature before changing the generation context. The next frame may still show the old outfit.']),
 'Quest 3',T('P1 真机链路验证 · P2 匹配策略仍在实验','P1 on device · P2 matching remains experimental')],
 [
 T('一条反馈，分两条路径。','Two paths for one report.'),
 T('图片上的一句话也要对得上。','Even the image copy must match.'),
 T('试着改动一处事实。','Change a single detail.'),
 T('V3.2 迭代 · 独立 Python 校验器','V3.2 iteration · Standalone Python validator'),
 T(['关联记录','结构输出','分区校验','人工审核'],['Match','Structure','Validate','Review']),
 T(['V3.4.1 规范用记录 ID 同时限定关系人和项目，防止同一人多个项目混在一起。','V3.2 实测出现漏写字段。后续方案改为一次返回结构化结果，避免再让模型解析一遍。','分别处理对外文案、渲染分节和仅供内部核查的来源。','缺失信息留待核实。审核通过后才可对外发送。新规范仍需在实际部署中复测。'],['The V3.4.1 spec binds both contact and project IDs to avoid mixing records.','V3.2 missed fields. The revised specification requests a single structured response.','Separate public copy, rendering sections and internal source notes.','Keep uncertainty visible until review. Deployment of the revised specification still needs verification.']),
 T(['逐字比对','暂停渲染','隐私范围'],['Compare','Pause','Privacy']),
 T(['分节键不能重复。图片正文与外发文案逐字比对，避免排版时改变事实。','进入暂停状态后，渲染开关必须关闭，分节清空，内部记录必须说明原因。','先枚举会被外部看到的字段，再逐项检查。保护范围包括图片替代文本。'],['Reject duplicate sections and differences between public and image copy.','A pause requires empty image sections and an internal reason.','Enumerate externally visible fields, including image alt text, for checking.']),
 'G55',T('WowLand 最佳方案奖 · 团队','WowLand Best Solution · Team')],
 [
 T('同一个事实，七种表达。','One source, seven formats.'),
 T('生成完成，能发了吗？','Ready to read or ready to post?'),
 T('让一份草稿走过审核。','Check a draft before release.'),
 T('任务 2 · 团队成员编写的 Python 管线','Task 2 · Pipeline written by a teammate'),
 T(['官网原稿','平台适配','风险标记','人工决定'],['Source','Adapt','Check','Review']),
 T(['官网原稿是事实依据，改写时保留原文的授权范围。','公众号、微博、小红书、抖音、X、TikTok 和 Instagram 分别生成长文、短帖或分镜等草稿。','合并嵌套字段后检查疗效表述、免责声明、隐私和新增主张。规则只能筛出部分风险。','脚本写入本地草稿。人工核对事实与授权后决定是否发送，未将七个平台描述为自动接入。'],['Preserve facts and permissions from the web article.','Draft for WeChat, Weibo, Xiaohongshu, Douyin, X, TikTok and Instagram.','Flatten fields and flag claims, missing disclaimers and privacy risks. Rules have limited coverage.','The script writes drafts locally. A human checks facts and permissions before publishing.']),
 T(['合并字段','检查四项','规则回退'],['Flatten','Four checks','Fallback']),
 T(['把文本、列表和字典转为一份待检查的内容，包含正文以外的字段。','四项检查共同决定通过标识。英文新主张的关键词检查仍有遗漏风险。','可选模型未返回内容时改用模板。draft_ready 仅表示草稿已生成，审核要另读 compliance。'],['Collect strings, lists and dictionaries, including fields beyond the body.','Four checks set the pass flag. English keyword tests can miss new claims.','Fall back to templates when the model returns no draft. Check compliance separately from draft_ready.']),
 '055',T('最佳落地奖 · 客户采纳提案','Best Implementation · Client Adoption')],
 [
 T('一张清单，如何因人而变？','How a checklist adapts.'),
 T('哪些条目应该消失？','Which items should disappear?'),
 T('台风临近，清单怎么变？','How does the checklist change?'),
 T('个人项目 · rules.js','Solo project · rules.js'),
 T(['问卷','时间分段','规则匹配','离线卡片'],['Questions','Timing','Match','Card']),
 T(['九道题记录居住条件。遇到冲突的多选答案，先保留排他项。','有精确提前量时用数值判断。缺少数值时依次查问卷和预警等级。','先过滤预警等级，再处理必要条件和排除条件。缺口为零时跳过补给条目。','生成可打印的个性化卡片。离线版本也能打开，规则与数据单独维护。'],['Nine questions capture the room. Exclusive options take precedence.','Prefer a numeric lead time, then questionnaire answers, then the warning level.','Filter by warning level, inclusion, exclusion and supply gaps.','Print a personal card or open the offline version. Data and logic are separate.']),
 T(['时间边界','多条件匹配','保留排除原因'],['Boundaries','Conditions','Exclusions']),
 T(['提前量精确到 2 小时时仍在准备阶段，小于 2 小时才切换。这里展示的是原型逻辑。','不同题目同时满足，同一道题命中任意选项即可。只要命中排除项，就会返回 false。','记录每一条被排除的理由，让开发者能够检查为什么一条建议没有出现。'],['Exactly two hours stays in the earlier phase. This is prototype logic.','Match all required keys. Any excluded overlap rejects the item.','Keep a reason for every dropped item so omissions can be traced.']),
 '7 / 7',T('时间边界 4 项 · 条件筛选 3 项','Four timing checks · Three matching checks')],
 [
 T('从文件清单，到逐份回执。','From file list to receipt.'),
 T('同意方案后，文件移动了吗？','Did approval move the files?'),
 T('收到成功回执，真的归档了吗？','Is a success receipt enough?'),
 T('V1.1.2 · 团队 Skill 原文，属于指令规范','V1.1.2 · Team Skill instructions'),
 T(['只读查重','确认方案','平台审批','逐份核验'],['Inspect','Plan','Approval','Verify']),
 T(['只读取清单与重复组。保留哪一份由用户决定。','按项目、类型和年份整理建议，缺失项目的文件单独列出。','建目录、标签和批量移动分别遵循平台的审批条件。等待时不能重复委托。','回执不全时检查真实目标路径。无法核实的条目保持待核验。'],['Read duplicate groups and leave the final choice to the user.','Suggest project, type and year. Separate unknown projects.','Directory, tag and move steps have distinct permissions. Never duplicate a pending request.','Verify actual destinations when receipts are incomplete. Flag unresolved files.']),
 T(['只读规则','审批状态','移动回执'],['Duplicates','Approval','Receipts']),
 T(['默认保留最近修改的一份只是一条建议，查重不删除文件。','用户确认与平台批准属于两个事件。拒绝时需保留前序已完成事项。','不覆盖同名文件。核实每份文件的去向，无法验证时报告缺口。'],['Suggest the newest copy. Duplicate checking never deletes files.','Plan confirmation and platform approval are distinct. Keep earlier results on rejection.','Never overwrite. Verify destinations individually and report missing evidence.']),
 'V1.1.2',T('绿联黑客松 · Skill 安装包','UGREEN hackathon · Skill package')]
]

function chapter(p,i){
 const d=p[lang],z=details()[i],idea=insights()[i]||[
 i===4?T('从住户的答案出发。','Start with the resident.'):T('先给选择权，再执行。','Give people a choice.'),
 i===4?T('把条目写成可以检查的规则。问卷答案变化时，能解释每一条为什么保留，也能追踪哪些条件让它消失。','Keep each rule traceable so a resident can see why an answer changes the list.'):T('把查重、建议、用户确认与平台审批拆开。即使流程在中间停止，报告也要说明已经完成的操作。','Separate inspection, confirmation and approval. Even an interrupted workflow needs an accurate receipt.')]
 const proof=i===0?ext(gh,T('访问开源仓库','GitHub')):i===1?`<button class="link" data-replay>${T('实机演示','Device video')} ↑</button>`:i===4?ext('https://tianchi.aliyun.com/forum/post/1097244',T('天池作品页','Tianchi entry')):i===5?'':(i===2?[0,3]:[1,2]).map(k=>`<button class="link" data-doc="${k}">${nameOf(k)} ${arrow}</button>`).join('')
 const kicker=j=>`<span class="micro">0${j+1}　/　${labels()[j]}</span>`
 return `<article class="story" data-project="${i}" ${tone(i)}>
 <section class="stage opening"><div class="storyLead"><span>${p.num} / 06　 ·　${d.subtitle}</span><h2>${productName(i)}</h2><p>${d.desc}</p>
 <div class="skiprow">${[1,3,5].map(j=>`<a href="#project-${p.id}/${routes[j]}">${labels()[j]} ↓</a>`).join('')}</div></div>${exhibit(i)}</section>
 <section class="stage reasoning"><div class="storyText"><div class="stickyCopy">${kicker(1)}<h3>${idea[0]}</h3></div><div><p>${d.problem}</p><p>${idea[1]}</p></div></div></section>
 <section class="stage flow"><div class="storyWidth">${kicker(2)}<h3>${z[0]}</h3><div class="flowframe"><div class="flowpick">${z[4].map((v,n)=>`<button data-flow="${n}" aria-pressed="${!n}"><span>0${n+1}</span>${v}</button>`).join('')}</div>
 <div class="flowdesc"><div class="signal">${flowArt(i)}</div><div id="path${i}" aria-live="polite"></div><button class="stepForward" aria-label="${T('下一步','Next step')}" data-forward>→</button></div></div></div></section>
 <section class="stage implementation"><div class="storyWidth">${kicker(3)}<h3>${z[1]}</h3><div class="editor"><div class="tabs">${switches(z[6],'snippet')}</div><div class="explain" id="info${i}" aria-live="polite"></div><div id="code${i}" class="codepane"></div><p class="credit">${z[3]} · ${T('高亮行对应上方讲解','Highlighted lines match the note above')}</p></div>
 ${i===0||i===2?`<details class="archive"><summary>${i===0?T('继续阅读开源实现，试运行讨论策略','Explore the public code and try the routing function'):T('查看输出结构与内部复核字段','Explore the schema and review fields')}</summary>${engineering(i)}</details>`:''}</div></section>
 <section class="stage lab"><div class="storyWidth">${kicker(4)}<h3>${z[2]}</h3>${lab(i)}</div></section>
 <section class="stage results">${i===5?archiveReport():''}<div class="storyText"><div>${kicker(5)}<h3 class="figure">${z[8]}</h3><p>${z[9]}</p><div class="proofrow">${proof}</div></div><div><h4>${i===5?T('团队分工','Team roles'):T('我的工作','My role')}</h4><ul>${d.role.map(r=>`<li>${r}</li>`).join('')}</ul><h4>${T('实际成果','Outcome')}</h4><p>${d.result}</p><p class="toolsUsed">${p.tags.join(' · ')}</p></div></div>
 <div class="nextLine">${i===5?`<button data-all>${T('返回作品总览','Project overview')} ↑</button><a href="mailto:xwron@outlook.com">xwron@outlook.com</a>`:`<span>${T('下一个项目','Up next')}</span><a href="#project-${projects[i+1].id}">${productName(i+1)} ↓</a>`}</div></section></article>`
}
function focusLine(el){
 const pre=el.querySelector('pre'),line=el.querySelector('.targetline')
 if(!pre||!line)return
 const offset=line.getBoundingClientRect().top-pre.getBoundingClientRect().top
 pre.scrollTop+=offset-pre.clientHeight*.24
}
function chooseOption(i,key,n){
 const scope=$('body').querySelector('.story[data-project="'+i+'"]')
 if(!scope)return
 scope.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset[key])===n))
}
function flow(i,n){
 chooseOption(i,'flow',n)
 const z=details()[i],el=$('path'+i)
 el.innerHTML=`<b>${z[4][n]}</b><p>${z[5][n]}</p>`
 el.parentElement.querySelectorAll('.flowNode').forEach((node,k)=>node.classList.toggle('lit',k===n))
 if(caseBox.open&&!reduce.matches)el.parentElement.querySelector('.signal').animate([{opacity:.76},{opacity:1}],{duration:280})
 el.dataset.n=n
}
function tourSuffix(i,j){
 if(!j)return ''
 const tab=j===3?Number($('code'+i)?.dataset.tab):0
 return '/'+routes[j]+(tab?'/'+(tab+1):'')
}
function viewCode(i,n){
 $('code'+i).dataset.tab=n
 $('code'+i).classList.remove('expanded')
 chooseOption(i,'snippet',n)
 const x=extracts[i][n]
 $('info'+i).textContent=details()[i][7][n]
 const off=Math.min(...x.lines.filter(l=>l.trim()).map(l=>l.search(/\S/)))
 $('code'+i).innerHTML=`<div class="filename"><b>${safeCode(x.file)}</b><span>L${x.a}–${x.a+x.lines.length-1}</span><button type="button" class="expandCode" aria-expanded="false">${T('展开片段','Expand')}</button></div><pre tabindex="0" aria-label="${safeCode(x.fn.replace(/^步骤 /,T('步骤 ','Steps ')))}"><code>${x.lines.map((s,k)=>`<span class="line ${k+x.a>=x.lo&&k+x.a<=x.hi?'targetline':''}"><i>${x.a+k}</i><span>${safeCode(s.slice(off)).replace(/("[^"]*"|'[^']*')/g,'<b>$1</b>')}</span></span>`).join('')}</code></pre>`
 if(caseBox.open)focusLine($('code'+i))
}
const choices=()=>[
 T(['正常写入','丢失事件','补写并校验'],['Healthy','Lose an event','Repair and verify']),[],
 T(['文案一致','人数改动','项目冲突'],['Same copy','Changed count','Wrong project']),
 T(['完整草稿','漏免责声明','无来源主张'],['Complete','No disclaimer','Unsourced claim']),[],
 T(['只看回执','找到文件','查无文件'],['Receipt','Found','Missing'])]
function lab(i){
 if(i===1||i===4)return liveExperiment(i)
 return `<div class="experiment"><div class="playhead"><small>${T('交互模拟 · 虚构数据','Simulation · Fictional data')}</small><button data-reset>${T('重置','Reset')} ↺</button></div>
 <p class="trialGuide">${T(['模拟断线后重放会议。试试丢掉 03，再补写一次。','','改动配图人数或关联项目，看看哪些反馈会被拦下。','给同一篇草稿制造不同问题，看看审核为什么退回。','','独立模拟 · 批准后平台返回成功。切换目标目录的查询结果，判断能否标记为已归档。'],['Drop 03 and restore it to test meeting replay.','','Change a count or project and see what blocks a donor update.','Try different drafting mistakes and inspect the review outcome.','','Separate case · The move reports success. Check the destination before trusting the receipt.'])[i]}</p>${switches(choices()[i],'trial')}
 <div id="result${i}" aria-live="polite" class="labresult"></div></div>`
}
function calculate(i,n,play=true){
 if(i===1||i===4){
   const box=$('result'+i)?.closest('.experiment')
   if(box)i===1?showDelay(box,n,play):showChecklist(box,n)
   return
 }
 chooseOption(i,'trial',n)
 let metric,text,cells,bad=false
 if(i===0){
  let seq=n===1?[1,2,4,5]:[1,2,3,4,5]
  let gaps=[1,2,3,4,5].filter(k=>!seq.includes(k))
  bad=!!gaps.length
  cells=[1,2,3,4,5].map(k=>seq.includes(k)?'0'+k:'×')
  metric=bad?T('缺少事件 03','Event 03 missing'):T('5 个事件完整','5 events present')
  text=[T('从 01 到 05 都有记录，重放位置与内存一致。','All five events reach the in-memory position.'),T('虽然 05 已经写入，03 仍然缺失。重放会漏掉一次发言，先补齐再恢复。','Event 05 was written, but 03 is missing. Stay in degraded mode.'),T('补齐 03，重放至 05，健康状态也已保存。此时才发出恢复通知。','Restore 03, replay to 05 and save health before announcing recovery.')][n]
 }else if(i===2){
  bad=n!==0;metric=[T('待人工审核','Review pending'),T('文案不一致','Copy mismatch'),T('暂停生成','Generation paused')][n]
  cells=n===2?['ID · A','≠','ID · B']:[T('正文 12 人','Copy 12'),n?'≠':'=',T('配图 ','Image ')+(n?21:12)+T(' 人','')]
  text=[T('正文与图片一致，仍需审核人检查来源。','Matching copy still requires source review.'),T('渲染稿把 12 改成了 21。退回配图，不让排版改变事实。','The image changed 12 to 21. Return the image for correction.'),T('关联记录属于不同项目。清空渲染分节，在内部写下原因。','Project IDs disagree. Clear image sections and keep the reason internal.')][n]
 }else if(i===3){
  bad=n!==0;cells=[T('已生成','Draft'),bad?'×':'✓',bad?T('未通过','Flagged'):T('通过','Passed')]
  metric=bad?T('退回核对','Check again'):T('进入人工复核','Ready for review')
  text=[T('四项示例检查均通过，发送权依然留给审核人。','All four checks pass. The reviewer still owns the send action.'),T('草稿已经生成，但漏了免责声明。补回声明后才能重新送审。','A draft exists, but the disclaimer is missing. Check both status fields.'),T('原文说回放仅限报名家庭，英文稿却写成所有人可看。退回修改，保留原来的授权范围。','The translation adds a claim with unclear provenance. Check the source before publishing.')][n]
 }else{
  bad=n===2
  cells=T(['回执成功','→',['待查路径','地址匹配','未找到'][n]],['Success','→',['Unchecked','Matched','Missing'][n]])
  metric=T(['还不能确认','已核验 1 份','待核验 1 份'],['Unverified','1 verified','1 unresolved'])[n]
  text=T(['回执只说明平台报告成功。还要去「项目 A / 合同 / 2026」查找采购合同.docx。','目标目录里找到了对应合同。现在才能把它计入已归档，副本仍在收件箱。','回执显示成功，目标目录却没有合同。先保留异常记录，避免再搬一次。'],['The platform reports success. Check A / Contracts / 2026 for the contract.','The contract matches the destination. Count it as archived. The duplicate stays.','Success was reported but the contract is missing. Flag it instead of retrying.'])[n]
 }
 const el=$('result'+i)
 el.classList.toggle('bad',bad)
 el.innerHTML=`<div class="labgraphic"><div class="cellrow">${cells.map(c=>`<span>${c}</span>`).join('')}</div></div><div><strong>${metric}</strong><p>${text}</p></div>`
}
function resetLab(i){
 if(i===4&&$('hoursPreview')&&!$('clockPreview').querySelector('output').value)drawPreview($('hoursPreview'))
 const slider=$('body').querySelector('.story[data-project="'+i+'"] .experiment input[type=range]')
 if(slider)slider.value=slider.defaultValue
 calculate(i,slider?Number(slider.value):0,false)
}
function setupStudio(){

 projects.forEach((p,i)=>{flow(i,0);viewCode(i,0);resetLab(i)})
}
$('body').addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 let i=Number(b.closest('.story').dataset.project),d=b.dataset
 if(b.classList.contains('expandCode')){
 const on=b.closest('.codepane').classList.toggle('expanded')
 b.setAttribute('aria-expanded',on);b.textContent=on?T('收起片段','Collapse'):T('展开片段','Expand')
 if(!on)focusLine(b.closest('.codepane'));syncTour()
 }
 if('flow'in d)flow(i,Number(d.flow))
 if('forward'in d)flow(i,(Number($('path'+i).dataset.n)+1)%4)
 if('snippet'in d){viewCode(i,Number(d.snippet));syncTour()}
 if('flow'in d||'forward'in d)softReveal($('path'+i))
 if('snippet'in d)softReveal($('code'+i))
 if('trial'in d)calculate(i,Number(d.trial))
 if('reset'in d)resetLab(i)
})
$('body').addEventListener('input',e=>{
 if(e.target.matches('.experiment input[type=range]'))calculate(Number(e.target.closest('.story').dataset.project),Number(e.target.value))
})
// Native scroll snapping keeps touch and trackpad movement under the visitor's control.
let pendingSlide=null,slide=0,autoTimer=0,reelFrame=0,proofIndex=0,screenMode=false
const playIcon=()=>svg('M7 4L20 12L7 20Z')
const pauseIcon=()=>svg('M8 5V19M16 5V19')
function autoLabel(){
 const b=$('autoSlide')
 b.ariaLabel=autoTimer?T('暂停作品动画','Pause showcase reel'):T('播放作品动画','Play showcase reel')
 b.title=autoTimer?T('暂停作品动画','Pause showcase reel'):T('播放作品动画','Play showcase reel')
 b.innerHTML=autoTimer?pauseIcon():playIcon()
}
function playScene(){
 const card=$('grid').children[slide]
 if(!card||reduce.matches)return
 const screen=card.querySelector('.screen')
 const frames=screen?['manual-web.png','summary.png']:card.classList.contains('xr')?['sido21.webp?v=uhd','sido27.webp?v=uhd']:[]
 if(card.querySelector('.sceneFrame'))return
 for(const src of frames){
  const img=new Image()
  img.alt='';img.decoding='async';img.className='sceneFrame';img.src=src
  ;(screen||card).append(img)
 }
}
// The clock runs only while the showcase is in view. A deliberate pause survives re-entry.
const reelState={visible:false,paused:false,remaining:5500,deadline:0}
function stopReel(hold=false){
 if(autoTimer)reelState.remaining=Math.max(60,reelState.deadline-performance.now())
 clearTimeout(autoTimer);autoTimer=0
 const reel=$('reel')
 if(!hold){reel.classList.remove('playing');reelState.remaining=5500}
 reel.classList.toggle('held',hold&&reel.classList.contains('playing'))
 $('announcer').setAttribute('aria-live','polite')
 autoLabel()
}
function reelTick(){
 autoTimer=0
 const count=$('grid').children.length
 if(!count||document.hidden||caseBox.open||viewer.open||!reelState.visible){stopReel();return}
 reelState.remaining=5500
 const next=(slide+1)%count
 if(count===1){
   const card=$('grid').firstElementChild
   for(const a of card.getAnimations({subtree:true}))if(a instanceof CSSAnimation)a.currentTime=0
 }else{
   goToSlide(next,next!==0)
   if(!next)softReveal($('grid'))
 }
 startReel()
}
function startReel(){
 if(autoTimer||!$('grid').children.length||document.hidden||caseBox.open||viewer.open)return
 const reel=$('reel')
 reelState.deadline=performance.now()+reelState.remaining
 autoTimer=setTimeout(reelTick,reelState.remaining)
 $('announcer').setAttribute('aria-live','off')
 reel.classList.remove('held')
 reel.classList.add('playing')
 playScene();autoLabel()
}
function syncReel(){
 const grid=$('grid')
 if(!grid.children.length)return
 const r=grid.getBoundingClientRect(),top=$('head').offsetHeight
 const visible=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(top,r.top))
 const ratio=visible/Math.max(1,Math.min(r.height,innerHeight-top))
 if(ratio<.16){
   if(reelState.visible||autoTimer)stopReel()
   reelState.visible=false
   return
 }
 if(ratio>=.57)reelState.visible=true
 if(document.hidden||caseBox.open||viewer.open){if(autoTimer)stopReel();return}
 if(!settleTimer&&reelState.visible&&!reelState.paused&&!reduce.matches)startReel()
}
// A navigation gesture starts a new slide clock. Only the pause button changes intent.
function chooseSlide(n){
 const cards=$('grid').children
 if(!cards[n])return
 clearTimeout(settleTimer);settleTimer=0
 pendingSlide=null
 stopReel()
 goToSlide(n)
 reelState.visible=true
 syncReel()
}
let settleTimer=0
function dragReel(){
 pendingSlide=null
 if(autoTimer)stopReel()
 clearTimeout(settleTimer)
 settleTimer=setTimeout(finishDrag,180)
}
function finishDrag(){
 clearTimeout(settleTimer);settleTimer=0
 const cards=deck.children
 if(cards.length>1){
   const n=Math.round(deck.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft))
   if(cards[n]&&slide!==n)markSlide(n)
 }
 pendingSlide=null
 syncReel()
}

function markSlide(n){
 slide=n
 const cards=[...$('grid').children]
 cards.forEach((card,k)=>{
  card.classList.toggle('current',n===k)
  card.querySelectorAll('button,a').forEach(link=>link.tabIndex=n===k?0:-1)
  $('pages').children[k]?.setAttribute('aria-pressed',n===k)
 })
 if(autoTimer)playScene()
 $('prevSlide').disabled=n===0
 $('nextSlide').disabled=n===cards.length-1
 $('announcer').textContent=(n+1)+' / '+cards.length+' · '+cards[n].querySelector('h3').textContent
}
function goToSlide(n,smooth=true){
 const rail=$('grid'),card=rail.children[n]
 if(!card)return
 const left=card.offsetLeft-rail.children[0].offsetLeft
 pendingSlide=smooth&&!reduce.matches?n:null
 rail.scrollTo({left,behavior:smooth&&!reduce.matches?'smooth':'instant'})
 markSlide(n)
}
function initReel(){
 clearTimeout(settleTimer);settleTimer=0
 stopReel();queueReelCheck()
 const cards=[...$('grid').children]
 $('reel').ariaLabel=T('精选展示','Highlights')
 $('grid').ariaLabel=T('用左右方向键切换作品','Switch projects with the left and right arrows')
 $('prevSlide').ariaLabel=T('上一个作品','Previous work')
 $('nextSlide').ariaLabel=T('下一个作品','Next work')
 $('prevProof').ariaLabel=T('上一张','Previous image')
 $('nextProof').ariaLabel=T('下一张','Next image')
 $('pages').innerHTML=cards.map((c,n)=>`<button aria-label="${n+1} · ${c.querySelector('h3').textContent}"><i></i></button>`).join('')
 $('reel').classList.toggle('solo',cards.length===1)
 goToSlide(Math.min(slide,cards.length-1),false)
}
$('grid').addEventListener('scroll',()=>{
 if(reelFrame)return
 reelFrame=requestAnimationFrame(()=>{
  reelFrame=0
  const rail=$('grid'),cards=rail.children
  if(cards.length<2)return
  let n=Math.round(rail.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft))
  n=Math.max(0,Math.min(n,cards.length-1))
  if(pendingSlide===null&&n!==slide)markSlide(n)
 })
},{passive:true})
$('grid').addEventListener('scrollend',()=>{
 if(settleTimer)finishDrag()
 else if(pendingSlide!==null){
   const card=deck.children[pendingSlide]
   if(card&&Math.abs(deck.scrollLeft-(card.offsetLeft-deck.firstElementChild.offsetLeft))<3)pendingSlide=null
 }
})
$('reel').addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 e.preventDefault()
 if(e.target.closest('.card'))$('grid').focus({preventScroll:true})
 chooseSlide(({Home:0,End:$('grid').children.length-1,ArrowLeft:slide-1,ArrowRight:slide+1})[e.key])
})
$('prevSlide').onclick=()=>chooseSlide(slide-1)
$('nextSlide').onclick=()=>chooseSlide(slide+1)
$('pages').onclick=e=>{
 let n=[...$('pages').children].indexOf(e.target.closest('button'))
 if(n>=0)chooseSlide(n)
}
$('autoSlide').onclick=()=>{
 if(autoTimer){reelState.paused=true;stopReel(true);return}
 reelState.visible=true;reelState.paused=false;startReel()
}
// Vertical scrolling through a slide must not count as scrubbing through slides.
const deck=$('grid')
let dragOrigin=null
deck.addEventListener('pointerdown',e=>{dragOrigin={x:e.clientX,y:e.clientY}},{passive:true})
deck.addEventListener('pointermove',e=>{
 if(!dragOrigin)return
 const dx=Math.abs(e.clientX-dragOrigin.x),dy=Math.abs(e.clientY-dragOrigin.y)
 if(dx>9&&dx>dy){dragReel();dragOrigin=null}
},{passive:true})
for(const type of ['pointerup','pointercancel','pointerleave'])deck.addEventListener(type,()=>dragOrigin=null)
deck.addEventListener('wheel',e=>{if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))dragReel()},{passive:true})

deck.addEventListener('scroll',()=>{if(pendingSlide===null&&(autoTimer||settleTimer)&&Math.abs(deck.scrollLeft-(deck.children[slide].offsetLeft-deck.firstElementChild.offsetLeft))>10)dragReel()},{passive:true})
let reelCheck=0
function queueReelCheck(){
 if(!reelCheck)reelCheck=requestAnimationFrame(()=>{reelCheck=0;syncReel()})
}
document.addEventListener('visibilitychange',()=>document.hidden?stopReel():queueReelCheck())
for(const d of [caseBox,viewer])d.addEventListener('close',queueReelCheck)
for(const name of ['resize','pageshow','scroll'])addEventListener(name,queueReelCheck,{passive:true})
reduce.addEventListener('change',queueReelCheck)

addEventListener('resize',()=>{if($('grid').children.length)goToSlide(slide,false)})
function openProof(screen,n){
 const count=screen?3:docs.length
 stopReel();screenMode=screen;proofIndex=(n+count)%count
 const k=proofIndex
 const name=screen?T(['工作台','Manual Web','会议总结'],['Workspace','Manual Web','Summary'])[k]:nameOf(k)
 $('proofTitle').textContent=name+'  ·  '+(k+1)+' / '+count
 $('doc').alt=name
 $('doc').src=screen?['home.png','manual-web.png','summary.png'][k]:proofImage(k)
 $('scan').classList.remove('zoom');$('zoom').textContent='＋'
 viewer.setAttribute('aria-labelledby','proofTitle')
 cancelDismiss(viewer)
 if(!viewer.open){viewer.showModal();softReveal(viewer)}
 $('scan').scrollTo(0,0);root.classList.add('pageclip')
 if(!reduce.matches)$('doc').animate([{opacity:.3,scale:'.985'},{opacity:1,scale:1}],{duration:300})
}
$('prevProof').onclick=()=>openProof(screenMode,proofIndex-1)
$('nextProof').onclick=()=>openProof(screenMode,proofIndex+1)
viewer.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||$('scan').classList.contains('zoom'))return
 e.preventDefault();openProof(screenMode,proofIndex+(e.key==='ArrowLeft'?-1:1))
})
let startPoint
$('scan').addEventListener('touchstart',e=>{startPoint=e.touches.length===1?e.touches[0]:null},{passive:true})
$('scan').addEventListener('touchend',e=>{
 if(!startPoint||$('scan').classList.contains('zoom'))return
 let dx=e.changedTouches[0].clientX-startPoint.clientX,dy=e.changedTouches[0].clientY-startPoint.clientY
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)openProof(screenMode,proofIndex+Math.sign(-dx))
 startPoint=null
},{passive:true})
function flowArt(i){
 const paths={
 users:'M12 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8M4 21v-2q0-4 8-4t8 4v2',
 bubble:'M3 4h18v13H9l-5 4v-4H3zM8 9h8M8 13h4',
 db:'M4 6c0-5 16-5 16 0s-16 5-16 0v12c0 5 16 5 16 0V6M4 12c0 5 16 5 16 0',
 check:'M21 12a9 9 0 1 1-9-9q3 0 5 1M8 11l4 4 9-10',
 camera:'M3 6h4l2-3h6l2 3h4v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 pixels:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 shirt:'M8 3Q12 9 16 3L22 7L19 12L17 11V21H7V11L5 12L2 7Z',
 doc:'M5 2h9l5 5v15H5zM9 11h6M9 15h6M9 19h3',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 shield:'M12 3l8 3v6q0 6-8 10-8-4-8-10V6zM9 12l2 2 4-4',
 folder:'M2 5h8l3 3h9v12H2zM2 10h20',
 eye:'M2 12Q12-3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
 }
 const icons=['users bubble db check','camera pixels shirt eye','db doc shield users','doc pixels shield check','bubble clock check doc','folder doc shield check'][i].split(' ')
 return icons.map((name,j)=>`<button class="flowNode" data-flow="${j}" aria-label="${details()[i][4][j]}">${svg(paths[name])}</button>`).join('')
}
function liveExperiment(i){
 const xr=i===1
 const shirt=`<svg viewBox="0 0 124 108" aria-hidden="true"><path fill="#ffffff38" d="M40 9Q62 21 84 9L62 36Z"/>
 <path fill="currentColor" d="M42 6Q62 31 82 6L103 15 122 40 103 54 94 42 96 99Q62 105 28 99L30 42 21 54 2 40 21 15Z"/>
 <path fill="#0003" d="M30 42L36 83 28 99ZM94 42L86 84 96 99ZM42 6Q62 32 82 6L86 8Q62 40 38 8Z"/>
 <path stroke="#ffffff85" fill="none" d="M5 37L24 50M100 50L119 37M29 94Q62 99 95 94"/>
 <path stroke="#242b48" stroke-width="3" d="M73 34l9 10m0-10-9 10"/></svg>`
 return `<div class="experiment liveLab">
 <div class="playhead"><small>${xr?T('换装模拟 · 非头显实测','Illustration · Not device data'):T('示例清单 · 非实时预警','Sample list · No live alerts')}</small><button data-reset>${T('重置','Reset')} ↺</button></div>
 <p class="labGuide">${xr?T('向右拖，延长回传时间。左边先换衣，看看镜子晚多久跟上。','Drag right to slow the return. The left changes first. Watch the mirror catch up.'):T('向左滑动，对比上一时刻和当前任务。半小时情景为举例，少于 2 小时进入临近阶段，峰值时转为记录。','Slide left to compare tasks. Half-hour examples illustrate two thresholds, 2 h and 0 h.')}</p>
 <div class="labDial"><label for="dial${i}">${xr?T('画面回传','Frame return'):T('距离峰值','Time to peak')}</label><output for="dial${i}"></output></div>
 <input id="dial${i}" type="range" min="0" max="${xr?900:3}" step="${xr?10:.5}" value="${xr?260:3}">
 <div id="result${i}" class="demoResult">${xr?`
 <div class="shirtPair"><div>${shirt}${T('你选的上衣','Selected')}</div><div>${shirt}${T('镜中画面','Mirror')}</div></div>
 <div class="delayTrack" aria-hidden="true"><i></i></div>
 <div class="dressBottom"><span aria-live="polite"></span><button data-dress>${T('再换一件','Change top')}</button></div><small></small>`:`
 <div class="phaseTabs">${[0,1,3].map(n=>`<button type="button" data-stage-hour="${n}">${phaseNames()[phaseIndex(n)]}</button>`).join('')}</div>
 <div class="sampleList" aria-live="polite"></div>`}</div></div>`
}
function showChecklist(box,n){
 const k=phaseIndex(n),idx=Math.round(n*2)
 const countdown=n===0?T('峰值已到','At peak'):T(n+' 小时',n+' h')
 box.querySelector('output').value=countdown
 box.querySelector('input').setAttribute('aria-valuetext',countdown+' · '+phaseNames()[k])
 box.querySelectorAll('[data-stage-hour]').forEach(b=>b.setAttribute('aria-pressed',phaseIndex(+b.dataset.stageHour)===k))
 const list=box.querySelector('.sampleList')
 const rows=T([
 ['查看本机记录','切换到现场记录','记录水电状态'],
 ['核对未联系成员','用已核对的名单','把未确认项置顶'],
 ['核对家庭联络','离线打开测试','查看成员联络情况'],
 ['测试离线读取','创建离线卡','确认卡片能打开'],
 ['保存清单','整理物资缺口','把清单保存在本机'],
 ['筛选物资','填写住户资料','移除已经备齐的项目'],
 ['建立清单','通用问题','按本户情况列出待办']
 ],[
 ['View local records','Switch to the log','Record utility status'],
 ['Check open contacts','Use the checked list','Show unconfirmed items first'],
 ['Check contacts','Offline test','Check contact status'],
 ['Check offline access','Create a card','Test the saved copy'],
 ['Save the list','List supply gaps','Store a copy locally'],
 ['Filter supplies','Enter household details','Remove items already stocked'],
 ['Create a list','General questions','List household-specific tasks']
 ])[idx]
 const reason=T(['峰值已到，记录取代准备任务。','不足 2 小时，清单转为最后核对。','至少还有 2 小时，属于准备阶段。'],['At peak, switch to logging.','Under two hours, check the saved plan.','At least two hours remain. Prepare the plan.'])[k]
 list.innerHTML=`<b>${phaseNames()[k]} · ${rows[0]}</b><div><span>${T('之前','Before')}</span>${rows[1]}</div><div><span>${T('现在','Now')}</span>${rows[2]}</div><p>${reason}</p>`
}
function showDelay(box,n,play){
 const result=box.querySelector('.demoResult'),pair=result.querySelector('.shirtPair')
 const [pick,mirror]=pair.children,bar=result.querySelector('.delayTrack i')
 const total=n+80
 clearTimeout(result.pending)
 result.progress?.cancel()
 box.querySelector('output').value=n+' ms'
 box.querySelector('input').setAttribute('aria-valuetext',n+' ms')
 result.querySelector('small').textContent=T('发送指令 80 ms + 回传 '+n+' ms = 等待 '+total+' ms','Send 80 ms + return '+n+' ms = '+total+' ms')
 const status=result.querySelector('.dressBottom span')
 const finish=()=>{
   mirror.dataset.look=pick.dataset.look
   status.textContent=T('镜子跟上了 · ','In sync · ')+total+' ms'
 }
 if(!play){
   pick.dataset.look=mirror.dataset.look='0'
   status.textContent=T('换一件，试试 '+total+' ms 的等待。','Try a '+total+' ms wait.')
   return
 }
 pick.dataset.look=mirror.dataset.look==='0'?'1':'0'
 status.textContent=T('镜中还是上一件…','Previous outfit…')
 if(!reduce.matches)result.progress=bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:total})
 result.pending=setTimeout(finish,total)
}
$('body').addEventListener('click',e=>{
 const button=e.target.closest('[data-dress],[data-stage-hour]')
 if(!button)return
 const box=button.closest('.experiment'),slider=box.querySelector('input')
 if(button.hasAttribute('data-dress'))showDelay(box,+slider.value,true)
 else{slider.value=button.dataset.stageHour;showChecklist(box,+slider.value)}
})

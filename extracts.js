const extracts = [
  [
    {
      "file": "phase05/src/meeting.mjs",
      "fn": "_verifyRecoveredHistory",
      "a": 910,
      "lo": 915,
      "hi": 918,
      "lines": [
        "  _verifyRecoveredHistory() {",
        "    if (!this.store) return { ok: true, gaps: [], projection: null };",
        "    const stored = this.store.eventsSince(this.id, 0) ?? [];",
        "    const present = new Set(stored.map((e) => e.seq));",
        "    const gaps = [];",
        "    for (let s = 1; s <= this.seq; s += 1) if (!present.has(s)) gaps.push(s);",
        "    const proj = projectEvents(stored, this._eventAgentIds(), this.id);",
        "    const covered = proj.appliedSeq === this.seq;",
        "    const ok = gaps.length === 0 && proj.complete === true && covered;"
      ]
    },
    {
      "file": "phase05/src/meeting.mjs",
      "fn": "_recoverFromDegraded",
      "a": 941,
      "lo": 947,
      "hi": 952,
      "lines": [
        "    this.persistence = { ...this.persistence, degraded: false, recoveredAt: Date.now() };",
        "    if (this.seq > this.lastPersistedSeq) this.lastPersistedSeq = this.seq;",
        "",
        "    // ⑤a. 健康状态必须**先落库**：`_persist()` 那次写快照时 persistence 还是 degraded=true，",
        "    // 只改内存会让磁盘留着「degraded=true / recoveredAt=null」的旧快照，",
        "    // 形成「内存说已恢复、库说还坏着」的两份矛盾状态。",
        "    const health = this._persistHealth();",
        "    if (!health.ok) {",
        "      // 健康状态没提交成功：内存也退回降级，并且**绝不**对外宣布恢复。",
        "      // persistErrorEmitted 保持 true，避免同一次故障再发一条 persist_error。",
        "      this.persistence = { ...this.persistence, degraded: true, recoveredAt: null };",
        "      throw health.error;",
        "    }"
      ]
    },
    {
      "file": "phase05/src/meeting.mjs",
      "fn": "generatePostSummary",
      "a": 697,
      "lo": 702,
      "hi": 703,
      "lines": [
        "  async generatePostSummary(candidate, events, signal) {",
        "    const turnId = postSummaryTurnId(this.id);",
        "    if (this.status !== STATUS.COMPLETED || this._activeAgents().some((agent) => agent.turn)) {",
        "      return { ok: false, code: 'meeting_finished', message: '讨论尚未结算，请稍后再试' };",
        "    }",
        "    const previous = this.previousPostSummary();",
        "    if (previous) return previous;",
        "    if (this.stop?.reason === STOP_REASON.BUDGET || !this.guard.before(candidate).allow) {",
        "      return { ok: false, code: 'invalid_budget', message: '会议预算不足，未发出总结请求' };",
        "    }"
      ]
    }
  ],
  [
    {
      "file": "UnityProject/Assets/Scripts/Camera/QuestPassthroughCameraSource.cs",
      "fn": "CopyFrame",
      "a": 395,
      "lo": 408,
      "hi": 414,
      "lines": [
        "        private void CopyFrame(NativeArray<byte> raw, int sw, int sh, int ow, int oh)",
        "        {",
        "            if (ow == sw && oh == sh)",
        "            {",
        "                raw.CopyTo(_rgba);",
        "                if (_flipVertical) FlipRows(_rgba, ow, oh);",
        "                return;",
        "            }",
        "",
        "            if (_srcBuf == null || _srcBuf.Length != sw * sh * 4)",
        "                _srcBuf = new byte[sw * sh * 4];",
        "            raw.CopyTo(_srcBuf);",
        "",
        "            var x0 = Mathf.Max(0, (sw - ow) / 2);",
        "            var y0 = Mathf.Max(0, (sh - oh) / 2);",
        "            var rowBytes = ow * 4;",
        "            for (var y = 0; y < oh; y++)",
        "            {",
        "                var srcRow = y0 + (_flipVertical ? (oh - 1 - y) : y);",
        "                Buffer.BlockCopy(_srcBuf, (srcRow * sw + x0) * 4, _rgba, y * rowBytes, rowBytes);",
        "            }",
        "        }"
      ]
    },
    {
      "file": "UnityProject/Assets/Scripts/Core/P0SessionController.cs",
      "fn": "Update",
      "a": 534,
      "lo": 542,
      "hi": 546,
      "lines": [
        "                        int pushW = _camera.Width;",
        "                        int pushH = _camera.Height;",
        "                        if (PhysicalMirrorXmaxEnabled",
        "                            && TryRectifyPhysicalMirror(out var rectified, out var rw, out var rh)",
        "                            && rectified != null)",
        "                        {",
        "                            pushRgba = FitPhysicalMirrorForUpload(rectified, rw, rh, out pushW, out pushH);",
        "                        }",
        "                        _local.PushVideoFrame(XmaxVideoFrame.CreateRgba(",
        "                            pushRgba,",
        "                            pushW,",
        "                            pushH,",
        "                            timestampMicroseconds: pushTsUs));"
      ]
    },
    {
      "file": "UnityProject/Assets/Scripts/Core/P0SessionController.cs",
      "fn": "SwitchOutfitAsync",
      "a": 984,
      "lo": 996,
      "hi": 997,
      "lines": [
        "                hasPreSig = _hasLatestSig;",
        "                _hasPreSwitchSig = hasPreSig;",
        "                if (hasPreSig)",
        "                    Array.Copy(_latestSig, _preSwitchSig, _latestSig.Length);",
        "                _lastSwitchDeltaMad = -1;",
        "            }",
        "",
        "            _log.Event(requestedAt, \"SwitchRequested\", entry.id, $\"source={source}; from={_currentOutfitId}\");",
        "",
        "            try",
        "            {",
        "                // 4) 更新生成条件：官方文档说明生成期间再次调用 StartGenerationAsync 会沿用当前会话与任务",
        "                var prompt = _catalog.PromptFor(entry);",
        "                await _realtime.StartGenerationAsync(new RealtimeContext(prompt, url));"
      ]
    }
  ],
  [
    {
      "file": "06_validate_skill1.py",
      "fn": "consistency",
      "a": 143,
      "lo": 151,
      "hi": 153,
      "lines": [
        "    for s in secs:",
        "        if not isinstance(s, dict):",
        "            continue",
        "        k = s.get(\"section_key\")",
        "        if k in seen:",
        "            fail(\"CONSIST\", f\"sections 里 {k} 重复出现\")",
        "        seen[k] = s",
        "        body = s.get(\"body\")",
        "        if is_str(body) and is_str(ef.get(k)) and body.strip() != ef[k].strip():",
        "            fail(\"CONSIST\", f\"sections[{k}].body 与 external_feedback.{k} 不是逐字一致\"",
        "                            \"（图片排版不得改写正文事实）\")"
      ]
    },
    {
      "file": "06_validate_skill1.py",
      "fn": "status_rules",
      "a": 164,
      "lo": 173,
      "hi": 180,
      "lines": [
        "def status_rules(d):",
        "    st = d.get(\"status\")",
        "    ip = d.get(\"image_render_spec\") or {}",
        "    secs = ip.get(\"sections\") or []",
        "    if st == \"待人工审核\":",
        "        if ip.get(\"render_required\") is not True:",
        "            fail(\"STATUS\", \"status=待人工审核 时 render_required 必须为 true\")",
        "        if not secs:",
        "            fail(\"STATUS\", \"status=待人工审核 时 sections 不能为空\")",
        "    elif st == \"暂停生成，需人工核实\":",
        "        if ip.get(\"render_required\") is not False:",
        "            fail(\"STATUS\", \"status=暂停 时 render_required 必须为 false\")",
        "        if secs:",
        "            fail(\"STATUS\", \"status=暂停 时 sections 必须为 []\")",
        "        ir = d.get(\"internal_review\") or {}",
        "        if not (ir.get(\"issues\") or []):",
        "            fail(\"STATUS\", \"status=暂停 时 internal_review.issues 必须说明原因\")"
      ]
    },
    {
      "file": "06_validate_skill1.py",
      "fn": "privacy",
      "a": 194,
      "lo": 198,
      "hi": 205,
      "lines": [
        "def privacy(d):",
        "    \"\"\"只检查对外可见文本（external_feedback + image_render_spec 文案）。\"\"\"",
        "    ip = d.get(\"image_render_spec\") or {}",
        "    ef = d.get(\"external_feedback\") or {}",
        "    targets = []",
        "    if isinstance(ef, dict):",
        "        for k in SECTION_KEYS:",
        "            targets.append((f\"external_feedback.{k}\", ef.get(k)))",
        "    for k in [\"title\", \"recipient_label\", \"period_label\", \"closing\", \"alt_text\"]:",
        "        targets.append((f\"image_render_spec.{k}\", ip.get(k)))",
        "    for s in (ip.get(\"sections\") or []):",
        "        if isinstance(s, dict):",
        "            targets.append((f\"sections[{s.get('section_key')}].body\", s.get(\"body\")))",
        "            targets.append((f\"sections[{s.get('section_key')}].heading\", s.get(\"heading\")))"
      ]
    }
  ],
  [
    {
      "file": "任务2-一稿多版管线.py",
      "fn": "flat_text",
      "a": 221,
      "lo": 223,
      "hi": 232,
      "lines": [
        "def flat_text(draft):",
        "    \"\"\"把 draft 各字段拼成可扫描文本\"\"\"",
        "    parts = []",
        "    for k, v in draft.items():",
        "        if isinstance(v, str):",
        "            parts.append(v)",
        "        elif isinstance(v, list):",
        "            for item in v:",
        "                parts.append(str(item))",
        "        elif isinstance(v, dict):",
        "            parts.append(json.dumps(v, ensure_ascii=False))",
        "    return \"\\n\".join(parts)"
      ]
    },
    {
      "file": "任务2-一稿多版管线.py",
      "fn": "scan_compliance",
      "a": 67,
      "lo": 81,
      "hi": 86,
      "lines": [
        "    disclaimer = DISCLAIMER_EN if lang == \"en\" else DISCLAIMER_ZH",
        "    result = {",
        "        \"no_efficacy_claim\": len(hits[\"efficacy\"]) == 0,",
        "        \"disclaimer_kept\": disclaimer.lower() in text.lower(),",
        "        \"pii_removed\": len(hits[\"pii\"]) == 0,",
        "        \"authorization_ok\": True,  # 英文版禁新增医疗结论：见 authorisation check",
        "        \"hits\": hits,",
        "        \"disclaimer_marker\": disclaimer,",
        "    }",
        "    if lang == \"en\":",
        "        # 英文仅限公开中文资料整理：出现新研究/新结论关键词即标为待确认",
        "        new_claim = re.findall(r\"(new study|clinical trial proves|breakthrough)\", text, re.I)",
        "        result[\"authorization_ok\"] = len(new_claim) == 0",
        "        hits[\"new_claim\"] = new_claim",
        "    result[\"passed\"] = all([",
        "        result[\"no_efficacy_claim\"],",
        "        result[\"disclaimer_kept\"],",
        "        result[\"pii_removed\"],",
        "        result[\"authorization_ok\"],",
        "    ])",
        "    return result"
      ]
    },
    {
      "file": "任务2-一稿多版管线.py",
      "fn": "main",
      "a": 247,
      "lo": 251,
      "hi": 255,
      "lines": [
        "    for p in PLATFORMS:",
        "        draft = None",
        "        if args.llm:",
        "            draft = llm_generate(article, p)",
        "        if draft is None:",
        "            draft = rule_generate(article, p)",
        "        scan = scan_compliance(flat_text(draft), draft[\"language\"])",
        "        draft[\"compliance\"] = scan",
        "        draft[\"status\"] = \"draft_ready\"  # 停在「等你点发送」",
        "        results.append(draft)"
      ]
    }
  ],
  [
    {
      "file": "rules.js",
      "fn": "R.currentStage",
      "a": 173,
      "lo": 174,
      "hi": 177,
      "lines": [
        "  R.currentStage = function (answers, leadHours) {",
        "    if (typeof leadHours === 'number' && isFinite(leadHours)) {",
        "      if (leadHours <= 0) return 'during';",
        "      if (leadHours < 2) return 'imminent';",
        "      return 'before';",
        "    }",
        "    var h = answers ? answers.hoursToPeak : null;",
        "    if (h === 'ongoing') return 'during';",
        "    if (h === 'lt2') return 'imminent';",
        "    if (h === '2to6' || h === '6to12' || h === 'gt12') return 'before';",
        "    var w = answers ? answers.warningLevel : null;",
        "    return (w === 'red' || w === 'orange') ? 'imminent' : 'before';",
        "  };"
      ]
    },
    {
      "file": "rules.js",
      "fn": "intersects / R.matches",
      "a": 346,
      "lo": 352,
      "hi": 355,
      "lines": [
        "  R.matches = function (item, answers) {",
        "    var k;",
        "    for (k in item.match) {",
        "      if (!Object.prototype.hasOwnProperty.call(item.match, k)) continue;",
        "      if (!intersects(answers[k], item.match[k])) return false;",
        "    }",
        "    for (k in item.matchNot) {",
        "      if (!Object.prototype.hasOwnProperty.call(item.matchNot, k)) continue;",
        "      if (intersects(answers[k], item.matchNot[k])) return false;",
        "    }",
        "    return true;",
        "  };"
      ]
    },
    {
      "file": "rules.js",
      "fn": "R.build",
      "a": 769,
      "lo": 779,
      "hi": 781,
      "lines": [
        "    D.items.forEach(function (item) {",
        "      if (!item.when || item.when.indexOf(ctx.warningId) === -1) {",
        "        dropped.push({ id: item.id, reason: 'when', detail: '当前 ' + ctx.warningId + '，条目要求 ' + (item.when || []).join('/') });",
        "        return;",
        "      }",
        "      if (!R.matches(item, answers)) {",
        "        dropped.push({ id: item.id, reason: 'match', detail: '答案与 match/matchNot 不符' });",
        "        return;",
        "      }",
        "      /* 为\"缺口\"而存在的条目，缺口为 0 时整条消失——不然会说\"你有 0 项要买，现在正是采购窗口\" */",
        "      if (ctx.gapCount === 0 && usesToken(item, 'gapCount')) {",
        "        dropped.push({ id: item.id, reason: 'no-gap', detail: '物资缺口为 0' });",
        "        return;",
        "      }",
        "      matched.push(item);",
        "    });"
      ]
    }
  ],
  [
    {
      "file": "Skill V1.1.2.md",
      "fn": "步骤 1–4",
      "a": 57,
      "lo": 61,
      "hi": 62,
      "lines": [
        "## 第 2 步：查重复文件（只读）",
        "",
        "第 1 步 `completed` 且清单非空时，把返回的真实文件清单组装进 instruction，使用 `delegate --target file-agent --instruction '对已确认的真实文件清单只读扫描重复文件，返回重复组、每组候选文件及各自的修改时间；只查不删，不删除任何文件，不自动决定保留哪一份；无重复时明确返回空结果。'`。",
        "",
        "- 无重复是有效结果：确认单里不标重复组，流程继续。",
        "- 每组默认保留修改时间最新的一份，作为建议写进确认单，由用户最后决定。"
      ]
    },
    {
      "file": "Skill V1.1.2.md",
      "fn": "审批处理与完成条件",
      "a": 124,
      "lo": 132,
      "hi": 134,
      "lines": [
        "| 扫描、查重、抽取 | 只读查询 | 无需审批 |",
        "| 建目录 | 文件系统变更 | 平台网关审批 |",
        "| 为文件打标签 | 文件标签变更 | 条件审批（视参数与前置条件，不预判） |",
        "| 新建标签（如需） | 标签体系变更 | 平台网关审批 |",
        "| 批量移动 | 文件整理工作流 | 工作流审批 |",
        "| 起草报告 | 文档编写 | 平台网关审批 |",
        "| 保存报告 | 文本保存 | 工作流审批 |",
        "",
        "- 用户在对话里说“可以”“好的”“去吧”只是确认归档方案，不等于审批完成；同一委托仍在等待审批时列入“等待中”，只有审批被拒或过期才列入“未执行”。",
        "- `waiting_approval` 时只等待同一委托恢复，不重复发起，不发起并行替代任务，不宣称完成。",
        "- 审批被拒或过期时，仅该操作及被阻断的后续步骤按未执行报告；此前已核实完成的变更（如已建好的归档目录、已打好的项目标签）算已完成事实，写进“已完成”；未移动的文件逐份写清原因和现在的位置，写进“未执行”；不追问是否重新提交；用户重新要求时，从第 4 步的确认单重新开始。"
      ]
    },
    {
      "file": "Skill V1.1.2.md",
      "fn": "步骤 5–8",
      "a": 92,
      "lo": 96,
      "hi": 97,
      "lines": [
        "## 第 7 步：批量移动（变更）",
        "",
        "第 6 步 `completed` 后，把确认单里的真实文件与目标目录组装进 instruction，使用 `delegate --target file-agent --instruction '按用户已确认的归档确认单，通过文件整理工作流批量移动文件到确认单写明的归档目录；只移动确认单内的文件；不覆盖同名文件，目标位置已有同名文件时该文件不移动并单独列出；逐份返回成功或失败，以及移动后的真实新路径；回执明细不完整时，用只读查询核对源路径与目标路径的真实状态并一并返回核对证据；明细不全且无法逐份核实的文件，明确标注核对缺口，不得标为已核实。'`。",
        "",
        "- 批量移动走文件整理工作流，对应工作流审批，必须等审批通过后执行；用户在对话里的同意只是确认方案，不等于审批完成。",
        "- 以移动回执加只读 stat 查询逐份核对真实新路径，确认文件确实在新位置；回执明细不全又核不到的文件，在报告里标明“核对缺口”，不写成已核实；同名未移动的文件记入最终报告。"
      ]
    }
  ]
];

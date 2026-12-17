(function () {
  const I18N = {
    zh: {
      langBtn: 'EN / 中文',
      demoBtnOff: '90天效果预览',
      demoBtnOn: '返回真实实盘',
      exportBtn: '生成 X 打卡卡片',
      demoBanner: '当前为【90天模拟效果预览】（展示发工资入金阶梯 + 持仓波动 + 空仓吃息效果），点击右侧返回真实实盘账本。',
      goalTitle: '挑战进度 ($1,000 → $100,000)',
      linearProg: '绝对进度',
      logProg: '复利对数进度',
      kpiEquity: '当前总资产 (Total Equity)',
      kpiPrincipal: '累计注入本金',
      kpiProfit: '纯交易/生息净利润 (Alpha)',
      kpiNav: '真实单位净值 (TWR 收益率)',
      kpiNavSub: '已剔除工资入金干扰 (基准 1.0000)',
      kpiPatience: '空仓忍耐率 (Patience Index)',
      kpiDiscipline: '纪律连胜',
      daysUnit: '天',
      flatDaysSub: '空仓天数占比 · 杜绝频繁手痒',
      maxDdLabel: '最大净值回撤',
      chartTitle: '资产成长双曲线看板',
      legEquity: '账户总资产 ($)',
      legPrincipal: '累计投入本金 ($)',
      tabEquity: '总资产 vs 本金',
      tabNav: '纯交易净值 (TWR)',
      tabDd: '回撤控制 (%)',
      calcTitle: '以损定仓 · 右侧风控计算器',
      calcAccount: '当前账户资金 ($)',
      calcRiskPct: '单笔最大风险 1R (%)',
      calcEntry: '计划进场价',
      calcStop: '严格止损价',
      calcTarget: '目标止盈价',
      calcRecommended: '阶梯建议上限',
      resMaxLoss: '单笔最大允许亏损 (1R)',
      resStopDist: '止损距离幅度',
      resPosValue: '最大允许开仓市值',
      resShares: '建议股数 / 份数',
      resRR: '预期盈亏比 (R/R)',
      verdictPass: '通过风控：盈亏比达标 (≥ 1 : 2.5)，等待右侧信号机械执行',
      verdictFail: '风控驳回：盈亏比不足 1 : 2.5，严禁开仓，继续空仓等待！',
      verdictInvalid: '请输入有效的进场价、止损价与止盈价',
      rulesTitle: 'Sunaiii 知行合一铁律',
      r1Title: '1. 滑坡式风险定仓 (默顿模型)',
      r1Body: '$5k-$12k 单笔风险 ≤ 4%；$12k-$25k 收紧至 ≤ 2.5%；跨过 $25k PDT 门槛后锁死 ≤ 1.5%。绝不扛单。',
      r2Title: '2. 空仓与工资现金流也是进攻',
      r2Body: '无 ≥1:2.5 右侧共振机会绝不出手。空仓期吃 4%+ 短债利息，配合每月工资注入推动阶梯复利。',
      r3Title: '3. 23:30 首小时定调 & 股债共振',
      r3Body: '避开美股开盘首小时量化噪音，只做单一主趋势，复盘考核“纪律执行率”而非单日盈亏。',
      tableTitle: '每日实盘资产与纪律日志',
      thDay: '天数',
      thDate: '日期',
      thStatus: '状态 / 持仓',
      thEquity: '当日总资产',
      thDeposit: '当日出入金',
      thDailyRet: '当日净值涨跌',
      thNav: '累计净值',
      thNote: '知行合一复盘记录',
      statusFlat: '空仓待机',
      statusHolding: '持仓博弈',
      badgeDeposit: '入金',
      ttEquity: '总资产',
      ttPrincipal: '累计本金',
      ttAlpha: '纯交易盈亏',
      ttDaily: '当日收益率',
      ttNav: '单位净值',
      modalTitle: '导出 X (@sunaiii_lab) 实盘打卡图与推文',
      downloadPng: '下载高清 PNG 卡片',
      copyTweet: '复制 X 推文文案',
      copied: '已复制！',
      closeBtn: '关闭'
    },
    en: {
      langBtn: '中文 / EN',
      demoBtnOff: '90d Demo Preview',
      demoBtnOn: 'Back to Live Ledger',
      exportBtn: 'Export X Share Card',
      demoBanner: 'Viewing [90-Day Simulation Preview] (illustrating payday principal steps + trade waves + flat cash days). Click right to return to live data.',
      goalTitle: 'Challenge Progress ($1,000 → $100,000)',
      linearProg: 'Linear Progress',
      logProg: 'Log Compounding Progress',
      kpiEquity: 'Total Equity',
      kpiPrincipal: 'Cumulative Principal',
      kpiProfit: 'Pure Trading & Yield Alpha',
      kpiNav: 'Unit NAV (Time-Weighted Return)',
      kpiNavSub: 'Strips out salary deposits (Base 1.0000)',
      kpiPatience: 'Patience Index (Flat Days)',
      kpiDiscipline: 'Discipline Streak',
      daysUnit: 'd',
      flatDaysSub: '% of days waiting patiently in cash',
      maxDdLabel: 'Max NAV Drawdown',
      chartTitle: 'Dual-Curve Equity & Principal Dashboard',
      legEquity: 'Total Equity ($)',
      legPrincipal: 'Cumulative Principal ($)',
      tabEquity: 'Equity vs Principal',
      tabNav: 'Unit NAV (TWR)',
      tabDd: 'Drawdown (%)',
      calcTitle: '1R Risk & Position Sizing Calculator',
      calcAccount: 'Current Equity ($)',
      calcRiskPct: 'Max Risk per Trade 1R (%)',
      calcEntry: 'Planned Entry Price',
      calcStop: 'Hard Stop-Loss Price',
      calcTarget: 'Target Take-Profit',
      calcRecommended: 'Sliding Cap',
      resMaxLoss: 'Max Dollar Risk (1R)',
      resStopDist: 'Stop Distance (%)',
      resPosValue: 'Max Position Notional',
      resShares: 'Max Shares / Units',
      resRR: 'Reward / Risk Ratio',
      verdictPass: 'APPROVED: R/R ≥ 1 : 2.5. Execute mechanically on right-side trigger.',
      verdictFail: 'REJECTED: R/R < 1 : 2.5. Stay flat — patience protects compounding!',
      verdictInvalid: 'Enter valid Entry, Stop-Loss, and Target prices',
      rulesTitle: 'Unity of Knowledge & Action — Core Rules',
      r1Title: '1. Sliding Risk Scale (Merton Lifecycle)',
      r1Body: '$5k-$12k tier ≤ 4% risk; $12k-$25k ≤ 2.5%; ≥$25k (post-PDT) locked at ≤ 1.5%. Hard stops always.',
      r2Title: '2. Flat Cash + Salary Inflow = Compounding',
      r2Body: 'Zero trades without ≥1:2.5 R/R confirmation. Earn 4%+ T-bill yield while flat; monthly salary inflows step up capital.',
      r3Title: '3. Post-Opening-Hour Trigger & Bond Anchor',
      r3Body: 'Skip the first 60m US open whipsaw. Align equity setups with 2Y/10Y Treasury yields. Grade execution, not PnL.',
      tableTitle: 'Daily Mark-to-Market & Discipline Log',
      thDay: 'Day',
      thDate: 'Date',
      thStatus: 'Status / Position',
      thEquity: 'Total Equity',
      thDeposit: 'Cash Flow',
      thDailyRet: 'Daily TWR',
      thNav: 'Unit NAV',
      thNote: 'Journal & Execution Note',
      statusFlat: 'FLAT',
      statusHolding: 'HOLDING',
      badgeDeposit: 'DEPOSIT',
      ttEquity: 'Total Equity',
      ttPrincipal: 'Principal',
      ttAlpha: 'Net Alpha',
      ttDaily: 'Daily TWR',
      ttNav: 'Unit NAV',
      modalTitle: 'Export X (@sunaiii_lab) Share Card & Post',
      downloadPng: 'Download Retina PNG',
      copyTweet: 'Copy X Post Text',
      copied: 'Copied!',
      closeBtn: 'Close'
    }
  };

  let state = {
    lang: localStorage.getItem('lab_lang') || 'zh',
    chartMode: 'equity', // 'equity' | 'nav' | 'dd'
    demoMode: false,
    tweetLang: 'bi',
    rawLedger: null,
    series: [],
    hoverIndex: -1
  };

  function fmtUSD(n, signed = false) {
    const sign = n < 0 ? '-' : (signed && n > 0 ? '+' : '');
    return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtPct(n, signed = true) {
    const sign = n < 0 ? '-' : (signed && n > 0 ? '+' : '');
    return sign + Math.abs(n).toFixed(2) + '%';
  }

  // Generate deterministic 90-day simulation showing flat cash yield + monthly $1500 payday steps + disciplined 1:3 R/R trades
  function buildDemoRecords() {
    const start = new Date('2026-12-18T00:00:00Z');
    const recs = [];
    let eq = 1000.0;
    const events = {
      0: { dep: 1000, st: 'flat', pzh: '空仓待机 (SGOV)', pen: 'Flat / SGOV Yield', nzh: '挑战启动：初始 $1,000 入账，等待右侧击球区。', nen: 'Challenge started with $1,000. Waiting for A+ pitch.' },
      7: { ret: 0.032, st: 'holding', pzh: 'PSQ 纳指空单', pen: 'PSQ Short Nasdaq', nzh: '23:30 跌破分时均价线右侧开仓，浮盈推保本损。', nen: 'Right-side VWAP breakdown entry; moved stop to breakeven.' },
      11: { ret: 0.048, st: 'holding', pzh: 'PSQ 止盈落袋', pen: 'PSQ Take Profit (+3.4R)', nzh: '触及前低第一止盈位，+3.4R 落袋转空仓。', nen: 'Hit support target for +3.4R gain. Back to flat.' },
      22: { ret: -0.028, st: 'holding', pzh: 'QQQ 试多止损 (-1R)', pen: 'QQQ Long Stopped (-1R)', nzh: '假突破触发预设硬止损 (-1R)，机械执行不扛单，100分纪律。', nen: 'Stopped out mechanically at -1R. Zero hesitation.' },
      30: { dep: 1500, st: 'flat', pzh: '空仓 + 工资定投', pen: 'Flat + Payday Inflow', nzh: '发工资注入 $1,500！总资产跃升阶梯，继续耐心空仓。', nen: 'Payday +$1,500 injected! Step-up in capital while staying flat.' },
      41: { ret: 0.045, st: 'holding', pzh: 'QQQ 右侧波段多', pen: 'QQQ Swing Long', nzh: '财报季排雷企稳，右侧突破回踩进场。', nen: 'Post-earnings higher-low breakout entry.' },
      46: { ret: 0.062, st: 'holding', pzh: 'QQQ 浮盈加仓止盈', pen: 'QQQ Pyramided Exit (+4.1R)', nzh: '金字塔浮盈加仓段止盈，净赚 +4.1R！', nen: 'Closed pyramided swing for +4.1R!' },
      60: { dep: 1500, st: 'flat', pzh: '空仓 + 工资定投', pen: 'Flat + Payday Inflow', nzh: '第2个月工资注入 $1,500，75% 时间空仓吃息。', nen: 'Month 2 payday +$1,500 injected. 75% flat days.' },
      71: { ret: -0.022, st: 'holding', pzh: '波段试错止损 (-1R)', pen: 'Swing Stop (-1R)', nzh: '窄止损离场，保护前期复利果实。', nen: 'Tight -1R stop hit. Capital protected.' },
      78: { ret: 0.055, st: 'holding', pzh: '领涨龙头突破多', pen: 'AI Leader Breakout', nzh: '捕捉主升浪第一段突破。', nen: 'Caught clean stage-2 leader breakout.' },
      83: { ret: 0.049, st: 'holding', pzh: '分批止盈 (+3.8R)', pen: 'Scaled Out (+3.8R)', nzh: '达标分批止盈，切回空仓吃短债利息。', nen: 'Target hit, scaled out to cash yield.' },
      89: { dep: 1500, st: 'flat', pzh: '空仓 + 工资定投', pen: 'Flat + Payday Inflow', nzh: '第3个月工资注入 $1,500，复利曲线稳步抬升！', nen: 'Month 3 payday +$1,500! Steady compounding.' }
    };

    for (let i = 0; i < 90; i++) {
      const d = new Date(start.getTime() + i * 86400000);
      const dateStr = d.toISOString().slice(0, 10);
      const ev = events[i];
      let dep = 0;
      let status = 'flat';
      let pzh = '空仓生息 (SGOV 4.2%)';
      let pen = 'Flat / SGOV 4.2% Yield';
      let nzh = '无高盈亏比信号，空仓吃无风险短债利息，管住手。';
      let nen = 'No A+ setup. Earning risk-free T-bill yield passively.';

      if (i === 0) {
        dep = 1000;
        eq = 1000;
        pzh = ev.pzh; pen = ev.pen; nzh = ev.nzh; nen = ev.nen;
      } else if (ev) {
        if (ev.dep) {
          eq = +(eq * 1.00011 + ev.dep).toFixed(2);
          dep = ev.dep;
        } else if (ev.ret) {
          eq = +(eq * (1 + ev.ret)).toFixed(2);
        }
        status = ev.st; pzh = ev.pzh; pen = ev.pen; nzh = ev.nzh; nen = ev.nen;
      } else {
        // Daily risk-free money market yield (~4.2% / 365)
        eq = +(eq * 1.000115).toFixed(2);
      }

      recs.push({
        date: dateStr,
        equity: eq,
        deposit: dep,
        status,
        position_zh: pzh,
        position_en: pen,
        discipline: true,
        note_zh: nzh,
        note_en: nen
      });
    }
    return recs;
  }

  // Compute Time-Weighted Return (TWR / Unit NAV), Principal, Alpha, Drawdown
  function computeSeries(records) {
    let cumPrincipal = 0;
    let nav = 1.0;
    let peakNav = 1.0;
    const out = [];

    records.forEach((r, idx) => {
      const dep = Number(r.deposit || 0);
      const eq = Number(r.equity);
      cumPrincipal += (idx === 0 && dep === 0) ? eq : dep;

      let dailyRet = 0;
      if (idx > 0) {
        const prevEq = out[idx - 1].equity;
        if (prevEq > 0) {
          // Deposit assumed injected at end of day (or pre-trade base adjusted)
          const preDepositEq = eq - dep;
          dailyRet = (preDepositEq / prevEq) - 1;
        }
      }
      nav = nav * (1 + dailyRet);
      if (nav > peakNav) peakNav = nav;
      const drawdownPct = ((nav - peakNav) / peakNav) * 100;

      out.push({
        day: idx + 1,
        date: r.date,
        equity: eq,
        deposit: idx === 0 ? 0 : dep,
        initialDeposit: idx === 0 ? cumPrincipal : 0,
        principal: cumPrincipal,
        alpha: eq - cumPrincipal,
        dailyRetPct: dailyRet * 100,
        nav: nav,
        twrPct: (nav - 1) * 100,
        drawdownPct: drawdownPct,
        status: r.status || 'flat',
        position_zh: r.position_zh || '',
        position_en: r.position_en || r.position_zh || '',
        discipline: r.discipline !== false,
        note_zh: r.note_zh || '',
        note_en: r.note_en || r.note_zh || ''
      });
    });
    return out;
  }

  function getRecommendedRiskPct(equity) {
    if (equity < 12000) return 4.0;
    if (equity < 25000) return 2.5;
    return 1.5;
  }

  function renderUI() {
    const t = I18N[state.lang];
    const meta = state.rawLedger.meta;
    const records = state.demoMode ? buildDemoRecords() : state.rawLedger.records;
    state.series = computeSeries(records);
    const latest = state.series[state.series.length - 1];

    // Static text bindings
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    document.getElementById('appTitle').textContent = state.lang === 'zh' ? meta.title_zh : meta.title_en;
    document.getElementById('appMotto').textContent = `${meta.bio} · "${meta.motto_en}" (${meta.motto_zh.split(' · ')[0]})`;
    document.getElementById('langToggle').textContent = t.langBtn;

    const demoBtn = document.getElementById('demoToggle');
    demoBtn.textContent = state.demoMode ? t.demoBtnOn : t.demoBtnOff;
    demoBtn.classList.toggle('active', state.demoMode);
    document.getElementById('demoBanner').classList.toggle('visible', state.demoMode);

    // Goal Progress ($1k -> $100k)
    const target = meta.target_equity || 100000;
    const startEq = meta.initial_equity || 1000;
    const linearPct = Math.min(100, Math.max(0, (latest.equity / target) * 100));
    const logPct = latest.equity <= startEq
      ? 0
      : Math.min(100, Math.max(0, (Math.log10(latest.equity / startEq) / Math.log10(target / startEq)) * 100));

    document.getElementById('linearProgVal').textContent = linearPct.toFixed(2) + '%';
    document.getElementById('logProgVal').textContent = logPct.toFixed(1) + '%';
    document.getElementById('progressFill').style.width = Math.max(1.5, logPct) + '%';

    // KPI Cards
    document.getElementById('valEquity').textContent = fmtUSD(latest.equity);
    document.getElementById('subPrincipal').textContent = `${t.kpiPrincipal}: ${fmtUSD(latest.principal)}`;

    const alphaEl = document.getElementById('valAlpha');
    alphaEl.textContent = fmtUSD(latest.alpha, true);
    alphaEl.className = 'kpi-value ' + (latest.alpha >= 0 ? 'pos' : 'neg');
    const roiOnPrincipal = latest.principal > 0 ? (latest.alpha / latest.principal) * 100 : 0;
    document.getElementById('subAlpha').textContent = `ROI on Principal: ${fmtPct(roiOnPrincipal)}`;

    const navEl = document.getElementById('valNav');
    navEl.textContent = `${latest.nav.toFixed(4)} (${fmtPct(latest.twrPct)})`;
    navEl.className = 'kpi-value ' + (latest.twrPct >= 0 ? 'cyan' : 'neg');

    const flatCount = state.series.filter(s => s.status === 'flat').length;
    const flatRatio = ((flatCount / state.series.length) * 100).toFixed(0);
    let streak = 0;
    for (let i = state.series.length - 1; i >= 0; i--) {
      if (state.series[i].discipline) streak++;
      else break;
    }
    const maxDd = Math.min(...state.series.map(s => s.drawdownPct));

    document.getElementById('valPatience').textContent = `${flatRatio}%`;
    document.getElementById('subPatience').textContent =
      `${t.kpiDiscipline}: ${streak}${t.daysUnit} · ${t.maxDdLabel}: ${maxDd.toFixed(2)}%`;

    // Sync Risk Calculator equity default
    const eqInput = document.getElementById('calcEquityInput');
    if (!eqInput.dataset.userEdited || state.demoMode) {
      eqInput.value = latest.equity.toFixed(2);
      document.getElementById('calcRiskInput').value = getRecommendedRiskPct(latest.equity).toFixed(1);
    }
    updateRiskCalc();

    // Render Table (newest first)
    const tbody = document.getElementById('ledgerTbody');
    tbody.innerHTML = '';
    [...state.series].reverse().forEach(row => {
      const tr = document.createElement('tr');
      const posText = state.lang === 'zh' ? row.position_zh : row.position_en;
      const noteText = state.lang === 'zh' ? row.note_zh : row.note_en;
      const statusBadge = row.status === 'flat'
        ? `<span class="badge badge-flat">${t.statusFlat}</span>`
        : `<span class="badge badge-holding">${t.statusHolding}</span>`;
      const depBadge = row.deposit > 0
        ? `<span class="badge badge-deposit">+${fmtUSD(row.deposit)} ${t.badgeDeposit}</span>`
        : '';

      const cashCell = row.day === 1
        ? `<span class="amber">${fmtUSD(row.initialDeposit)} (Init)</span>`
        : (row.deposit > 0 ? `<span class="amber">+${fmtUSD(row.deposit)}</span>` : '<span style="color:#475569">—</span>');

      const retClass = row.dailyRetPct > 0.004 ? 'pos' : (row.dailyRetPct < -0.004 ? 'neg' : '');

      tr.innerHTML = `
        <td class="num">#${row.day}</td>
        <td class="num">${row.date}</td>
        <td>${statusBadge} <span style="margin-left:6px;color:#cbd5e1">${posText}</span>${depBadge}</td>
        <td class="num"><strong>${fmtUSD(row.equity)}</strong></td>
        <td class="num">${cashCell}</td>
        <td class="num ${retClass}">${fmtPct(row.dailyRetPct)}</td>
        <td class="num">${row.nav.toFixed(4)}</td>
        <td style="max-width:340px;color:#94a3b8">${noteText}</td>
      `;
      tbody.appendChild(tr);
    });

    // Chart tabs & legend visibility
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === state.chartMode);
    });
    document.getElementById('chartLegend').style.display = state.chartMode === 'equity' ? 'flex' : 'none';

    drawMainChart();
  }

  function drawMainChart() {
    const canvas = document.getElementById('equityCanvas');
    const wrap = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const W = wrap.clientWidth;
    const H = wrap.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const data = state.series;
    if (!data.length) return;

    const pad = { top: 24, right: 24, bottom: 34, left: 72 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    let vals = [];
    if (state.chartMode === 'equity') {
      data.forEach(d => { vals.push(d.equity, d.principal); });
    } else if (state.chartMode === 'nav') {
      data.forEach(d => vals.push(d.nav));
    } else {
      data.forEach(d => vals.push(d.drawdownPct, 0));
    }

    let minV = Math.min(...vals);
    let maxV = Math.max(...vals);
    if (minV === maxV) {
      if (state.chartMode === 'equity') { minV *= 0.9; maxV *= 1.15; }
      else if (state.chartMode === 'nav') { minV = 0.98; maxV = 1.05; }
      else { minV = -5; maxV = 0.5; }
    } else {
      const span = maxV - minV;
      minV -= span * 0.08;
      maxV += span * 0.1;
      if (state.chartMode === 'dd') maxV = 0.2;
    }

    const xOf = i => data.length === 1 ? pad.left + cw / 2 : pad.left + (i / (data.length - 1)) * cw;
    const yOf = v => pad.top + ch - ((v - minV) / (maxV - minV)) * ch;

    // Horizontal grid lines & Y labels
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';

    const steps = 5;
    for (let s = 0; s <= steps; s++) {
      const v = minV + (s / steps) * (maxV - minV);
      const y = yOf(v);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();

      let lbl = '';
      if (state.chartMode === 'equity') lbl = '$' + (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v.toFixed(0));
      else if (state.chartMode === 'nav') lbl = v.toFixed(3);
      else lbl = v.toFixed(1) + '%';
      ctx.fillText(lbl, pad.left - 10, y + 4);
    }

    // X-axis date labels
    ctx.textAlign = 'center';
    const xTicks = Math.min(data.length, 6);
    for (let k = 0; k < xTicks; k++) {
      const idx = data.length === 1 ? 0 : Math.round((k / (xTicks - 1)) * (data.length - 1));
      const x = xOf(idx);
      ctx.fillText(data[idx].date.slice(5), x, H - 10);
    }

    if (state.chartMode === 'equity') {
      // Shaded area between Equity and Principal
      if (data.length > 1) {
        ctx.beginPath();
        data.forEach((d, i) => {
          const x = xOf(i), y = yOf(d.equity);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        for (let i = data.length - 1; i >= 0; i--) {
          ctx.lineTo(xOf(i), yOf(data[i].principal));
        }
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0.02)');
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Dashed Principal Step Line
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (data.length === 1) {
        ctx.moveTo(pad.left + 20, yOf(data[0].principal));
        ctx.lineTo(W - pad.right - 20, yOf(data[0].principal));
      } else {
        data.forEach((d, i) => {
          const x = xOf(i), y = yOf(d.principal);
          if (i === 0) ctx.moveTo(x, y);
          else {
            // Step transition on payday deposits
            ctx.lineTo(x, yOf(data[i - 1].principal));
            ctx.lineTo(x, y);
          }
        });
      }
      ctx.stroke();
      ctx.restore();

      // Solid Equity Curve
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.8;
      ctx.shadowColor = 'rgba(16, 185, 129, 0.4)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      data.forEach((d, i) => {
        const x = xOf(i), y = yOf(d.equity);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Payday deposit markers & Day 1 marker
      data.forEach((d, i) => {
        if (i === 0 || d.deposit > 0 || i === data.length - 1) {
          ctx.beginPath();
          ctx.arc(xOf(i), yOf(d.equity), i === data.length - 1 ? 5 : 4, 0, Math.PI * 2);
          ctx.fillStyle = d.deposit > 0 ? '#f59e0b' : '#10b981';
          ctx.fill();
          ctx.strokeStyle = '#070b12';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      });
    } else if (state.chartMode === 'nav') {
      // Baseline 1.000
      if (minV <= 1.0 && maxV >= 1.0) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.beginPath();
        ctx.moveTo(pad.left, yOf(1.0));
        ctx.lineTo(W - pad.right, yOf(1.0));
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      data.forEach((d, i) => {
        const x = xOf(i), y = yOf(d.nav);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();

      const last = data[data.length - 1];
      ctx.beginPath();
      ctx.arc(xOf(data.length - 1), yOf(last.nav), 5, 0, Math.PI * 2);
      ctx.fillStyle = '#06b6d4';
      ctx.fill();
    } else {
      // Drawdown chart
      if (data.length > 1) {
        ctx.beginPath();
        ctx.moveTo(xOf(0), yOf(0));
        data.forEach((d, i) => ctx.lineTo(xOf(i), yOf(d.drawdownPct)));
        ctx.lineTo(xOf(data.length - 1), yOf(0));
        ctx.closePath();
        ctx.fillStyle = 'rgba(244, 63, 94, 0.18)';
        ctx.fill();
      }
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      data.forEach((d, i) => {
        const x = xOf(i), y = yOf(d.drawdownPct);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // Hover crosshair
    if (state.hoverIndex >= 0 && state.hoverIndex < data.length) {
      const hi = state.hoverIndex;
      const hx = xOf(hi);
      const d = data[hi];
      const hy = state.chartMode === 'equity'
        ? yOf(d.equity)
        : (state.chartMode === 'nav' ? yOf(d.nav) : yOf(d.drawdownPct));

      ctx.save();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hx, pad.top);
      ctx.lineTo(hx, pad.top + ch);
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(hx, hy, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }

  function bindChartHover() {
    const canvas = document.getElementById('equityCanvas');
    const tt = document.getElementById('chartTooltip');

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const padLeft = 72, padRight = 24;
      const cw = rect.width - padLeft - padRight;
      const n = state.series.length;
      if (!n) return;

      let idx = 0;
      if (n > 1) {
        const ratio = Math.max(0, Math.min(1, (mx - padLeft) / cw));
        idx = Math.round(ratio * (n - 1));
      }
      state.hoverIndex = idx;
      drawMainChart();

      const d = state.series[idx];
      const t = I18N[state.lang];
      const note = state.lang === 'zh' ? d.note_zh : d.note_en;
      const stLabel = d.status === 'flat' ? t.statusFlat : t.statusHolding;

      tt.innerHTML = `
        <div class="tt-date">
          <span>Day #${d.day} · ${d.date}</span>
          <span class="badge ${d.status === 'flat' ? 'badge-flat' : 'badge-holding'}">${stLabel}</span>
        </div>
        <div class="tt-row"><span>${t.ttEquity}</span><strong style="color:#f8fafc">${fmtUSD(d.equity)}</strong></div>
        <div class="tt-row"><span>${t.ttPrincipal}</span><span class="amber">${fmtUSD(d.principal)}</span></div>
        <div class="tt-row"><span>${t.ttAlpha}</span><span class="${d.alpha >= 0 ? 'pos' : 'neg'}">${fmtUSD(d.alpha, true)}</span></div>
        <div class="tt-row"><span>${t.ttDaily}</span><span class="${d.dailyRetPct >= 0 ? 'pos' : 'neg'}">${fmtPct(d.dailyRetPct)}</span></div>
        <div class="tt-row"><span>${t.ttNav}</span><span class="cyan">${d.nav.toFixed(4)}</span></div>
        <div class="tt-note">${note}</div>
      `;
      tt.style.display = 'block';

      const ttW = tt.offsetWidth || 250;
      let left = mx + 16;
      if (left + ttW > rect.width - 10) left = mx - ttW - 16;
      tt.style.left = Math.max(8, left) + 'px';
      tt.style.top = '24px';
    });

    canvas.addEventListener('mouseleave', () => {
      state.hoverIndex = -1;
      tt.style.display = 'none';
      drawMainChart();
    });
  }

  function updateRiskCalc() {
    const t = I18N[state.lang];
    const eq = parseFloat(document.getElementById('calcEquityInput').value) || 0;
    const riskPct = parseFloat(document.getElementById('calcRiskInput').value) || 0;
    const entry = parseFloat(document.getElementById('calcEntryInput').value) || 0;
    const stop = parseFloat(document.getElementById('calcStopInput').value) || 0;
    const target = parseFloat(document.getElementById('calcTargetInput').value) || 0;

    const rec = getRecommendedRiskPct(eq);
    document.getElementById('recRiskHint').textContent = `(${t.calcRecommended}: ≤ ${rec}%)`;

    const maxLossUSD = eq * (riskPct / 100);
    document.getElementById('resMaxLoss').textContent = fmtUSD(maxLossUSD);

    const verdictEl = document.getElementById('calcVerdict');
    if (entry <= 0 || stop <= 0 || target <= 0 || entry === stop) {
      document.getElementById('resStopDist').textContent = '—';
      document.getElementById('resPosValue').textContent = '—';
      document.getElementById('resShares').textContent = '—';
      document.getElementById('resRR').textContent = '—';
      verdictEl.className = 'verdict-pill';
      verdictEl.textContent = t.verdictInvalid;
      return;
    }

    const stopDistPct = Math.abs(entry - stop) / entry;
    const rewardDistPct = Math.abs(target - entry) / entry;
    const rr = rewardDistPct / stopDistPct;
    const maxNotional = maxLossUSD / stopDistPct;
    const shares = maxNotional / entry;

    document.getElementById('resStopDist').textContent = (stopDistPct * 100).toFixed(2) + '%';
    document.getElementById('resPosValue').textContent = fmtUSD(maxNotional);
    document.getElementById('resShares').textContent = shares.toFixed(2);
    document.getElementById('resRR').textContent = `1 : ${rr.toFixed(2)}`;
    document.getElementById('resRR').className = rr >= 2.5 ? 'pos' : 'neg';

    if (rr >= 2.5 && riskPct <= rec + 1.0) {
      verdictEl.className = 'verdict-pill verdict-pass';
      verdictEl.textContent = t.verdictPass;
    } else {
      verdictEl.className = 'verdict-pill verdict-fail';
      verdictEl.textContent = t.verdictFail;
    }
  }

  // Draw 1200x675 X (Twitter) Share Card on #shareCardCanvas
  function renderShareCard() {
    const canvas = document.getElementById('shareCardCanvas');
    const W = 1200, H = 675;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const meta = state.rawLedger.meta;
    const data = state.series;
    const latest = data[data.length - 1];
    const flatRatio = Math.round((data.filter(s => s.status === 'flat').length / data.length) * 100);

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#060a11');
    bg.addColorStop(0.55, '#0c1322');
    bg.addColorStop(1, '#07121a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative glow
    const glow = ctx.createRadialGradient(980, 90, 20, 980, 90, 380);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.16)');
    glow.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Outer border
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    // Header
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillText('$1,000 → $100,000 EQUITY LAB', 54, 68);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 34px Inter, sans-serif';
    ctx.fillText(`Day #${latest.day}  ·  ${latest.date}`, 54, 112);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText(`${meta.author} (${meta.x_handle})`, W - 54, 72);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '17px Inter, sans-serif';
    ctx.fillText(`"${meta.motto_en}" · 知行合一`, W - 54, 104);
    ctx.textAlign = 'left';

    // 4 KPI Boxes
    const boxes = [
      { lbl: 'TOTAL EQUITY / 总资产', val: fmtUSD(latest.equity), col: '#f8fafc' },
      { lbl: 'NET ALPHA / 纯交易净利', val: fmtUSD(latest.alpha, true), col: latest.alpha >= 0 ? '#10b981' : '#f43f5e' },
      { lbl: 'UNIT NAV (TWR / 纯净值)', val: `${latest.nav.toFixed(4)} (${fmtPct(latest.twrPct)})`, col: '#06b6d4' },
      { lbl: 'PATIENCE / 空仓等待率', val: `${flatRatio}% Flat`, col: '#f59e0b' }
    ];
    const bw = 258, bh = 96, gap = 20;
    boxes.forEach((b, idx) => {
      const bx = 54 + idx * (bw + gap);
      const by = 140;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText(b.lbl, bx + 16, by + 30);

      ctx.fillStyle = b.col;
      ctx.font = 'bold 25px "JetBrains Mono", monospace';
      ctx.fillText(b.val, bx + 16, by + 70);
    });

    // Mini Dual-Line Chart Box
    const cx = 54, cy = 258, cw = W - 108, ch = 285;
    ctx.fillStyle = 'rgba(11, 17, 29, 0.8)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.beginPath();
    ctx.roundRect(cx, cy, cw, ch, 14);
    ctx.fill();
    ctx.stroke();

    const vals = [];
    data.forEach(d => vals.push(d.equity, d.principal));
    let minV = Math.min(...vals), maxV = Math.max(...vals);
    if (minV === maxV) { minV *= 0.9; maxV *= 1.15; }
    else { const sp = maxV - minV; minV -= sp * 0.1; maxV += sp * 0.12; }

    const pL = cx + 74, pR = cx + cw - 28, pT = cy + 28, pB = cy + ch - 30;
    const xOf = i => data.length === 1 ? (pL + pR) / 2 : pL + (i / (data.length - 1)) * (pR - pL);
    const yOf = v => pB - ((v - minV) / (maxV - minV)) * (pB - pT);

    // Grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.fillStyle = '#64748b';
    ctx.font = '13px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    for (let s = 0; s <= 3; s++) {
      const v = minV + (s / 3) * (maxV - minV);
      const y = yOf(v);
      ctx.beginPath(); ctx.moveTo(pL, y); ctx.lineTo(pR, y); ctx.stroke();
      ctx.fillText('$' + v.toFixed(0), pL - 10, y + 4);
    }
    ctx.textAlign = 'left';

    // Principal dashed step
    ctx.save();
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    if (data.length === 1) {
      ctx.moveTo(pL + 20, yOf(data[0].principal));
      ctx.lineTo(pR - 20, yOf(data[0].principal));
    } else {
      data.forEach((d, i) => {
        const x = xOf(i), y = yOf(d.principal);
        if (i === 0) ctx.moveTo(x, y);
        else { ctx.lineTo(x, yOf(data[i - 1].principal)); ctx.lineTo(x, y); }
      });
    }
    ctx.stroke();
    ctx.restore();

    // Solid equity curve
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    data.forEach((d, i) => {
      const x = xOf(i), y = yOf(d.equity);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(xOf(data.length - 1), yOf(latest.equity), 6, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();

    // Legend inside chart
    ctx.font = '13px Inter, sans-serif';
    ctx.fillStyle = '#10b981';
    ctx.fillText('● Total Equity (总资产)', pL + 10, pT + 8);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('--- Cumulative Principal (累计本金阶梯)', pL + 190, pT + 8);

    // Note & Footer
    const note = (state.lang === 'zh' ? latest.note_zh : latest.note_en).slice(0, 88);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '17px Inter, sans-serif';
    ctx.fillText(`Log: ${note}`, 54, 582);

    ctx.fillStyle = '#64748b';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText('Open-Source Live Ledger: github.com/Constantine1916/1k-to-100k-lab', 54, 624);

    updateTweetTemplate();
  }

  function updateTweetTemplate() {
    const latest = state.series[state.series.length - 1];
    const flatRatio = Math.round((state.series.filter(s => s.status === 'flat').length / state.series.length) * 100);
    let text = '';
    if (state.tweetLang === 'zh') {
      text = `【$1,000 → $100,000 实盘成长挑战 | Day ${latest.day}】\n\n` +
        `💰 当前总资产: ${fmtUSD(latest.equity)} (累计本金 ${fmtUSD(latest.principal)})\n` +
        `📈 纯交易单位净值: ${latest.nav.toFixed(4)} (${fmtPct(latest.twrPct)})\n` +
        `🛡️ 空仓忍耐率: ${flatRatio}% | 状态: ${latest.position_zh}\n\n` +
        `📝 今日复盘: ${latest.note_zh}\n\n` +
        `知行合一，开源实盘看板 👉 https://constantine1916.github.io/1k-to-100k-lab/\n` +
        `#TradingJournal #1Kto100K #QuantDiscipline`;
    } else if (state.tweetLang === 'en') {
      text = `[$1,000 → $100,000 Transparent Trading Lab | Day ${latest.day}]\n\n` +
        `💰 Total Equity: ${fmtUSD(latest.equity)} (Principal: ${fmtUSD(latest.principal)})\n` +
        `📈 Unit NAV (TWR): ${latest.nav.toFixed(4)} (${fmtPct(latest.twrPct)})\n` +
        `🛡️ Patience Index: ${flatRatio}% Flat | Pos: ${latest.position_en}\n\n` +
        `📝 Note: ${latest.note_en}\n\n` +
        `Unity of knowledge and action. Live ledger 👉 https://constantine1916.github.io/1k-to-100k-lab/\n` +
        `#1Kto100K #TradingDiscipline #BuildInPublic`;
    } else {
      text = `[$1K → $100K Equity Lab | Day ${latest.day}]\n` +
        `💰 Equity: ${fmtUSD(latest.equity)} | Principal: ${fmtUSD(latest.principal)}\n` +
        `📈 Unit NAV (TWR): ${latest.nav.toFixed(4)} (${fmtPct(latest.twrPct)}) | Patience: ${flatRatio}% Flat\n\n` +
        `📝 ${latest.note_zh}\n` +
        `📝 ${latest.note_en}\n\n` +
        `Live GitHub Ledger 👉 https://constantine1916.github.io/1k-to-100k-lab/\n` +
        `#1Kto100K #BuildInPublic`;
    }
    document.getElementById('tweetTextarea').value = text;
  }

  async function init() {
    const res = await fetch('./data/ledger.json?t=' + Date.now());
    state.rawLedger = await res.json();

    document.getElementById('langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem('lab_lang', state.lang);
      renderUI();
    });

    document.getElementById('demoToggle').addEventListener('click', () => {
      state.demoMode = !state.demoMode;
      renderUI();
    });

    document.getElementById('demoBackBtn').addEventListener('click', () => {
      state.demoMode = false;
      renderUI();
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.chartMode = btn.dataset.mode;
        renderUI();
      });
    });

    ['calcEquityInput', 'calcRiskInput', 'calcEntryInput', 'calcStopInput', 'calcTargetInput'].forEach(id => {
      document.getElementById(id).addEventListener('input', e => {
        if (id === 'calcEquityInput') e.target.dataset.userEdited = '1';
        updateRiskCalc();
      });
    });

    // Share Card Modal
    const modal = document.getElementById('shareModal');
    document.getElementById('openShareBtn').addEventListener('click', () => {
      modal.classList.add('open');
      renderShareCard();
    });
    document.getElementById('closeModalBtn').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

    document.querySelectorAll('[data-tweet-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tweetLang = btn.getAttribute('data-tweet-lang');
        document.querySelectorAll('[data-tweet-lang]').forEach(b => b.classList.toggle('active', b === btn));
        updateTweetTemplate();
      });
    });

    document.getElementById('downloadCardBtn').addEventListener('click', () => {
      const canvas = document.getElementById('shareCardCanvas');
      const latest = state.series[state.series.length - 1];
      const a = document.createElement('a');
      a.download = `sunaiii-1k-to-100k-day${latest.day}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    });

    document.getElementById('copyTweetBtn').addEventListener('click', async () => {
      const btn = document.getElementById('copyTweetBtn');
      await navigator.clipboard.writeText(document.getElementById('tweetTextarea').value);
      const orig = btn.textContent;
      btn.textContent = I18N[state.lang].copied;
      setTimeout(() => { btn.textContent = orig; }, 1600);
    });

    window.addEventListener('resize', drawMainChart);
    bindChartHover();
    renderUI();
  }

  init();
})();

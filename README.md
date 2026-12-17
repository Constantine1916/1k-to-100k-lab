# 1K → 100K Equity Lab | 从 $1,000 到 $100,000 实盘成长实验室

> **Author**: **Sunaiii** ([𝕏 @sunaiii_lab](https://x.com/sunaiii_lab)) · *AI Agent engineer / AI Agent investor*
> **Motto**: *Unity of knowledge and action*（知行合一 · 截断亏损 · 让时间与纪律复利）
> **Live Interactive Dashboard (双语看板 & X 打卡图导出)**: **[https://constantine1916.github.io/1k-to-100k-lab/](https://constantine1916.github.io/1k-to-100k-lab/)**

![Equity Curve Preview](./assets/equity_preview.svg)

---

## Live Scoreboard / 实时实盘总览 (Updated `2026-12-18`)

| Metric / 指标 | Value / 当前读数 | Note / 口径说明 |
| :--- | :--- | :--- |
| **Current Equity / 当前总资产** | **$1,000.00** | Linear Progress: `1.00%` · Log Compounding: `0.0%` |
| **Cumulative Principal / 累计注入本金** | **$1,000.00** | 初始本金 + 每月工资定投阶梯注入 |
| **Net Alpha / 纯交易与生息净利** | **+$0.00** | `Total Equity - Cumulative Principal` |
| **Unit NAV (TWR) / 真实基金净值** | **`1.0000` (+0.00%)** | 时间加权净值，严格剔除每月工资入金干扰 |
| **Patience Index / 空仓忍耐率** | **`100%` Flat** | 无 `≥ 1 : 2.5` 右侧信号坚决空仓生息，克制频繁开仓欲望 |

---

## Why Dual-Curve? / 为什么要画“总资产 + 累计本金”双曲线？

1. **防手痒心理锚点**：有持仓时跟踪净值波动；空仓等待时吃无风险短债利息，且每月发工资注入本金后总资产稳步上台阶，用可视化正反馈替代盲目频繁交易。
2. **100% 透明防质疑**：实线代表**账户总资产**，虚线阶梯代表**累计注入本金**，同步计算剔除入金影响的**时间加权单位净值（Unit NAV / TWR）**——工资积累与交易 Alpha 一目了然。

---

## Recent Logs / 最近 10 条实盘记录

| Day | Date | Status | Equity | Cash Flow | Daily TWR | Unit NAV | Note |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #1 | `2026-12-18` | 🛡️ Flat (空仓待机 (美元生息)) | **$1,000.00** | Init $1,000 | `+0.00%` | `1.0000` | 挑战正式建档启动：初始本金 $1,000 入账。无 1:2.5 以上右侧信号坚决不开仓，把空仓等待当成核心战斗力。 |

---

## How to Update Daily / 每日 5 秒更新指南

### 方式一：命令行一键记录并推送到 GitHub
```bash
# 1. 空仓待机日（无交易，仅记录总资产微增）
python3 scripts/log.py --equity 1000.12 --status flat --note-zh "无1:2.5右侧信号，空仓吃息" --note-en "No A+ setup, staying flat." --push

# 2. 持仓波动日（记录当日收盘总资产与持仓品种）
python3 scripts/log.py --equity 1045.60 --status holding --pos-zh "PSQ 纳指空单" --pos-en "PSQ Short Nasdaq" --note-zh "右侧破均价线进场，止损已锁死" --push

# 3. 发工资入金日（加上 --deposit 入金金额，自动抬升本金阶梯线且不污染收益率！）
python3 scripts/log.py --equity 2546.00 --deposit 1500 --status flat --note-zh "发工资注入 $1,500，继续耐心等击球区" --note-en "Payday +$1,500 injected!" --push
```

### 方式二：手机端直接编辑 `data/ledger.json`
在 GitHub 网页或手机 App 中向 `data/ledger.json` 的 `records` 数组追加一天记录并 Commit，GitHub Actions 会自动重绘 SVG 预览图并刷新 GitHub Pages 网页看板。

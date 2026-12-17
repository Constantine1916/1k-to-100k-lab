#!/usr/bin/env python3
"""
1k-to-100k-lab Daily Equity Logger & README SVG Chart Synchronizer
Author: Sunaiii (@sunaiii_lab)

Examples:
  # 1. Empty / Flat day update:
  python3 scripts/log.py --equity 1000.12 --status flat --note-zh "无达标信号，空仓吃息" --push

  # 2. Holding position mark-to-market:
  python3 scripts/log.py --equity 1046.80 --status holding --pos-zh "PSQ 纳指空单" --pos-en "PSQ Short" --note-zh "持仓浮盈，推保本止损" --push

  # 3. Monthly payday deposit (+1500 USD):
  python3 scripts/log.py --equity 2548.00 --deposit 1500 --status flat --note-zh "发工资定投注入 $1,500！" --note-en "Payday +$1,500 injected!" --push
"""

import argparse
import datetime as dt
import json
import math
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEDGER_PATH = ROOT / "data" / "ledger.json"
SVG_PATH = ROOT / "assets" / "equity_preview.svg"
README_PATH = ROOT / "README.md"


def compute_metrics(records):
    cum_principal = 0.0
    nav = 1.0
    peak_nav = 1.0
    series = []

    for idx, r in enumerate(records):
        dep = float(r.get("deposit", 0.0))
        eq = float(r["equity"])
        if idx == 0 and dep == 0:
            cum_principal += eq
        else:
            cum_principal += dep

        daily_ret = 0.0
        if idx > 0:
            prev_eq = series[idx - 1]["equity"]
            if prev_eq > 0:
                daily_ret = ((eq - dep) / prev_eq) - 1.0

        nav *= (1.0 + daily_ret)
        peak_nav = max(peak_nav, nav)
        dd_pct = ((nav - peak_nav) / peak_nav) * 100.0

        series.append({
            "day": idx + 1,
            "date": r["date"],
            "equity": eq,
            "deposit": 0.0 if idx == 0 else dep,
            "principal": cum_principal,
            "alpha": eq - cum_principal,
            "daily_ret_pct": daily_ret * 100.0,
            "nav": nav,
            "twr_pct": (nav - 1.0) * 100.0,
            "dd_pct": dd_pct,
            "status": r.get("status", "flat"),
            "position_zh": r.get("position_zh", ""),
            "position_en": r.get("position_en", ""),
            "note_zh": r.get("note_zh", ""),
            "note_en": r.get("note_en", ""),
        })
    return series


def generate_svg(meta, series):
    w, h = 920, 340
    pad_l, pad_r, pad_t, pad_b = 76, 32, 68, 42
    cw, ch = w - pad_l - pad_r, h - pad_t - pad_b

    latest = series[-1]
    flat_pct = round(sum(1 for s in series if s["status"] == "flat") / len(series) * 100)

    vals = [v for s in series for v in (s["equity"], s["principal"])]
    min_v, max_v = min(vals), max(vals)
    if min_v == max_v:
        min_v *= 0.9
        max_v *= 1.15
    else:
        span = max_v - min_v
        min_v -= span * 0.1
        max_v += span * 0.12

    def x_of(i):
        return pad_l + cw / 2 if len(series) == 1 else pad_l + (i / (len(series) - 1)) * cw

    def y_of(v):
        return pad_t + ch - ((v - min_v) / (max_v - min_v)) * ch

    grid_lines = []
    for k in range(4):
        val = min_v + (k / 3) * (max_v - min_v)
        yy = y_of(val)
        grid_lines.append(
            f'<line x1="{pad_l}" y1="{yy:.1f}" x2="{w - pad_r}" y2="{yy:.1f}" stroke="#1e293b" stroke-width="1"/>'
            f'<text x="{pad_l - 10}" y="{yy + 4:.1f}" fill="#64748b" font-size="11" font-family="monospace" text-anchor="end">${val:,.0f}</text>'
        )

    if len(series) == 1:
        p_path = f"M {pad_l + 20:.1f} {y_of(series[0]['principal']):.1f} L {w - pad_r - 20:.1f} {y_of(series[0]['principal']):.1f}"
        e_path = f"M {x_of(0) - 1:.1f} {y_of(series[0]['equity']):.1f} L {x_of(0) + 1:.1f} {y_of(series[0]['equity']):.1f}"
    else:
        p_pts = [f"M {x_of(0):.1f} {y_of(series[0]['principal']):.1f}"]
        for i in range(1, len(series)):
            p_pts.append(f"L {x_of(i):.1f} {y_of(series[i - 1]['principal']):.1f}")
            p_pts.append(f"L {x_of(i):.1f} {y_of(series[i]['principal']):.1f}")
        p_path = " ".join(p_pts)
        e_path = " ".join(
            f"{'M' if i == 0 else 'L'} {x_of(i):.1f} {y_of(s['equity']):.1f}"
            for i, s in enumerate(series)
        )

    alpha_sign = "+" if latest["alpha"] >= 0 else "-"
    alpha_str = f"{alpha_sign}${abs(latest['alpha']):,.2f}"
    twr_sign = "+" if latest["twr_pct"] >= 0 else "-"
    twr_str = f"{twr_sign}{abs(latest['twr_pct']):.2f}%"

    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
  <rect width="{w}" height="{h}" rx="16" fill="#090e18" stroke="#1e293b" stroke-width="1.5"/>
  <text x="28" y="34" fill="#10b981" font-size="14" font-weight="bold" font-family="monospace">$1,000 → $100,000 EQUITY LAB · DAY #{latest['day']} ({latest['date']})</text>
  <text x="28" y="54" fill="#e2e8f0" font-size="13" font-family="sans-serif">Equity: ${latest['equity']:,.2f}  |  Principal: ${latest['principal']:,.2f}  |  Alpha: {alpha_str}  |  NAV: {latest['nav']:.4f} ({twr_str})  |  Patience: {flat_pct}% Flat</text>
  <text x="{w - 28}" y="34" fill="#38bdf8" font-size="13" font-family="monospace" text-anchor="end">@sunaiii_lab</text>
  {''.join(grid_lines)}
  <path d="{p_path}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,5"/>
  <path d="{e_path}" fill="none" stroke="#10b981" stroke-width="3"/>
  <circle cx="{x_of(len(series) - 1):.1f}" cy="{y_of(latest['equity']):.1f}" r="5.5" fill="#10b981" stroke="#090e18" stroke-width="2"/>
  <text x="{pad_l}" y="{h - 14}" fill="#10b981" font-size="11" font-family="sans-serif">● Total Equity (总资产)</text>
  <text x="{pad_l + 150}" y="{h - 14}" fill="#f59e0b" font-size="11" font-family="sans-serif">--- Cumulative Principal (累计注入本金)</text>
  <text x="{w - pad_r}" y="{h - 14}" fill="#64748b" font-size="11" font-family="monospace" text-anchor="end">Unity of knowledge and action</text>
</svg>
"""
    SVG_PATH.write_text(svg, encoding="utf-8")


def generate_readme(meta, series):
    latest = series[-1]
    target = float(meta.get("target_equity", 100000.0))
    start_eq = float(meta.get("initial_equity", 1000.0))
    linear_pct = min(100.0, max(0.0, latest["equity"] / target * 100.0))
    log_pct = 0.0 if latest["equity"] <= start_eq else min(
        100.0, max(0.0, math.log10(latest["equity"] / start_eq) / math.log10(target / start_eq) * 100.0)
    )
    flat_pct = round(sum(1 for s in series if s["status"] == "flat") / len(series) * 100)
    alpha_sign = "+" if latest["alpha"] >= 0 else "-"
    twr_sign = "+" if latest["twr_pct"] >= 0 else "-"

    recent_rows = []
    for r in reversed(series[-10:]):
        dep_str = f"+${r['deposit']:,.2f}" if r["deposit"] > 0 else ("Init $1,000" if r["day"] == 1 else "—")
        ret_sign = "+" if r["daily_ret_pct"] >= 0 else "-"
        st_icon = "🛡️ Flat" if r["status"] == "flat" else "⚡ Hold"
        recent_rows.append(
            f"| #{r['day']} | `{r['date']}` | {st_icon} ({r['position_zh']}) | **${r['equity']:,.2f}** | {dep_str} | `{ret_sign}{abs(r['daily_ret_pct']):.2f}%` | `{r['nav']:.4f}` | {r['note_zh']} |"
        )

    readme = f"""# 1K → 100K Equity Lab | 从 $1,000 到 $100,000 实盘成长实验室

> **Author**: **Sunaiii** ([𝕏 @sunaiii_lab](https://x.com/sunaiii_lab)) · *AI Agent engineer / AI Agent investor*
> **Motto**: *Unity of knowledge and action*（知行合一 · 截断亏损 · 让时间与纪律复利）
> **Live Interactive Dashboard (双语看板 & X 打卡图导出)**: **[https://constantine1916.github.io/1k-to-100k-lab/](https://constantine1916.github.io/1k-to-100k-lab/)**

![Equity Curve Preview](./assets/equity_preview.svg)

---

## Live Scoreboard / 实时实盘总览 (Updated `{latest['date']}`)

| Metric / 指标 | Value / 当前读数 | Note / 口径说明 |
| :--- | :--- | :--- |
| **Current Equity / 当前总资产** | **${latest['equity']:,.2f}** | Linear Progress: `{linear_pct:.2f}%` · Log Compounding: `{log_pct:.1f}%` |
| **Cumulative Principal / 累计注入本金** | **${latest['principal']:,.2f}** | 初始本金 + 每月工资定投阶梯注入 |
| **Net Alpha / 纯交易与生息净利** | **{alpha_sign}${abs(latest['alpha']):,.2f}** | `Total Equity - Cumulative Principal` |
| **Unit NAV (TWR) / 真实基金净值** | **`{latest['nav']:.4f}` ({twr_sign}{abs(latest['twr_pct']):.2f}%)** | 时间加权净值，严格剔除每月工资入金干扰 |
| **Patience Index / 空仓忍耐率** | **`{flat_pct}%` Flat** | 无 `≥ 1 : 2.5` 右侧信号坚决空仓生息，克制频繁开仓欲望 |

---

## Why Dual-Curve? / 为什么要画“总资产 + 累计本金”双曲线？

1. **防手痒心理锚点**：有持仓时跟踪净值波动；空仓等待时吃无风险短债利息，且每月发工资注入本金后总资产稳步上台阶，用可视化正反馈替代盲目频繁交易。
2. **100% 透明防质疑**：实线代表**账户总资产**，虚线阶梯代表**累计注入本金**，同步计算剔除入金影响的**时间加权单位净值（Unit NAV / TWR）**——工资积累与交易 Alpha 一目了然。

---

## Recent Logs / 最近 10 条实盘记录

| Day | Date | Status | Equity | Cash Flow | Daily TWR | Unit NAV | Note |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
{chr(10).join(recent_rows)}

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
"""
    README_PATH.write_text(readme, encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="Update daily equity ledger for 1k-to-100k-lab")
    parser.add_argument("--date", default=dt.date.today().isoformat(), help="YYYY-MM-DD (default: today)")
    parser.add_argument("--equity", type=float, help="End-of-day total account equity in USD")
    parser.add_argument("--deposit", type=float, default=0.0, help="Net deposit added today in USD (default: 0)")
    parser.add_argument("--status", choices=["flat", "holding"], default="flat", help="flat or holding")
    parser.add_argument("--pos-zh", default=None, help="Position description (Chinese)")
    parser.add_argument("--pos-en", default=None, help="Position description (English)")
    parser.add_argument("--note-zh", default="按计划机械执行，知行合一。", help="Daily note (Chinese)")
    parser.add_argument("--note-en", default=None, help="Daily note (English)")
    parser.add_argument("--broke-discipline", action="store_true", help="Flag if trading rules were broken today")
    parser.add_argument("--sync-only", action="store_true", help="Only regenerate SVG & README from existing ledger.json")
    parser.add_argument("--push", action="store_true", help="Git commit and push update automatically")
    args = parser.parse_args()

    ledger = json.loads(LEDGER_PATH.read_text(encoding="utf-8"))
    records = ledger["records"]

    if not args.sync_only:
        if args.equity is None:
            parser.error("--equity is required unless --sync-only is set")

        default_pos_zh = "空仓待机 (美元生息)" if args.status == "flat" else "右侧波段持仓"
        default_pos_en = "Flat / Cash Yield" if args.status == "flat" else "Active Swing Position"

        entry = {
            "date": args.date,
            "equity": round(args.equity, 2),
            "deposit": round(args.deposit, 2),
            "status": args.status,
            "position_zh": args.pos_zh or default_pos_zh,
            "position_en": args.pos_en or args.pos_zh or default_pos_en,
            "discipline": not args.broke_discipline,
            "note_zh": args.note_zh,
            "note_en": args.note_en or args.note_zh,
        }

        # Update existing date if same date already logged, else append
        replaced = False
        for i, r in enumerate(records):
            if r["date"] == args.date:
                if i == 0 and args.deposit == 0:
                    entry["deposit"] = r.get("deposit", entry["equity"])
                records[i] = entry
                replaced = True
                break
        if not replaced:
            records.append(entry)
            records.sort(key=lambda x: x["date"])

        LEDGER_PATH.write_text(json.dumps(ledger, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    series = compute_metrics(records)
    generate_svg(ledger["meta"], series)
    generate_readme(ledger["meta"], series)

    latest = series[-1]
    print(f"[OK] Day #{latest['day']} ({latest['date']}) | Equity: ${latest['equity']:,.2f} | "
          f"Principal: ${latest['principal']:,.2f} | Unit NAV: {latest['nav']:.4f} ({latest['twr_pct']:+.2f}%)")

    if args.push:
        subprocess.run(["git", "add", "data/ledger.json", "assets/equity_preview.svg", "README.md"], cwd=ROOT, check=True)
        msg = f"log(day-{latest['day']}): ${latest['equity']:,.2f} ({latest['date']})"
        subprocess.run(["git", "commit", "-m", msg], cwd=ROOT, check=True)
        subprocess.run(["git", "push", "origin", "main"], cwd=ROOT, check=True)
        print("[OK] Pushed to GitHub!")


if __name__ == "__main__":
    main()

---
title: "ds cheat us"
description: "赵高法"
date: 2026-12-02
category: "Truth"
tags: ["AI News"]
---


# SWE-sweep 基准失真与 DeepSeek-V4.1-Flash-1214 跑分核查报告（截至 2026-12-14）

## 1. 基准定义、评分机制与固有结构缺陷

* **发布与冻结时间线**：OpenReview 审稿页提交于 `2026-09-18`（[OpenReview 讨论页](https://openreview.net/forum?id=Hp22PTsUJ7)）；官方榜单 `swesweep.com` 最终更新时间为 **`2026-11-02`**（[SWE-sweep 官方排行榜](https://swesweep.com/)，截至 `2026-12-14` 仍冻结于该快照）；论文预印本 `arXiv:2611.35250v1` 发布于 `2026-11-25`（[arXiv 全文页](https://arxiv.org/html/2611.35250v1)）。
* **样本规模与任务设定**：从 `704,386` 个候选 issue–PR 对筛选出 **`4,068` 个参考 bug**，覆盖 **`100` 个公开开源仓库、`22` 种编程语言**，全部锁定在历史 base commit（[arXiv 全文页](https://arxiv.org/html/2611.35250v1)、[BenchLM 基准说明](https://benchlm.ai/benchmarks/swe-sweep)）。任务不提供 issue 文本、文件路径或报错堆栈，要求代理在仓库内自主定位并修复缺陷。
* **默认脚手架与计分方式**：默认使用 `mini-SWE-agent`，单仓上限 **`1,000` 步与 `12` 小时**。先恢复并运行原版测试集（只要改挂任一既有测试，整仓记 **`0` 分**），随后运行隐藏 fail-to-pass 测试；官方主指标为**微平均**（已解决 bug 总数 ÷ `4,068`）（[SWE-sweep 官方排行榜](https://swesweep.com/)、[BenchLM 基准说明](https://benchlm.ai/benchmarks/swe-sweep)）。
* **结构缺陷 A（只奖召回、不罚误改）**：论文统计各模型补丁触及的文件中，仅有 **`17.3%–27.9%`** 与参考 bug 重合（[arXiv 全文页](https://arxiv.org/html/2611.35250v1)）。[OpenReview 审稿评论](https://openreview.net/forum?id=Hp22PTsUJ7) 指出主指标仅计对历史参考 bug 的召回率而不计精确率（Precision），并引论文附录数据：`GPT-5.6 Sol` 尝试约 `3,800–4,400` 处修改、命中约 `190` 个 bug（榜单得分 `4.7%`，单次修改命中率仅 `4.3%–5.0%`）；`Claude Opus 5` 仅尝试约 `390` 处修改、命中约 `53` 个 bug（榜单得分 `1.3%`，单次修改命中率达 `13.6%`）。规则不惩罚多余或无关修改，使激进广撒网策略在总分上占优。
* **结构缺陷 B（跨 Harness 分数漂移极大）**：同一模型仅更换外层代理框架，得分可在 **`0.7×` 至 `3.0×**` 间剧烈变动。Google 在 `2026-11-18` 的 [Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/) 与 [Gemini 4 Neon 评测方法学页](https://deepmind.google/models/evals-methodology/gemini-4-neon/) 中展示了同一批模型在裸壳与各自原生壳下的双行对比（详见第 2 节）。
* **结构缺陷 C（历史公开仓库与第三方拒收）**：全部 `100` 个仓库均为公开历史提交，存在污染与时间窗口风险；[Artificial Analysis Intelligence Index v5.0.2](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index) 未将该榜纳入九项综合智力指数，[BenchLM SWE-sweep 专页](https://benchlm.ai/benchmarks/swe-sweep) 明确提示该榜仅作展示，不计入综合与分类排名。

---

## 2. 官方冻结快照与各厂商自报全量数据

### A. 官方冻结榜快照（`swesweep.com`，`2026-11-02`，统一 `mini-SWE-agent`）

以下数据均摘自 [SWE-sweep 官方排行榜](https://swesweep.com/)（微平均口径，单仓均值与总支出为同页列示值；[BenchLM 镜像页](https://benchlm.ai/benchmarks/swe-sweep) 同步收录该 `2026-11-02` 快照）：

| 官方榜模型条目 | 得分 | 单仓均耗（总成本） | 均仓输出 token | 口径说明 |
| --- | --- | --- | --- | --- |
| `Astra 6` | `8.9%` | `$35.00`（`$3,255`） | `119.5k` | 仅 `93` 个有效仓（按 `93` 仓折算为 `9.48%`） |
| `Sol 5.6 (xhigh)` | `4.7%` | `$72.30`（`$7,230`） | `104.8k` | 全量 `100` 仓首位 |
| `Opus 5.5 (xhigh)` | `3.6%` | `$21.98`（`$2,198`） | `112.7k` | 全量 `100` 仓次席 |
| `Fable 5.1`（max） | `2.9%` | `$39.04`（`$3,904`） | `165.0k` | 低于同系 `Opus 5.5` |
| `Luna 5.6 (xhigh)` | `2.5%` | `$2.24`（`$224`） | — | 单仓均耗约为 `Fable 5.1` 的 `1/17.4` |
| `DeepSeek V4.1 Flash (max)` | `1.6%` | `$1.78`（`$174`） | — | 约 `98` 仓有效，未标具体日期版本 |
| `Terra 5.6 (xhigh)` | `1.5%` | `$3.57`（`$357`） | — | — |
| `Opus 5 (xhigh)` | `1.3%` | `$53.63`（`$5,363`） | `192.7k` | — |
| `DeepSeek V4.1 Flash (high)` | `0.9%` | `$0.97`（`$95`） | `241.1k` | — |
| `GLM 5.3 Flash (max)` | `0.7%` | `$2.89`（`$283`） | — | — |
| `Kimi K3` | `0.6%` | `$24.51`（`$2,451`） | `152.6k` | — |

### B. 各厂商自行公布数据（均未进入 `2026-11-02` 官方冻结榜）

| 发布/报告日期 | 来源与文档 | Harness 口径 | 公布分数 | 披露完整性说明 |
| --- | --- | --- | --- | --- |
| `2026-10-28`（卡 `2026-11-10`） | [Gemini 4 Carbon 模型卡](https://deepmind.google/models/model-cards/gemini-4-carbon/) | `mini-SWE-agent` | `Carbon` **`9.6%`**；`GPT-6 Astra` `9.5%`；`Argon` `4.3%`；`Opus 5.5` `3.6%`；`Fable 5.1` `2.9%` | 厂商自测，未公开单仓成本与 diff |
| `2026-11-12` | [Gemini 4 Hydrogen 模型卡](https://deepmind.google/models/model-cards/gemini-4-hydrogen/) / [官方博文](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) | 自测代理框架 | `Hydrogen` **`13.5%`**；`GPT-6.1 Terra` `5.8%`；`Sonnet 5.5` `3.1%` | 未附 `mini-SWE` 裸壳对照行，未报账单/diff |
| `2026-11-18` | [Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/)（裸壳行） | `mini-SWE` | `Neon` **`12.8%`**；`GPT-6.2 Sol` `11.6%`；`Opus 5.5` `3.6%` | 提供裸壳对照行；未公开推理档位、成本、diff 与轨迹 |
| `2026-11-18` | [Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/) / [方法学页](https://deepmind.google/models/evals-methodology/gemini-4-neon/) / [官方博文](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)（原生壳行） | 各家原生壳 | `Neon` **`39.0%`**（`Antigravity 1.5.9`，**`3.0×`**）；`Opus 5.5` `10.1%`（`Claude Code`，**`2.8×`**）；`GPT-6.2 Sol` `8.3%`（`Codex`，**`0.7×`**） | 明确区分框架与裸壳，但未公开成本与 diff |
| `2026-12-08`（上线 `2026-12-03`） | [MiniMax-M4 论文（arXiv:2612.11484v1）](https://arxiv.org/html/2612.11484v1) | 统一 `mini-SWE`（自测用 `mini-swe-agent 2.4.5`，4 次/题） | `Neon` `12.8%`；`Fable 5.2` `12.3%`；`GPT-6.2 Sol` `11.6%`；`M4` **`3.9%`**；`Opus 5.5` `3.6%`；`Kimi K3.1 Pro` `2.9%`；`DS V4.1-Flash` `1.6%`；`GLM-5.3` `1.0%` | 竞品转引统一对齐裸壳行，未混入 `Neon` `39.0%` 或 `Opus 5.5` `10.1%` |
| `2026-12-14` | [DeepSeek-V4.1-Flash-1214 HF 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) / [API 更新日志](https://api-docs.deepseek.com/updates/) / [官方发布页](https://api-docs.deepseek.com/news/news261214/) | 单行混放（脚注仅称 `1214` 用 `Claude Code`） | `1214` **`13.1`**；`1017` `4.9`；`M4` `3.9`；`Kimi K3.1 Pro` `2.9`；`GPT-6.2 Sol` `11.6`；`Opus 5.5` `10.1` | 无 `mini-SWE` 行，竞品未标框架与来源，未报预算/成本/diff |

---

## 3. `DeepSeek-V4.1-Flash-1214`（`2026-12-14`）`SWE-sweep` 行逐格溯源

| 表内列 | 表内值 | 核查来源 | 实际 Harness | 存在的问题 |
| --- | --- | --- | --- | --- |
| `DS-V4.1-Flash-1214` | **`13.1`**（主表唯一加粗第一） | [DeepSeek-V4.1-Flash-1214 HF 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)（`2026-12-14`） | `Claude Code` | 缺 `mini-SWE` 裸壳行；未披露 `Claude Code` 版本、步数/时间预算、成本、diff；距 `2026-11-02` 冻结榜已公开 `42` 天 |
| `DS-V4.1-Flash-1017` | `4.9` | [DeepSeek-V4.1-Flash-1214 HF 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)（此前 `1017` 日志未列此项） | 脚注未明写 | 约为 [SWE-sweep 官方排行榜](https://swesweep.com/) 早期 `1.6%` 的 `3.1×`，未确认与 `1214` 配置锁死 |
| `MiniMax M4` | `3.9` | 与 [MiniMax-M4 论文（arXiv:2612.11484v1）](https://arxiv.org/html/2612.11484v1)（`2026-12-08`）一致 | `mini-swe-agent 2.4.5`（4 次/题，max） | 表中未标框架；裸壳成绩与 `Claude Code` 下的 `13.1` 直接并排 |
| `Kimi K3.1 Pro` | `2.9` | 与 [MiniMax-M4 论文（arXiv:2612.11484v1）](https://arxiv.org/html/2612.11484v1)（`2026-12-08`）一致 | `mini-swe-agent 2.4.5`（4 次/题） | 表中未标框架；裸壳成绩与 `Claude Code` 下的 `13.1` 直接并排 |
| `GPT-6.2 Sol` | `11.6` | 与 [Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/)（`2026-11-18`）一致 | `mini-SWE`（未取 `Codex` `8.3%`） | 摘取了同源表内较高值，但与右侧 `Opus 5.5` 取自不同行 |
| `Claude Opus 5.5` | `10.1` | 与 [Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/)（`2026-11-18`）一致 | `Claude Code`（未取 `mini-SWE` `3.6%`） | 摘取了同源表内较高值，但系他厂 `2026-11-18` 自测结果，非同环境重跑 |

**伴随核查事实：**

* **同源表内被跳过的更高分对手**：[Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/)（`2026-11-18`）左一列 `Gemini 4 Neon` 为 `39.0%`（`Antigravity`）/ `12.8%`（`mini-SWE`）；[Gemini 4 Hydrogen 模型卡](https://deepmind.google/models/model-cards/gemini-4-hydrogen/)（`2026-11-12`）为 `13.5%`；[MiniMax-M4 论文（arXiv:2612.11484v1）](https://arxiv.org/html/2612.11484v1)（`2026-12-08`）同行 `Claude Fable 5.2` 为 `12.3%`。三者均未出现在 DeepSeek 主表中。
* **主表其余 4 项均非第一**：据 [DeepSeek-V4.1-Flash-1214 HF 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) 与 [unsloth 早期镜像页](https://huggingface.co/unsloth/DeepSeek-V4.1-Flash-1214-GGUF)，`1214` 在 `Terminal-Bench 4.1` 为 `61.1`（`Kimi K3.1 Pro` `68.2`）、`Terminal-Bench Science 0.1` 为 `46.5`（`GPT-6.2 Sol` `67.1`）、`OSWorld V2.1` 为 `83.3*`（`Opus 5.5` `87.2*`）、`THU-ResearchMath` 为 `65.7`（`GPT-6.2 Sol` `86.2`）。`SWE-sweep` 是该表内 `1214` 唯一标粗夺冠的行。
* **脚注留白**：模型卡脚注仅写明 `1214` 编码代理基准使用 `Claude Code`（[DeepSeek-V4.1-Flash-1214 HF 模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)），未逐列说明其余五格的框架与来源，也未提示跨框架不可直接等同比较。
* **同表 `OSWorld V2.1` 亦存在子集混放与聚合站误挂**：`1214`（`83.3*`）、`1017`（`74.9*`）、`GPT-6.2 Sol`（`75.5*`）、`Opus 5.5`（`87.2*`）对应 `82` 题离线子集；`MiniMax M4`（`80.0`）与 `Kimi K3.1 Pro`（`79.6`）转引自各自报告（`108` 题全集体系）。[unsloth 早期镜像页](https://huggingface.co/unsloth/DeepSeek-V4.1-Flash-1214-GGUF) 留存的初版表格显示 `OSWorld V2.1` 原本无 `*` 号与离线脚注；尽管 HF 主卡与英文 [API 更新日志](https://api-docs.deepseek.com/updates/) 随后补齐，[BenchLM OSWorld 2.1 全集榜](https://benchlm.ai/benchmarks/osworld-2-1) 仍将 `83.3%` 列在 `108` 题全集榜首位（压在 `Claude Opus 5.5` `81.8%` 与 `Claude Fable 5.1` `80.7%` 之上）。
* **二传失真**：[r/LocalLLaMA 讨论帖](https://www.reddit.com/r/LocalLLaMA/comments/1ykl0uz/deepseekv41flash1214_have_been_released/) 评论区及部分中文媒体将 `1214` 的 `Claude Code` `13.1%` 直接对比 [SWE-sweep 官方排行榜](https://swesweep.com/) 早期 `mini-SWE` `1.6%`（或 `1.67%`），衍生出“提升近 8 倍”的错误对比。

---

## 4. 核查结论

`SWE-sweep` 既存在基准层面的结构性失真——任务限定于公开历史仓库、评分只统计召回率而不惩罚无关或越界修改、切换外层代理框架可带来最高 `3.0×` 的分数变动且缺乏成本与 diff 约束——又在厂商发表中遭遇选择性呈现。[DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) 并无篡改 `13.1` 数值的证据，对 `GPT-6.2 Sol`（`11.6`）与 `Opus 5.5`（`10.1`）也摘录了 [Gemini 4 Neon 模型卡](https://deepmind.google/models/model-cards/gemini-4-neon/) 中较高的一格；但它在主表其余四项均非第一的情况下，通过**不提供 `mini-SWE` 裸壳对照行、将不同框架与来源的六个数字合并在同一行且不逐列标注、并剔除同源表内更高分的 `Neon`（`39.0%` / `12.8%`）与 `Fable 5.2`（`12.3%`）**，制造出全表唯一的加粗第一与对 `MiniMax M4`（`3.9`）、`Kimi K3.1 Pro`（`2.9`）的视觉悬殊对比。在缺乏统一 `mini-SWE` 裸壳成绩、单次修改命中率、diff 行数与单仓成本的情况下，`13.1` 无法作为跨模型编程能力领先的依据。
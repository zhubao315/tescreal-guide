---
type: concept
status: reviewed
confidence: medium
updated_at: 2026-12-22
sources:
  - "Bostrom, N. (2014). Superintelligence: Paths, Dangers, Strategies. Oxford University Press."
  - "Christiano, P. et al. (2017). Deep reinforcement learning from human preferences. NeurIPS."
  - "Bai, Y. et al. (2022). Constitutional AI: Harmlessness from AI Feedback. arXiv:2212.08073."
  - "European Union. Regulation (EU) 2024/1689 (AI Act)."
  - "California. SB 53, Transparency in Frontier Artificial Intelligence Act (2025)."
counterarguments:
  - "批评者认为 'alignment' 框架把政治与治理问题技术化：真正的问题是'谁的价值'与权力分配。"
  - "另一派认为对齐是工程问题、可通过规模化评估解决；该分歧至今未决。"
---

# AI 对齐 (AI Alignment)

## 概述

**AI 对齐**指让 AI 系统的行为与人类意图、价值或规范保持一致的研究与实践。在 TESCREAL 图谱中，它连接奇点主义（超级智能）、理性主义（认知工具）与有效利他主义（存在性风险）。

## 核心区分

| 概念 | 含义 |
|:---|:---|
| **能力 (capability)** | 模型能做到什么 |
| **对齐 (alignment)** | 模型是否按设计者/使用者的意图行事 |
| **可控性 (controllability)** | 人类能否监督、中断或纠正系统 |
| **治理 (governance)** | 谁制定规则、如何问责 |

四者不能互相替代：一个能力很强的模型可能对齐很差；一个对齐良好的模型也可能被用于有害目的。

## 主要技术路线

1. **基于人类反馈的强化学习（RLHF）**：用人类偏好训练奖励模型，再优化策略（Christiano 等，2017）。
2. **宪法式 AI（Constitutional AI）**：用原则清单让模型自我批评与修正（Bai 等，2022）。
3. **可扩展监督（scalable oversight）**：辩论、评判、任务分解，用于人类难以直接评估的输出。
4. **可解释性与评估（interpretability & evals）**：内部特征分析、危险能力测试、红队测试。
5. **治理与合规**：欧盟《AI 法案》与加州 SB 53 把透明度、事件报告等写入法律，但技术对齐并不等于合规。

## 主要分歧（争议中）

- **难度之争**：一派认为对齐是可解决的工程问题；另一派（如 Bostrom 2014 之后的存在性风险论证）认为超级智能的对齐问题可能极难，且失败是不可逆的。
- **框架之争**：批评者指出 "alignment" 预设了一个统一的 "人类价值"，而现实中价值冲突与权力不对称才是核心；因此需要与民主治理、分配正义一起讨论。
- **证据状态**：现有对齐技术（RLHF 等）在大型模型上有效，但"能否对齐超级智能"是**未决问题**，不属于已验证事实。

## 本站标注

- 已验证：技术方法与法规文本存在，可在公开文献中核对。
- 争议中：对齐的难度、正确框架、以及是否应由私人公司主导。
- 未验证：任何关于 "已实现超级智能对齐" 的断言。

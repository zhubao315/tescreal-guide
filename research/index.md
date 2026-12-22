---
title: 研究文献库
nav_active: research
type: report
status: reviewed
confidence: medium
updated_at: 2026-12-22
sources:
  - "MIT FutureTech (2026-12-17). December 2026 systematic update of the AI Risk Repository. https://airisk.mit.edu/blog/december-2026-update-ai-risk-repository"
  - "Geiger, S. (2026). Tech oligarchs' obsession with pronatalism and fertility markets. Science as Culture. https://doi.org/10.1080/09505431.2026.2639478"
  - "Future of Life Institute (2025-10). Superintelligence Statement. https://superintelligence-statement.org/"
  - "European Union. Regulation (EU) 2024/1689 (AI Act)."
  - "California. SB 53, Transparency in Frontier Artificial Intelligence Act (2025-09-29)."
  - "Gebru, T. & Torres, É. (2024). The TESCREAL bundle. First Monday."
counterarguments:
  - "TESCREAL 被批评为过宽的打包叙事；本页的证据规则正是对该批评的回应。"
  - "MIT AI Risk Repository 的数字由其团队自行发布，本站未独立复算。"
---

# 研究文献库 · Research Library

> 本页是**研究索引与短评**，不是完整专题长文。每个专题给出：研究问题、已核验资料、尚未解决。标注「长文待写」的专题只有索引，不假装已完成。

## 证据标准

| 等级 | 名称 | 包含 | 本站 UI 标签 |
|:---:|:---|:---|:---|
| **A** | 一手证据 | 原始论文、法规原文、机构正式文件、本人原文 | `一手文献` |
| **B** | 独立研究 | 同行评审论文、大学/独立机构报告、系统综述 | `同行评审` |
| **C** | 可信报道 | 调查报道、深度分析、百科（仅入口） | `二手评论` |
| **D** | 解释与预测 | 作者分析、情景预测、尚未验证的解释 | `待核实` |

**关系不等于归属。** 记录某人"投资了某公司"只说明投资关系；"参加某会议"不说明成员身份；"被研究者归为 TESCREAL 相关"必须标为学术解释，而不是本人认同。

---

<a id="agi"></a>
## AGI 与超级智能

**研究问题**
- "AGI"有没有可操作的定义？能力基准与"通用性"如何区分？
- 自我改进（递归改进）是工程事实、研究路线，还是叙事？
- 对齐失败与治理失败是两类不同风险，如何分开评估？

**已核验资料**
- 2025-10：Future of Life Institute 发起《Superintelligence Statement》，呼吁禁止开发超级智能（机构声明，A）。
- 2026-12-17：MIT AI Risk Repository 系统更新，新增 53 份文献框架、1,842 项风险记录，累计 127 份文献、3,400 项风险；本次首次使用 LLM 辅助筛选与编码，代码与提示词公开（机构文档，A/B）。
- Bostrom《Superintelligence》（2014）与 Good 的"智能爆炸"（1965）是概念史的一手入口（B）。

**尚未解决**
- 超级智能的时间表没有共识；任何具体年份都是预测（D）。
- "对齐"的难度是否随能力增长而上升，仍是开放问题。

<a id="capital"></a>
## 科技寡头与资本

**研究问题**
- 科技企业家与政治家之间的意识形态交集是什么？资金如何塑形研究议题？
- 哪些关系有公开文件（捐赠、投资、任职），哪些只是共同出席或思想相似？

**已核验资料**
- Geiger, S. (2026). *Tech oligarchs' obsession with pronatalism and fertility markets*. Science as Culture（同行评审，B）。文章讨论科技寡头与政客在人口、生育市场议题上的意识形态汇聚。
- 主站数据模型：`data/people.json`、`data/organizations.json`、`data/relationships.json`（每条关系带证据等级与依据类型）。

**尚未解决**
- 具体投资金额：无公开文件时一律标 `unknown`，不猜测。
- "科技寡头"本身是一个描述性标签还是一个协调网络？需要更多一手资助数据。

<a id="pronatalism"></a>
## 生育主义与优生学

**研究问题**
- 人口焦虑如何转化为政策与私人投资？
- 辅助生殖（IVF、胚胎筛查）与 20 世纪优生学的关系，应如何分层断言？

**已核验资料**
- Geiger (2026) 讨论科技精英的生育主义与生育市场（B）。
- Gebru 与 Torres (2024) 主张 TESCREAL 规范框架与英美优生学传统相关（提出方论断，B；被反驳，见 Hughes）。
- 历史事实：20 世纪上半叶优生学在美英等地影响了移民政策与强制绝育（B，科学史共识）。

**尚未解决**
- "谱系相似"是否等于"实质影响"？需要文本、资助与政策证据，而非仅概念对照。
- 胚胎筛查等技术在不同国家的监管差异与长期社会后果，缺乏纵向研究。

<a id="enhancement"></a>
## 人类增强与后人类主义

**研究问题**
- 脑机接口、认知增强与延寿技术目前分别处在什么阶段（实验室、临床、消费产品）？
- 增强技术如何分配？谁被纳入，谁被排除？

**已核验资料**
- 超人类主义术语史（Huxley 1957；More 等 1988 年后的扩展主义文献）（B）。
- 主站与知识库的公开条目（本站综合，D）。

**尚未解决（长文待写）**
- 2026 年的 BCI 监管与临床进展需要逐条核对官方文件；本站未核实，不写具体事件。
- 全脑仿真与数字意识的身份伦理：概念问题多于经验数据。

<a id="governance"></a>
## AI 治理与地缘政治

**研究问题**
- 监管文本与实际执行之间差多远？
- 国家安全、产业竞争力与风险防范如何被同时主张？

**已核验资料**
- 欧盟《AI 法案》GPAI 义务于 2025-08 生效（法规原文，A）。
- 加州 SB 53 于 2025-09-29 签署、2026-01-01 生效（法规原文，A）。
- 2025-10 超级智能声明把"是否造"推向公共辩论（机构声明，A）。

**尚未解决**
- 中国的 AI 治理体系与欧美监管如何对照：需要一手法规文本与执行案例，本站暂未系统整理。
- 联合国框架的实际约束力（待核实）。

<a id="cosmism"></a>
## 宇宙主义与太空文明

**研究问题**
- 俄罗斯宇宙主义（费奥多罗夫、齐奥尔科夫斯基）与现代"太空经济"是同一谱系吗？
- 多星球文明的风险降低效应，能否量化？

**已核验资料**
- 费奥多罗夫（1829–1903）的"共同事业"与齐奥尔科夫斯基的火箭理论（B，思想史）。
- 主站时间线中的 1859–1900s 条目（本站综合，D）。

**尚未解决（长文待写）**
- 2026 年太空基础设施与轨道经济的规模数据：需官方与公司年报，本站未核实。
- "宇宙尺度伦理"是否只是长期主义的延伸，还是有独立的道德论证（未决）。

---

## 2026 年度观察

| 日期 | 事项 | 证据 | 含义 |
|:---|:---|:---:|:---|
| 2025-08 | 欧盟 AI Act GPAI 义务生效 | A | 监管从文本进入合规 |
| 2025-10 | FLI《Superintelligence Statement》 | A | 超级智能进入公共政策辩论 |
| 2026-03 | Geiger 生育主义论文（Science as Culture） | B | TESCREAL 批评延伸到人口政治 |
| 2026-12-17 | MIT AI Risk Repository 更新（53→127 文献，1,842→3,400 风险） | A/B | AI 风险研究形成更大证据库 |

---

## 尚未解决的问题（汇总）

1. TESCREAL 是连贯意识形态还是松散组合？
2. 长期主义能否与"人类存续"脱钩？AI 继任主义是否是它的逻辑延伸？
3. 科技资本的协调程度有多高？
4. 人类增强的长期社会影响是什么？
5. 2025–2026 监管在多大程度上改变实际行为，而非只改变披露？
6. 非英语讨论与英语中心叙事的概念是否等价？

## 方法与更正

- 更新频率：随新一手资料或用户报告更正；每条有 `updated_at` 与来源。
- 更正政策：发现错误时保留更正记录，不静默删除（见 CHANGELOG）。
- 贡献：欢迎 Issue 提交带来源的更正或新文献；不接受无来源的人物指控与资金关系断言。
- 术语口径见 [`knowledge-base/GLOSSARY.md`](../knowledge-base/GLOSSARY.md)（全站唯一）。
- 引用格式见 [`references.bib`](../references.bib)；frontmatter 规范见 [`knowledge-base/SCHEMA.md`](../knowledge-base/SCHEMA.md)。

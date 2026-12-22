# Changelog

本格式遵循 [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)。

本文件于 2026-12-15 随仓库工程基线（P0）建立；不追补历史、不虚构过往，
后续用户可见行为变更在此记录。

## [Unreleased]

## [2.2] - 2026-12-22

### Changed
- **定位升级为 Research Atlas**：首页改版为「技术思想 · 科技网络 · 现实 · 批判」四层研究图谱，视觉系统换装 Midnight `#0B1420` / Slate `#243A55` / Archive Gold `#D2B47A` / Paper `#E9E6DE`；标题改学术衬线，削减霓虹与动效。
- **首屏重构**：英文研究宣言 + 中文定位 + 四层 chips + 研究文献库入口；导航精简为研究型一级入口。
- 知识库统计保持实数口径（13 人物档案 / 5 概念条目 / 1 批判长文）。

### Added
- 首页新板块：研究图谱四层、研究专题六项（AGI/资本/生育主义/增强/治理/宇宙主义）、观点对照（steelman）、What We Don't Know、研究文献库入口。
- `research/index.md`：证据 A–D 标准、六个专题（研究问题/已核验资料/尚未解决）、2026 年度观察、方法与更正政策。
- 已核验资料：MIT AI Risk Repository 2026-12-17 更新（新增 53 份文献、1,842 项风险 → 累计 127 份、3,400 项）；Geiger (2026) 生育主义论文（Science as Culture）。
- `data/`：人物/组织/关系数据集 + Schema + CI 校验（关系必须带 `association_basis` 与 `evidence_grade`，禁止无来源的金额与归属断言）。
- SEO/工程：canonical、OG/Twitter、JSON-LD、`robots.txt`、`_config.yml`（jekyll-sitemap 自动生成 sitemap）。
- `_layouts/atlas.html`：研究页共享布局——与落地页同一导航、配色（Midnight/Slate/Gold/Paper）与排版；`/research/#agi` 等锚点高亮；Jekyll `defaults` 自动应用于 `research/` 与 `knowledge-base/` 的 Markdown 页面。
- **知识库整簇统一设计**：`knowledge-base/index.html` 按 Research Atlas 规格重写（同一导航/配色/字体，实数统计 7 流派·13 人物·5 概念·1 批判长文）；七个流派详情页注入共享主题层（只改外观与一处自指 logo，不动内容）；修复 `ai-alignment`、`technological-singularity`、`eugenics-connection` 三个知识库死链（补条目）。


## [2.1] - 2026-12-22

### Changed
- **术语校准**：Extropianism 全站统一为「扩展主义」（旧译「反熵主义」弃用），并修正词源表述——extropy 是 entropy 的反义造词，不是 "trans- + entropy"；同步修正 meta description/keywords、知识库 17 个文件。 <!-- terms-ok: documents a corrected/deprecated term -->
- **事实修正**：赫胥黎〈Transhumanism〉为 1957 年《New Bottles for New Wine》（原写 1952《超越极点》）；有效利他主义组织化为 2009 Giving What We Can / 2011 CEA（原误写 2009 CEA）；长期主义代表作改为麦卡斯基尔《What We Owe the Future》(2022)（原误引《有限与无限的游戏》）；宇宙主义补费奥多罗夫源头；库兹韦尔预测标注为 2029（个人预测）。 <!-- terms-ok: documents a corrected/deprecated term -->
- **统计口径**：知识库统计改为实数（13 人物档案 / 5 概念条目 / 1 批判长文），移除未兑现的 "15+/10+/5+" 宣称。
- **人物档案**：修正 Bostrom 条目（博士院校、误列他人著作）与 MacAskill 条目（CEA 年份）；新增 8 篇档案（Huxley、More、Vinge、Kurzweil、Ord、Fedorov、Tsiolkovsky、Torres）。

### Added
- 主站新板块：**方法论元批判**（有效用法 / 需克制之处 / 防阴谋论三道检验 + 反驳方与提出方立场）、**2025–2026 语境更新**（五维对照表、AI 继任主义专题、待人工核实清单）、**来源与证据分级**（四类证据 + 来源列表）。
- 时间线补齐 2023 e/acc 分裂、2025 AI 治理实施（EU AI Act GPAI / 加州 SB 53）、2025-10 Superintelligence Statement、2025–2026 AI successionism 讨论。
- 知识库：`SCHEMA.md`（frontmatter 规范）、5 个概念条目（含 AI 继任主义、优生学联系三层断言拆解、AI 对齐、技术奇点）、`references.bib`。
- 工程：`scripts/check-content.mjs`（零依赖：内部链接、术语黑名单、frontmatter、证据标签、标签配平）与 `.github/workflows/ci.yml`。
- `README.md` 重写：架构树、质量门禁、引用规范、已知限制。

<div align="center">
  <img src="assets/banner.png" alt="TESCREAL Guide · Research Atlas" width="100%">
</div>

<h1 align="center">TESCREAL Guide</h1>
<p align="center"><em>A Research Atlas of Technology, Ideology &amp; Humanity</em></p>
<p align="center">技术思想 · 科技网络 · 人类未来 · 文明治理</p>

<p align="center">
  <a href="https://zhubao315.github.io/tescreal-guide/">在线站点</a> ·
  <a href="https://zhubao315.github.io/tescreal-guide/research/">研究文献库</a> ·
  <a href="https://zhubao315.github.io/tescreal-guide/knowledge-base/">知识库</a> ·
  <a href="https://zhubao315.github.io/tescreal-guide/knowledge-base/GLOSSARY.html">术语表</a>
</p>

<p align="center">
  <a href="https://github.com/zhubao315/tescreal-guide/actions/workflows/ci.yml"><img src="https://github.com/zhubao315/tescreal-guide/actions/workflows/ci.yml/badge.svg" alt="Content checks"></a>
  <a href="https://zhubao315.github.io/tescreal-guide/"><img src="https://img.shields.io/badge/site-GitHub%20Pages-2E7D5B" alt="Site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-D2B47A" alt="License MIT"></a>
  <img src="https://img.shields.io/badge/updated-2026--12--22-243A55" alt="Updated 2026-12-22">
</p>

## 这是什么

TESCREAL 是 Timnit Gebru 与 Émile Torres 提出的缩写，指 **T**ranshumanism、**E**xtropianism、**S**ingularitarianism、**C**osmism、**R**ationalism、**EA**（Effective Altruism）、**L**ongtermism 七种相互交织的技术未来主义思想。

本站不是七字母百科，也不是单向批判网站，而是一个**研究图谱**：帮助读者理解当代 AI 发展背后关于人类、智能、文明与未来的思想，以及这些思想背后的资本、组织与政策网络。

## 研究框架（四层）

| 层 | 名称 | 内容 |
|:---:|:---|:---|
| 01 | **IDEAS** 思想 | 七大思潮的定义、起源、代表文献与内部差异 |
| 02 | **NETWORKS** 网络 | 人物、企业、基金会、大学与政策组织；关系带类型、时间与证据 |
| 03 | **REALITY** 现实 | AGI、脑机接口、延寿、遗传技术、太空与监管文本 |
| 04 | **CRITIQUE** 批判 | 优生学历史、权力集中、分配公平、民主治理，以及对 TESCREAL 框架本身的检验 |

## 快速导航

- **七大思想**：T / E / S / C / R / EA / L
- **研究专题**：AGI 与超级智能 · 科技寡头与资本 · 生育主义与优生学 · 人类增强 · AI 治理 · 宇宙主义与太空文明
- **观点对照**：每个议题的支持与批判都以 steelman 方式呈现
- **What We Don't Know**：尚未解决的问题，单独列出
- **年度更新**：2025–2026 语境、监管进展与已核实资料

## 术语与证据规范

- **唯一术语口径**：[`knowledge-base/GLOSSARY.md`](knowledge-base/GLOSSARY.md)。两个 E 必须区分：**E** = Extropianism，**EA** = Effective Altruism；末字母 **L** = Longtermism。
- **证据分级**：A 一手证据 / B 独立研究 / C 可信报道 / D 解释与预测。未核验内容标为待核实，不写成断言。
- **关系≠归属**：组织任职、投资、合著、共同出席会议都不等于"属于 TESCREAL"。

## 项目结构

```
.
├── index.html                  # 主站（Research Atlas 视觉系统）
├── knowledge-base/
│   ├── index.html              # 知识库索引（同设计系统）
│   ├── GLOSSARY.md             # 术语表（全站唯一口径）
│   ├── SCHEMA.md               # Markdown frontmatter 规范
│   ├── figures/                # 人物档案（13 篇）
│   ├── concepts/               # 概念条目（5 篇）
│   ├── critiques/              # 批判长文
│   └── <movement>/             # 七个流派：index.html + README.md
├── research/
│   └── index.md                # 研究文献库（证据标准、专题索引、年度观察）
├── data/                       # 人物 / 组织 / 关系数据集 + Schema
├── assets/                     # 品牌横幅（banner.svg / banner.png）
├── _layouts/
│   └── atlas.html              # 研究页与知识库共享布局（同导航/配色/排版）
├── scripts/
│   └── check-content.mjs       # 零依赖内容校验（CI 同款）
├── references.bib              # BibTeX 引用库
├── TESCREAL-Research-Report.md # 长文研究报告
├── CHANGELOG.md
└── .github/workflows/ci.yml     # 推送 / PR 自动跑内容校验
```

## 本地预览

纯静态站点，无构建步骤：

```bash
python3 -m http.server 8000
# 或 npx serve .
```

访问 <http://localhost:8000>。GitHub Pages 上 Markdown 由 Jekyll 渲染。

## 质量门禁

```bash
node scripts/check-content.mjs          # 内部链接、术语、frontmatter、证据标签、标签配平、实体数据
node scripts/check-content.mjs --online # 额外 HEAD 外链（网络受限时只产生警告）
```

CI 在每次 push / PR 上运行离线检查。规则要点：

- 内部链接必须可达（`X.html` 可由 `X.md` 满足，因为 GitHub Pages 通过 Jekyll 渲染 Markdown）；
- 禁用旧译名与已知误引（如「反熵主义」「A = 长期主义」）； <!-- terms-ok: documents deprecated terms -->
- Markdown frontmatter 必须有 `type/status/confidence/updated_at`；
- `data/relationships.json` 的实体引用必须存在，关系必须带 `association_basis` 与 `evidence_grade`。

## 引用

引用条目登记在 [`references.bib`](references.bib)。建议格式：`作者（年份）`，并链接到来源页面。二手综述（如百科）只作检索入口。

## 已知限制

- 2025–2026 的机构立场与资金流向未逐一核实，集中列在首页与研究文献库的「待核实清单」。
- 真机与屏幕阅读器无障碍复核属于人工范围。
- 知识库旧条目仍在逐步迁移到 frontmatter schema（见 [`knowledge-base/SCHEMA.md`](knowledge-base/SCHEMA.md)）。

## 许可证

MIT License。

# TESCREAL 完整指南

> 对 TESCREAL 思想谱系的结构化中文导览：七大流派、内在联系、批判与元批判、2025–2026 语境更新，以及可追溯到来源的知识库。

- **在线站点**：<https://zhubao315.github.io/tescreal-guide/>
- **知识库**：<https://zhubao315.github.io/tescreal-guide/knowledge-base/>
- **最后更新**：2026-12-22

## 这是什么

TESCREAL 是 Timnit Gebru 与 Émile Torres 提出的缩写，指 Transhumanism、Extropianism、Singularitarianism、Cosmism、Rationalism、Effective Altruism、Longtermism 七种相互交织的技术乌托邦思想。本站做三件事：

1. **解释**每个流派的来源、主张与代表文献；
2. **区分**哪些是已验证事实、机构文档、二手评论，哪些只是推测或未核验；
3. **呈现争议**：包括对 TESCREAL 框架本身的元批判，而不是只做单向宣传。

## 术语说明（重要）

- **Extropianism 统一译作「扩展主义」**（旧版本站译「反熵主义」，已弃用）。 <!-- terms-ok: documents a corrected/deprecated term -->
- `extropy` 是 Max More 为 `entropy` 构造的反义词，不是 `trans-` 与 `entropy` 的合成词。中文解释常见「外熵」「逆熵增」等说法，但它们是解释性译法，不是字面定义。
- 详细说明见首页 E 模块与 `knowledge-base/extropianism/README.md`。

## 项目结构

```
.
├── index.html                  # 主站（单文件：样式 + 内容 + 交互）
├── knowledge-base/
│   ├── index.html              # 知识库索引
│   ├── SCHEMA.md               # Markdown frontmatter 规范
│   ├── figures/                # 人物档案（13 篇）
│   ├── concepts/               # 概念条目（5 篇）
│   ├── critiques/              # 批判长文
│   └── <movement>/             # 七个流派：index.html + README.md
├── scripts/
│   └── check-content.mjs       # 零依赖内容校验（CI 同款）
├── research/
│   └── index.md                # 研究文献库（证据标准、专题索引、年度观察）
├── _layouts/
│   └── atlas.html              # 研究页/知识库 Markdown 共享布局（与落地页同导航/配色/排版）
├── data/                       # 人物/组织/关系数据集 + Schema（CI 校验）
├── references.bib              # BibTeX 引用库
├── TESCREAL-Research-Report.md # 长文研究报告
├── CHANGELOG.md
└── .github/workflows/ci.yml     # 推送/PR 自动跑内容校验
```

## 本地预览

纯静态站点，无构建步骤：

```bash
python3 -m http.server 8000
# 或 npx serve .
```

然后访问 <http://localhost:8000>。

## 质量门禁

```bash
node scripts/check-content.mjs          # 离线：内部链接、术语、frontmatter、证据标签、标签配平
node scripts/check-content.mjs --online # 额外 HEAD 外链（网络受限时会有警告，不影响离线结果）
```

CI 在每次 push / PR 上运行离线检查。规则要点：

- 内部链接必须可达（`X.html` 可由 `X.md` 满足，因为 GitHub Pages 通过 Jekyll 渲染 Markdown）；
- 禁用旧译名「反熵主义」与已知误引； <!-- terms-ok: documents a corrected/deprecated term -->
- Markdown frontmatter（若存在）必须有 `type/status/confidence/updated_at`；
- 证据标签只能取 `ev-verified / ev-primary / ev-secondary / ev-unverified`。

## 引用规范

- 引用条目统一登记在 [`references.bib`](references.bib)（BibTeX）。
- 文中引用建议格式：`作者（年份）` 或 `[作者, 年份]`，链接到「来源与证据分级」对应条目。
- 证据分级：**一手文献**（同行评审/原著/法规）> **机构文档** > **二手评论** > **本站综合**。二手综述（如百科）只作检索入口。

## 已知限制

- 2025–2026 的机构立场与资金流向未逐一核实，集中列在首页「待人工核实的事实清单」。
- 真机与屏幕阅读器无障碍复核属于人工范围。
- 知识库的旧条目仍在逐步迁移到 frontmatter schema（见 `knowledge-base/SCHEMA.md`）。

## 许可证

MIT License。

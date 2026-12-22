# 知识库 Schema（Frontmatter 规范）

本文件定义 `knowledge-base/` 下 Markdown 条目的元数据字段。目标：每条断言都能追溯到来源，争议内容不被写成定论。

## 字段定义

```yaml
---
type: concept            # figure | movement | critique | concept | report
status: draft            # draft | reviewed | verified | deprecated
confidence: medium      # high | medium | low
updated_at: 2026-12-22   # YYYY-MM-DD
sources:                 # 每条一个字符串，建议带年份与链接
  - "Gebru, T. & Torres, É. (2024). The TESCREAL bundle. First Monday. https://..."
counterarguments:       # 对本文主要论断的反驳或未决争议（可为空）
  - "Hughes, J. 认为 TESCREAL 打包夸大了各传统的连贯性。"
---
```

## 字段语义

| 字段 | 必填 | 取值 | 含义 |
|:---|:---:|:---|:---|
| `type` | ✅ | `figure` / `movement` / `critique` / `concept` / `report` | 条目类别，决定在索引中的分组 |
| `status` | ✅ | `draft` / `reviewed` / `verified` / `deprecated` | 编写状态；`verified` 仅当主要断言都有一手来源 |
| `confidence` | ✅ | `high` / `medium` / `low` | 对内容准确性的自评；与 `status` 独立 |
| `updated_at` | ✅ | `YYYY-MM-DD` | 内容最后修改日期 |
| `sources` | ✅ | 字符串列表 | 一手文献、机构文档或二手综述；建议标注类型 |
| `counterarguments` | ⬜ | 字符串列表 | 已知反驳、争议或"待核实"事项 |

## 证据分级（与主站一致）

- **一手文献**：同行评审论文、原著、法规原文。
- **机构文档**：官方声明、年报、公开披露。
- **二手评论**：新闻、百科、评论文章（仅作入口，不作最终依据）。
- **本站综合**：编辑性整理，必须标明"分析性"。

## 迁移状态

现有条目正逐步补齐 frontmatter；`scripts/check-content.mjs` 对已有 frontmatter 做字段校验，并检查 `updated_at` 日期格式。未迁移的条目不会被伪造元数据，而是保持原样、列入迁移清单。

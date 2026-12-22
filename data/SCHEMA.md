# Entity Data Schema

`data/` 存放人物、组织与关系的最小可用数据集。原则：**关系不等于归属**，每条关系必须有依据类型与证据等级。

## people.json

```json
{
  "id": "stable-kebab-id",
  "name": "English name",
  "name_zh": "中文名",
  "role": "philosopher | computer scientist | ...",
  "region": "主要活动地区",
  "sources": ["来源字符串（标注等级）"]
}
```

## organizations.json

```json
{
  "id": "stable-kebab-id",
  "name": "English name",
  "name_zh": "中文名",
  "type": "nonprofit | university research institute | ...",
  "founded": 2005,
  "status": "active | closed | unknown",
  "location": "City, Country",
  "sources": ["来源字符串（标注等级）"]
}
```

## relationships.json

```json
{
  "id": "rel-001",
  "from": "<person-or-org id>",
  "relation": "founded | employed_by | board_member | advisor | invested_in | funded_by | collaborated_with | influenced_by | criticized_by | self_identified_as",
  "to": "<person-or-org id>",
  "association_basis": "self_identified | expressed_affinity | organizational | collaboration | researcher_overlap | critic | insufficient",
  "evidence_grade": "A | B | C | D",
  "valid_from": "YYYY | null",
  "valid_to": "YYYY | null",
  "source": "具体来源",
  "note": "边界说明"
}
```

## 硬规则

1. **不得**因为没有公开文件就把金额写成数字；未知一律 `null` 或 "unknown"。
2. `self_identified` 只能用于本人公开表述；研究者归类必须用 `researcher_overlap`。
3. 批判关系用 `critic`，不能用 `influenced_by` 掩盖对立。
4. 所有 id 稳定、唯一；删除实体前必须先处理引用（CI 会拦截悬空引用）。
5. 证据等级：A 一手 / B 独立研究 / C 可信报道 / D 解释或未验证。

校验：`node scripts/check-content.mjs`（在 CI 中运行）。

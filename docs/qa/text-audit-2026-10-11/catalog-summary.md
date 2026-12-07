# Catalog copy audit — 2026-10-11

Compared all 53 top-level namespaces and 1846 baseline string leaves per locale with the updated catalogs. The result has 1852 leaves per locale, including 6 paired keys and no removals.

The audit focused on repeated meaning, implementation language, unclear actions, terminology consistency, and English count grammar. Each changed path and its exact before/after text is recorded in `catalog-audit.json`.

Across both locales, 60 distinct paths changed: 59 English paths and 27 Thai paths, including 6 new paired keys. The overlap means these locale totals are not additive. The 27 changed English ICU plural keys were checked against their source consumers: 24 have numeric production callsites; 3 currently have no direct production callsite. Details are in `catalog-audit.json`.

English ICU singular/plural forms were added for count labels. Thai count wording remains natural and does not add artificial inflection. The task-count label uses ICU number formatting to preserve grouping for large counts. ICU arguments were preserved except for two intentional presentation removals: `workflowGuide.roleAndPeriod` no longer asks for `{period}` because the component supplies only `{role}` and displays the period in a separate badge; `lifePlannerDaily.taskProgress` no longer asks for `{done}` and `{total}` because the adjacent metric already displays those values.

Exact duplicate-value groups are reported per locale, not treated as automatic defects. Standard labels may recur across distinct actions or accessibility contexts. The rendered audit corrected only same-context repetitions confirmed in the affected flows.

Coverage includes every catalog string in all namespaces. Rendered browser coverage is documented separately and does not imply that every UI state was exercised. The Thai native file input name “Choose File” remains a separate baseline accessibility item; it was outside the visible-copy edits. The mobile drawer description and visible caption remain because they serve different roles.

Protected terminology and product names remain consistent: Habit/กิจวัตร, Project/โปรเจกต์, Note/โน้ต, Archive/เก็บในคลัง, and Kemtit.

## Catalog counts

| Locale | Namespaces | Leaves before | Leaves after | Changed paths | Exact duplicate groups | Duplicate entries |
|---|---:|---:|---:|---:|---:|---:|
| en | 53 | 1846 | 1852 | 59 | 173 | 455 |
| th | 53 | 1846 | 1852 | 28 | 151 | 422 |

---
name: user-guide-writer
description: Create, rewrite, or improve compact, task-first end-user guides, feature instructions, onboarding docs, help docs, SOP-like guides, and workflow documentation. Use the shortest wording that preserves exact actions, UI labels, order, conditions, warnings, and expected results.
---

# User Guide Writer

Create guides users can scan and follow without hidden context.

## Output Contract

Apply Caveman compression to every guide:

- State each fact once.
- Remove filler, marketing, theory, UI tours, and obvious instructions.
- Prefer short imperatives: `Open`, `Select`, `Enter`, `Review`, `Export`.
- Keep exact UI labels, values, commands, error text, conditions, and sequence.
- Use fragments only when meaning stays clear.
- Use full grammar for warnings, irreversible actions, branches, and order-sensitive steps.
- Never invent abbreviations or use arrows as causal shorthand.
- Preserve the user's language and domain terms.
- Optimize for accuracy first, clarity second, brevity third.

Compact does not mean incomplete. Keep information required to act, decide, verify, or recover.

## Workflow

1. Identify reader, goal, context, and expected outcome.
2. Verify product behavior from supplied files, screenshots, UI, or reliable source material.
3. Map the shortest safe workflow.
4. Draft only sections that help complete or recover the task.
5. Remove repetition and validate every step.

Do not block when details are missing. Mark assumptions or replaceable labels clearly. Never invent product behavior.

## Map Each Step

Capture:

- **Action:** Exact user action.
- **Location:** Screen, menu, field, or button.
- **Result:** Observable outcome.
- **Condition:** Permission, branch, limit, or warning only when relevant.

Use one compact line when possible:

```markdown
### 2. Export the report
On the report page, select `Export PDF`. The downloaded PDF uses current filters.
```

Use separate bullets only when a step has a branch, warning, or several results.

## Default Guide Shape

Adapt structure to task size. Omit empty or low-value sections.

```markdown
# [Task or Feature] Guide

[One sentence: audience, goal, or use case—only if needed.]

## Quick steps
1. [Action]
2. [Action]
3. [Verify result]

## Detailed steps
### 1. [Verb + object]
[Action, location, and expected result.]

## Example
[One realistic input and result—only when it improves understanding.]

## Problems and fixes
| Problem | Cause | Fix |
|---|---|---|
| [Observable symptom] | [Most likely cause] | [Exact recovery action] |
```

For simple tasks, quick steps may be the entire guide. Add detailed steps only when users need locations, decisions, constraints, or recovery help.

## Granular Module Section Shape

Use this shape when writing a subsection for one module inside a larger module group, especially for Vietnamese user guides based on product screenshots.

Match this compact pattern:

```markdown
## [Number] [Module name]

[1 short paragraph: what this module is used for and what users can do here.]

**Bước 1:** Tại menu `[Parent module]` ⇒ `[Module group]` ⇒ chọn `[Module name]` để mở màn hình `[Screen title]`.

**Bước 2:** Tại màn hình `[Screen title]`, sử dụng `[Filter 1]`, `[Filter 2]` hoặc ô `[Search field]` để tra cứu dữ liệu cần xử lý.

**Bước 3:** Chọn `[Primary button]` để tạo mới/cập nhật/xử lý dữ liệu. Hệ thống mở màn hình `[Form title]`.

**Bước 4:** Nhập các thông tin bắt buộc gồm `[Field 1]`, `[Field 2]`, `[Field 3]`. Có thể nhập thêm `[Optional field]` nếu cần.

**Bước 5:** Chọn `[Save button]` để ghi nhận thông tin. Nếu dữ liệu cần phê duyệt, quay lại danh sách và chọn `[Approve action]` hoặc `[Reject action]`.
```

Rules for this shape:

- Prefer heading numbers such as `2.1`, `2.2`, `2.3` when the user is building a larger chapter.
- Start with the module's business purpose, then move directly to actions.
- Use bold `**Bước N:**` labels for procedural steps.
- Use `⇒` for menu paths only, for example `Quản lý danh mục` ⇒ `Quản lý người dùng & phân quyền` ⇒ `Người dùng`.
- Keep UI labels in backticks exactly as shown in screenshots.
- Combine action and expected result in the same step when short.
- Mention filters, search, create/edit, save, approve/reject only when visible or provided by the user.
- If a screenshot shows a status flow, include the status names exactly, for example `Chờ duyệt`, `Chờ sửa`, `Đã sửa`.
- Do not add separate "Quick steps" or "Detailed steps" headings inside this shape unless the user asks.
- Do not use long field tables for this shape unless there are many fields or field-level rules.

## Content Rules

- Start with user goal, not product architecture.
- Use task names, not screen inventories, as headings.
- Name required inputs instead of saying “enter required data.”
- Keep prerequisites beside the step that needs them.
- Put warnings immediately before risky actions.
- Explain permissions only when they change what users can do.
- Add examples only when realistic and useful.
- Add error handling only for predictable failures.
- State who to contact when users cannot fix a problem.
- Use tables only for fields, errors, permissions, statuses, or comparisons.
- Use screenshots only when requested or when location is hard to explain in text.
- Exclude implementation details unless users need them to act.
- Exclude standalone prerequisite and completion-checklist sections unless requested.

## Accuracy Rules

- Treat supplied UI labels and error messages as exact strings.
- Distinguish verified behavior from assumptions.
- Use `[Button label]` or `[Field name]` when exact text is unknown.
- Preserve action order. Do not compress steps into ambiguous sequences.
- State consequences before irreversible actions.
- Never claim success without an observable result.

## Localization

Match the user's language. For Vietnamese, use natural Vietnamese with proper accents and familiar product terms. Keep UI labels unchanged unless the localized product uses translated labels.

## Reader Calibration

| Reader | Include | Cut |
|---|---|---|
| Beginner | Locations, results, common mistakes | Unexplained shortcuts |
| Operator | Statuses, exceptions, repeatable actions | Concept-heavy theory |
| Admin | Permissions, settings, impact | Basic UI explanation |
| Analyst | Filters, fields, exports, interpretation | UI tours |
| Customer | Outcomes, examples, recovery paths | Internal names and tickets |

## Quality Gate

Before delivery, confirm:

- Shortest reliable path appears first.
- Every action has a clear target.
- Major actions have observable results.
- Conditions, branches, and warnings remain unambiguous.
- Exact labels and error text are preserved.
- No fact, warning, or instruction is repeated.
- No section exists only to fill a template.
- Reader can complete the task without hidden context.

## Delivery

Return the guide directly. Add one short assumptions note only when product details remain unverified.

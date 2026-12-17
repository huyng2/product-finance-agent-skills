---
name: flow-presentation-builder
description: "Defines and produces traceable presentation-ready outputs from approved workflow datasets. Use for output registries, chart/table specifications, conditional publication logic, author-review artifacts, selection overrides, rendering requirements, and data-to-presentation handoffs."
metadata:
  type: specialist
  category: publication
  related-skills:
    - flow-pm
    - flow-process-architect
    - visual-analyzer
    - ux-ui-designer
---

# Flow Presentation Builder

## Overview

This skill owns the boundary between approved workflow datasets and human-facing outputs such as charts, tables, workbooks, slides, dashboards, documents, and PDFs.

It preserves semantic traceability while allowing late presentation filtering, conditional output sets, author-controlled selections, and visual rules. It does not redefine canonical data or invent business logic.

## When to Activate

- Chart-ready or table-ready datasets must be specified.
- A complete output registry is needed.
- Ordinary and conditional publication variants differ.
- Chart and table selections are not identical.
- Human selection or outlier overrides affect presentation.
- An author-facing confirmation artifact must explain processing and evidence.
- A presentation must be rendered and compared with a reference.
- Stable output identity must survive changing titles or numbering.

## Inputs

- Approved output inventory.
- Canonical data contract.
- Workflow/job registry.
- Candidate datasets.
- Author decisions and overrides.
- Conditional publication triggers.
- Visual references and delivery-format constraints.
- Validation requirements.

## Outputs

- Stable presentation/output registry.
- Chart-ready and table-ready data contracts.
- Output applicability matrix.
- Author decision/configuration schema.
- Data-to-visual mapping.
- Author-review artifact.
- Render and export specification.
- Presentation handoff to validation.

## Core Principles

1. One chart, table, visual, page component, or delivery unit equals one output record.
2. Stable identity is section + output ID + processing family, not mutable headline text.
3. Presentation filtering happens after canonical transformations.
4. A chart list and a table list may be separate selections.
5. Candidate generation and published selection remain distinguishable.
6. Every override stores a reason and authority.
7. Conditional outputs keep their own temporal grain.
8. A replacement trigger does not change the underlying dataset grain.
9. Chart-ready units and formatting units are explicit.
10. Narrative and highlighted examples remain author-controlled unless approved otherwise.
11. Every output traces to a source snapshot and workflow job.
12. Visual validation is required after generation.

## The Process

### Phase 1: Confirm the Output Set

1. Start from the authoritative output inventory.
2. Confirm ordinary/core outputs.
3. Confirm conditional/advanced outputs.
4. Confirm carry-over outputs missing from the conditional artifact.
5. Assign stable output IDs.
6. Record applicability and temporal grain.
7. Reconcile counts.

### Phase 2: Define Output Identity

For every output:

- `output_id`;
- section;
- output type;
- processing family;
- applicability;
- reporting grain;
- title template;
- source job;
- presentation consumer;
- author-control status.

Renumbering must not create a new identity when the underlying monthly-core output is unchanged. A different temporal processing family must have a different identity even if the title looks similar.

### Phase 3: Define Presentation-Ready Data

For each output dataset, define:

- categories/labels;
- measures;
- units;
- period fields;
- ordering;
- candidate flag;
- selected flag;
- override reason;
- benchmark/reference rows;
- missing-value display behavior;
- source/job/run IDs.

Do not pass formatted strings where numeric values are required for charting.

### Phase 4: Model Selection

Separate:

```text
eligible universe
→ deterministic candidates
→ author-controlled selection
→ presentation ordering
→ rendered output
```

Record:

- selection method;
- selected entity IDs;
- omitted candidates;
- override reason;
- approving user;
- approval timestamp;
- configuration version.

### Phase 5: Define Conditional Publication

Create an applicability matrix:

| Output | Ordinary period | Quarter-end | Half-year | Year-end | Grain |
|---|---|---|---|---|---|

If it is unknown whether an advanced output replaces or coexists with a core output, keep both output jobs and label the publication trigger `Parked`.

### Phase 6: Create Author-Review Artifacts

Each author-review row should contain:

- section;
- applicability;
- output ID/name;
- content;
- business process;
- exact source/lineage reference;
- open note;
- author confirmation field.

Keep confirmation cells blank until the author responds. Do not pre-fill approval.

### Phase 7: Specify Rendering

Define:

- page/sheet/slide dimensions;
- layout and grouping;
- chart/table type;
- scale and axis rules;
- units and formatting;
- missing/zero display;
- legend and labels;
- conditional panels;
- export format;
- visual reference.

An outlier exclusion that protects chart scale is an author-controlled override unless a deterministic rule has been approved.

### Phase 8: Generate and Inspect

1. Generate the artifact.
2. Validate file/container structure.
3. Check all output records exist.
4. Scan for formula or reference errors.
5. Render representative and boundary pages/sheets/slides.
6. Inspect clipping, overflow, scale, labels, and pagination.
7. Reconcile rendered output with the registry.
8. Hand off to `flow-validation-gate`.

## Output Registry Template

```markdown
| Output ID | Section | Type | Applicability | Grain | Source job | Dataset | Author-controlled | Status |
|---|---|---|---|---|---|---|---|---|
```

## Author-Review Template

```markdown
| Section | Applicability | Output | Content | Business process | Evidence/source path | Notes | Author confirm |
|---|---|---|---|---|---|---|---|
```

## Presentation Contract Template

```markdown
## [Output ID]: [Stable name]
- Applicability:
- Processing family/grain:
- Source job:
- Dataset:
- Categories:
- Measures/units:
- Sort/order:
- Candidate rule:
- Selection rule:
- Override fields:
- Missing/zero display:
- Render requirements:
- Acceptance criteria:
```

## Lazy Hooks

| Need | Existing skill | Boundary |
|---|---|---|
| Visual direction, hierarchy, or design system | `ux-ui-designer` | Only after output semantics are stable |
| Screenshot/render comparison | `visual-analyzer` | During review and validation |
| Sales/editorial copy | `sales-writer` | Only when publication copy is explicitly in scope |

When a hook is activated, explicitly state that `flow-pm` is the caller and results return to `flow-pm`; do not route through `master-pm`.

## Quality Checklist

- [ ] Master output inventory is explicit.
- [ ] Core, conditional, and carry-over outputs are separated.
- [ ] Every output has one stable record.
- [ ] Output identity survives title or numbering changes.
- [ ] Presentation-ready schemas preserve numeric types and units.
- [ ] Candidate and selected states are separate.
- [ ] Overrides include reasons and authority.
- [ ] Temporal grains are not mixed.
- [ ] Author-review fields expose business process and evidence.
- [ ] Confirmation fields are not pre-approved.
- [ ] File/container checks pass.
- [ ] Representative renders were inspected.
- [ ] Registry and final artifact reconcile.

## Anti-Patterns

- Using headline text as the only output ID.
- Assuming chart and table lists must be identical.
- Applying display filters in ingestion.
- Changing data semantics to make a chart easier.
- Publishing a candidate list as final without approval.
- Replacing a monthly output with quarterly data under the same identity.
- Hiding an outlier exclusion.
- Declaring success because the file opens.
- Skipping visual inspection after export.
- Combining multiple outputs into one confirmation record.

## Escalation Rules

Escalate to `flow-pm` when:

- output completeness cannot be reconciled;
- applicability triggers are unresolved;
- a visual override changes business meaning;
- the author selection is missing;
- export limitations affect readability or correctness;
- a final artifact conflicts with the approved dataset.

## Skill Links

- **Called by**: `flow-pm`.
- **Receives from**: `flow-process-architect`.
- **Hands off to**: `flow-validation-gate`.
- **Can lazily consult**: `ux-ui-designer`, `visual-analyzer`, `sales-writer`.
- **Does not own**: canonical data semantics or unapproved business rules.

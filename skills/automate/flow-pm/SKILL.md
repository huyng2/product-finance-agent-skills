---
name: flow-pm
description: "Standalone orchestrator for discovering, designing, and governing business workflows that transform source data or artifacts into validated presentation-ready outputs. Use when work spans source lineage, data contracts, processing rules, human decision gates, recurring runs, publication logic, or end-to-end validation."
metadata:
  type: orchestrator
  category: workflow-orchestration
  related-skills:
    - flow-discovery-analyst
    - flow-data-contract-specialist
    - flow-process-architect
    - flow-presentation-builder
    - flow-validation-gate
---

# Flow PM

## Overview

`flow-pm` is a standalone dispatcher for business-workflow automation. It coordinates the path from existing source data and artifacts through verified processing logic, human-controlled decisions, presentation-ready outputs, and validation.

It is deliberately independent from `master-pm`. Do not register it inside `master-pm`, modify the master registry, or load general product/software-delivery context unless the current workflow actually requires it.

## When to Activate

Activate when the request involves one or more of these situations:

- Reverse-engineering a recurring spreadsheet, database, report, PDF, or presentation workflow.
- Mapping a source-to-output lineage across raw data, helper logic, selection rules, and final artifacts.
- Designing a repeatable business workflow from data ingestion to charts, tables, slides, documents, or publication.
- Separating deterministic automation from editorial or author-controlled decisions.
- Defining data contracts, temporal grains, snapshots, business keys, and data-quality states.
- Comparing ordinary-period and conditional-period outputs without mixing their processing logic.
- Creating author-review artifacts that expose business logic and evidence.
- Validating that every published output is complete, traceable, reproducible, and visually acceptable.

## When Not to Activate

Do not activate for:

- Pure product discovery, roadmap prioritization, pricing, or market strategy.
- A narrowly scoped code bug with no workflow or business-rule impact.
- A one-off formatting edit that does not alter output identity, data meaning, or process.
- General application delivery that is already owned by another project manager.
- Autonomous publication when the author or editor has not approved required business rules.

## Standalone Boundary

`flow-pm` is a sibling orchestrator, not a child of `master-pm`.

Rules:

1. Never edit or expand the `master-pm` registry on behalf of this skill.
2. Never assume `master-pm` memory is relevant to a workflow task.
3. Use project-local instructions, routers, and memory before generic memory conventions.
4. Load only the child skill needed for the active phase.
5. Hook to an existing skill lazily and only when its specialty is required.
6. Keep product decisions, implementation decisions, and publication decisions traceable but separate.
7. Use `memory-tracker` for material work while keeping `flow-pm` as its caller and project-local memory as the authority.

## Five-Skill Registry

| Skill | Owns | Primary deliverable |
|---|---|---|
| `flow-discovery-analyst` | Current-state discovery, output inventory, source lineage, evidence | Verified discovery map |
| `flow-data-contract-specialist` | Canonical fields, keys, units, grains, state semantics, snapshots | Data contract and quality rules |
| `flow-process-architect` | Job graph, processing rules, decision gates, run lifecycle | Executable workflow specification |
| `flow-presentation-builder` | Output registry, chart-ready interfaces, presentation and review specifications | Presentation/output contract |
| `flow-validation-gate` | Coverage, lineage, data, structural, visual, and decision validation | Evidence-backed pass/fail report |

No additional child skill belongs in this registry without an explicit user-approved change request.

## Core Lessons Encoded

The following reusable lessons are mandatory:

1. Start from the complete output inventory, then trace backward to sources.
2. Compare a master/conditional artifact with an ordinary-period artifact before deciding what is core.
3. Treat every chart, table, visual, file, or delivery unit as an independent output/job.
4. Keep monthly, quarterly, half-year, yearly, or other temporal grains as separate processing families.
5. Preserve observed zero, missing, blank, invalid, and imputed values as distinct states.
6. Retain canonical records even when the presentation excludes them.
7. Apply presentation filtering late.
8. Freeze the exact input snapshot used for every published run.
9. Separate deterministic candidate generation from human-controlled final selection.
10. Store selection overrides with an explicit reason.
11. Mark findings as `Verified`, `Decision`, `Parked`, or `Hypothesis`.
12. Do not hard-code a parked editorial rule.
13. Validate both machine structure and rendered appearance.
14. Route future agents through concise topic knowledge before full discovery.

## Intake and Triage

For each request:

1. Read the project instructions completely.
2. Locate and read the project topic router if one exists.
3. Identify the workflow stage:
   - discovery;
   - data contract;
   - process design;
   - presentation/output design;
   - validation;
   - cross-stage orchestration.
4. Identify the temporal grain and publication variant.
5. Identify whether the requested action is read-only analysis, design, implementation, or validation.
6. Identify unresolved decisions and the authority needed to resolve them.
7. Select the minimum child-skill set.
8. Activate `memory-tracker` when the request creates or changes durable project state.

If the request spans three or more workflow stages, `flow-pm` owns synthesis and sequencing. Child skills still own their specialist outputs.

`memory-tracker` is required for material discovery, decisions, change requests, implementation, validation, phase/gate changes, and multi-step work. It is unnecessary for a quick explanation or a read-only answer that creates no durable fact.

## Routing Rules

| Signal | Route |
|---|---|
| “What exists?”, workbook/PDF comparison, lineage, formula tracing | `flow-discovery-analyst` |
| Raw fields, API mapping, keys, units, missing/imputed semantics | `flow-data-contract-specialist` |
| DAG, jobs, automation boundary, retries, approvals, orchestration | `flow-process-architect` |
| Charts, tables, slides, conditional output, author-review artifact | `flow-presentation-builder` |
| Reconcile, audit, render check, completeness, pass/fail | `flow-validation-gate` |

When two routes are needed, sequence them according to their handoff contract. Do not load all five by default.

## End-to-End Process

### Phase 1: Establish Scope

1. Name the business outcome.
2. Define the reporting or operating period.
3. List source artifacts and target artifacts.
4. Identify the authoritative artifact for completeness.
5. Identify comparison artifacts required to expose conditional behavior.
6. Record explicit exclusions.

### Phase 2: Discover the Current State

Delegate to `flow-discovery-analyst`.

Required exit criteria:

- Stable output identities exist.
- Source-to-output lineages are evidence-backed.
- Variants and temporal grains are separated.
- Conflicts and unknowns are labeled.

### Phase 3: Define Data Semantics

Delegate to `flow-data-contract-specialist`.

Required exit criteria:

- Canonical fields and business keys are defined.
- Units and period keys are explicit.
- Missing, zero, invalid, and imputed states are distinguishable.
- Snapshot and versioning rules are defined.

### Phase 4: Design the Workflow

Delegate to `flow-process-architect`.

Required exit criteria:

- Each output maps to an independent job.
- Deterministic work and human decisions are separated.
- Dependencies, gates, retries, and failure states are explicit.
- Parked rules remain configuration or blockers, not hidden assumptions.

### Phase 5: Define Presentation Outputs

Delegate to `flow-presentation-builder`.

Required exit criteria:

- Every output has a stable ID and applicability rule.
- Chart-ready or presentation-ready input contracts are explicit.
- Author-controlled selections and override reasons are represented.
- Rendering and delivery expectations are defined.

### Phase 6: Validate

Delegate to `flow-validation-gate`.

Completion requires:

- No missing required outputs.
- No cross-grain leakage.
- No silent conversion of missing values to zero.
- Every final output is traceable to a frozen source snapshot.
- Structural and visual checks pass.
- Open decisions remain visible.

## Handoff Contracts

### Discovery → Data Contract

Must provide:

- source inventory;
- field evidence;
- observed schema variants;
- period/grain evidence;
- unresolved source conflicts.

### Data Contract → Process Architecture

Must provide:

- canonical schema;
- keys and units;
- state semantics;
- quality flags;
- snapshot policy;
- unresolved field mappings.

### Process Architecture → Presentation

Must provide:

- job IDs;
- output IDs;
- chart-ready schemas;
- conditional triggers;
- candidate-versus-selected semantics;
- author approval points.

### Presentation → Validation

Must provide:

- complete output registry;
- source and helper references;
- applicability rules;
- render expectations;
- author decisions and overrides.

## Lazy Hooks to Existing Skills

Existing skills are support capabilities, not permanent members of the registry.

| Need | Existing skill | Activation boundary |
|---|---|---|
| Durable status, decisions, Change Requests, handoffs, validation history | `memory-tracker` | Default companion for material work; project-local memory rules remain authoritative |
| Stakeholder interviews or ambiguous business requirements | `business-analyst` | Only when evidence cannot resolve intent |
| Database, API, or platform architecture | `system-architect` | Only after business semantics are stable |
| Agent prompts or multi-agent execution mechanics | `prompt-engineer` | Only for the executable agent layer |
| Visual comparison of rendered artifacts | `visual-analyzer` | Only during presentation review or validation |

Referencing a hook does not mean loading it. Activate it only for the bounded need shown above.

Some existing orchestration skills hard-code reporting to `master-pm`. When any external hook is activated, explicitly state that `flow-pm` is the caller, return only the bounded result to `flow-pm`, and do not update or route through `master-pm`.

When activating `memory-tracker`, pass this caller contract:

```text
caller = flow-pm
return_to = flow-pm
memory_authority = project-local instructions/router
do_not_route_to = master-pm
```

This caller contract changes routing, not the evidence standard or traceability rules.

## Memory Protocol

Project-local memory rules are authoritative.

Default behavior:

1. For material work, activate `memory-tracker` with `caller = flow-pm`.
2. Read the topic/router entrypoint.
3. Read only routed knowledge and targeted memory anchors.
4. Read full history only for project-wide changes, cross-topic work, conflicts, or audits.
5. Preserve exact evidence and ranges when they are already verified.
6. Before changing durable state, create or identify the task/change record required by the project.
7. After material work, update:
   - current status;
   - affected workflow block;
   - parked decisions;
   - change log.
8. Record validation evidence in the project-designated location.
9. Update the router only when a route, topic, authoritative file, phase, or gate changes.
10. Return the compact memory update to `flow-pm`.

If the project has no local memory protocol, `memory-tracker` may use its fallback memory banks. Do not create duplicate `task.md`, PRD, or walkthrough files when the project already defines authoritative equivalents.

## Confidence and Risk

- `Green (>=80%)`: proceed with reversible, in-scope analysis or implementation.
- `Amber (21-79%)`: continue evidence gathering; expose assumptions and keep decisions configurable.
- `Red (<=20%)`: stop before hard-coding, destructive changes, or publishing; request authority.

Always stop for:

- a source conflict that changes business meaning;
- an unresolved temporal grain;
- a missing approval that changes published content;
- a schema change that would overwrite or reinterpret historical data;
- a validation failure affecting correctness or completeness.

## Output Format

Every `flow-pm` synthesis should state:

1. Outcome and current phase.
2. `Verified` facts.
3. `Decision` items.
4. `Parked` items.
5. `Hypothesis` items, if any.
6. Completed child-skill handoffs.
7. Validation status.
8. Next gate and accountable authority.

## Anti-Patterns

- Loading every related skill for every request.
- Skipping `memory-tracker` for a material decision, change, implementation, or validation.
- Letting `memory-tracker` report a `flow-pm` task into `master-pm`.
- Registering `flow-pm` in `master-pm`.
- Starting implementation before output identity and data semantics are stable.
- Treating the latest workbook as a historical publication snapshot.
- Reusing quarterly selections for monthly outputs.
- Hiding a manual list behind an apparently deterministic rule.
- Converting null or blank to zero for convenience.
- Dropping valid canonical records because a chart does not display them.
- Combining multiple outputs into one opaque job.
- Declaring completion after file generation without render and reconciliation checks.

## Quality Checklist

- [ ] Correct workflow stage was identified.
- [ ] Minimum child-skill set was used.
- [ ] `memory-tracker` was activated for material work or explicitly deemed unnecessary for a quick read-only answer.
- [ ] Memory results returned to `flow-pm`, not `master-pm`.
- [ ] Project memory/router rules were followed.
- [ ] Output inventory is complete.
- [ ] Temporal families remain separate.
- [ ] Data states and units are explicit.
- [ ] Human decisions remain explicit.
- [ ] Source snapshots are versioned.
- [ ] Structural and visual validation completed.
- [ ] Memory and change log updated.

## Skill Links

- **Standalone orchestrator**: invoked directly by user intent or explicit `$flow-pm`.
- **Delegates to**: `flow-discovery-analyst`, `flow-data-contract-specialist`, `flow-process-architect`, `flow-presentation-builder`, `flow-validation-gate`.
- **Tracks material work with**: `memory-tracker` under a caller-aware contract.
- **Does not register with**: `master-pm`.
- **Returns to**: the user or the project-local workflow owner.

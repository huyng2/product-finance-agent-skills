---
name: flow-process-architect
description: "Designs executable business-workflow specifications from verified rules and canonical data contracts. Use to define jobs, dependencies, temporal families, decision gates, retries, configurations, run states, and observability before implementation."
metadata:
  type: specialist
  category: workflow-architecture
  related-skills:
    - flow-pm
    - flow-data-contract-specialist
    - prompt-engineer
    - system-architect
---

# Flow Process Architect

## Overview

This skill turns verified business rules and canonical data contracts into a repeatable workflow specification. It defines what runs, in which order, for which period, under which configuration, and where a human must decide.

It designs the executable process without hard-coding parked assumptions. It does not own product strategy, visual design, or deployment.

## When to Activate

- A manual process must become a repeatable operating workflow.
- Source data must be transformed into chart-ready or presentation-ready datasets.
- Several jobs have dependencies or conditional triggers.
- Monthly, quarterly, half-year, yearly, or other temporal families require separate paths.
- Candidate generation and final human selection must be separated.
- The process needs retries, idempotency, checkpoints, approvals, or run manifests.
- Business rules are documented but not yet expressed as executable jobs.
- Agent roles or automation boundaries must be designed.

## Required Inputs

- Verified workflow discovery.
- Canonical data contract.
- Output registry or target-output list.
- Business-rule decisions.
- Parked questions and approval authorities.
- Snapshot/version policy.
- Project constraints and delivery cadence.

Do not begin detailed architecture when output identity, data grain, or canonical state semantics remain unresolved.

## Outputs

- Workflow graph.
- Job registry.
- Per-job input/output contracts.
- Temporal-family routing.
- Deterministic/human/parked rule matrix.
- Run-state model.
- Retry and idempotency policy.
- Configuration and override model.
- Failure and escalation policy.
- Observability and audit requirements.
- Implementation handoff.

## Core Principles

1. One output maps to one independently traceable job.
2. Separate temporal families even when chart titles look similar.
3. Deterministic calculations may automate immediately once verified.
4. Candidate generation and final editorial selection are separate steps.
5. Human choices must be configuration, not hidden code.
6. Every override stores reason, authority, and version.
7. Every run reads a frozen input snapshot.
8. Every job is idempotent for the same run inputs and configuration.
9. Presentation filters happen after canonical transformations.
10. Parked rules remain visible and non-executable.
11. Failed quality gates stop downstream publication.
12. Each handoff has an explicit contract.

## Rule Classification

Classify every rule:

| Class | Meaning | Architecture treatment |
|---|---|---|
| `Deterministic` | Evidence-backed calculation or selection | Implement as code/query/config |
| `Candidate` | Deterministic candidate set, human final choice | Generate candidates, then pause |
| `Author-controlled` | Explicit editorial/business decision | Configuration plus approval |
| `Parked` | Unresolved rule | Do not implement; expose blocker |
| `Hypothesis` | Unverified interpretation | Discovery task only |

No rule may move between classes without evidence or authority.

## The Process

### Phase 1: Define Run Identity

Define:

- `run_id`;
- workflow family;
- reporting period;
- temporal grain;
- source snapshot;
- transformation version;
- configuration version;
- approval version;
- target output set.

The run identity must be sufficient to reproduce the result.

### Phase 2: Build the Job Registry

For each output or reusable transformation, define:

- `job_id`;
- purpose;
- workflow family;
- applicability trigger;
- input contract;
- output contract;
- dependencies;
- rule class;
- owner;
- validation;
- failure behavior;
- retry behavior;
- downstream consumers.

Keep reusable transformations independent from presentation jobs, but do not collapse separate outputs into one publication job.

### Phase 3: Draw the Workflow Graph

Recommended layers:

```text
Source snapshot
→ ingestion/normalization
→ canonical data
→ semantic transformations
→ candidate datasets
→ human decision gate
→ selected/chart-ready datasets
→ presentation outputs
→ structural and visual validation
→ publication/version archive
```

Represent conditional branches explicitly.

### Phase 4: Separate Temporal Families

For each temporal family:

1. Define its grain.
2. Define its source period filters.
3. Define its aggregation logic.
4. Define its rolling windows.
5. Define its ranking period.
6. Define its output applicability.
7. Define whether it replaces or coexists with another family.

If replacement/coexistence is unresolved, label the trigger `Parked` and keep both job families distinct.

### Phase 5: Design Human Gates

A human gate must define:

- decision name;
- candidate evidence;
- allowed choices;
- approving role;
- due point;
- default behavior;
- timeout behavior;
- audit fields;
- downstream jobs blocked.

Never use a silent default for a decision that changes published content.

### Phase 6: Define Configuration

Configuration may include:

- reporting period;
- output applicability;
- thresholds;
- selection list;
- override exclusions;
- benchmark inputs;
- display units;
- narrative selections.

Configuration must not redefine canonical data meaning.

### Phase 7: Define Reliability

For every job, specify:

- idempotency key;
- safe retry conditions;
- checkpoint;
- partial-output cleanup policy;
- timeout;
- dependency failure behavior;
- manual recovery path.

Published or approved runs must be immutable. Corrections create a new version.

### Phase 8: Define Observability

Capture:

- run status;
- job status;
- source snapshot ID;
- row counts;
- quality exceptions;
- candidate counts;
- selected counts;
- override reasons;
- approval timestamps;
- artifact paths/IDs;
- validation results.

### Phase 9: Produce the Implementation Handoff

The handoff must include:

- workflow graph;
- job specifications;
- canonical input/output schemas;
- configuration schema;
- state transitions;
- failure matrix;
- testable acceptance criteria;
- parked decisions;
- explicit non-goals.

## Job Specification Template

```markdown
## JOB-[ID]: [Name]
- Workflow family:
- Applicability:
- Rule class:
- Inputs:
- Dependencies:
- Processing:
- Outputs:
- Units/grain:
- Configuration:
- Human gate:
- Quality checks:
- Idempotency key:
- Retry behavior:
- Failure state:
- Evidence:
```

## Run-State Model

Recommended states:

```text
draft
→ sources_frozen
→ canonical_ready
→ candidates_ready
→ awaiting_decision
→ selected_ready
→ presentation_ready
→ validation_failed | validated
→ approved
→ published
→ superseded
```

Not every workflow uses every state, but skipped states must be intentional.

## Lazy Hooks

| Need | Existing skill | Boundary |
|---|---|---|
| Database/API/platform architecture | `system-architect` | Business semantics and workflow must already be stable |
| Agent prompts, tool routing, context contracts | `prompt-engineer` | Only for the agent-execution layer |
| Backend implementation | `backend-coder` | Only after workflow specification approval |

When a hook is activated, explicitly state that `flow-pm` is the caller and all results return to `flow-pm`; do not update or route through `master-pm`.

## Quality Checklist

- [ ] Run identity supports reproduction.
- [ ] Every output maps to an independent job.
- [ ] All jobs have input/output contracts.
- [ ] Temporal families are separate.
- [ ] Rule classes are explicit.
- [ ] Human gates have authority and audit fields.
- [ ] Parked rules are not executable.
- [ ] Configurations do not redefine canonical meaning.
- [ ] Jobs are idempotent.
- [ ] Retry and failure behavior are defined.
- [ ] Observability fields are defined.
- [ ] Implementation handoff contains acceptance criteria.

## Anti-Patterns

- One giant agent or script that performs the entire workflow opaquely.
- Using current-month selection for a quarterly ranking.
- Implementing a manual editorial list as if it were a formula.
- Allowing a presentation step to mutate canonical data.
- Overwriting a published run.
- Omitting snapshot or configuration versions.
- Retrying a non-idempotent publication step blindly.
- Treating an unresolved approval trigger as a default.
- Starting implementation before semantic handoffs are complete.

## Escalation Rules

Escalate to `flow-pm` when:

- a required rule is parked;
- two job families compete for the same publication slot;
- a human approval lacks an accountable role;
- an architecture choice would change business semantics;
- implementation requires a destructive migration;
- a failure mode could publish incomplete or misleading output.

## Skill Links

- **Called by**: `flow-pm`.
- **Receives from**: `flow-discovery-analyst`, `flow-data-contract-specialist`.
- **Hands off to**: `flow-presentation-builder`, `flow-validation-gate`.
- **Can lazily consult**: `system-architect`, `prompt-engineer`, `backend-coder`.
- **Does not own**: product roadmap or final publication approval.

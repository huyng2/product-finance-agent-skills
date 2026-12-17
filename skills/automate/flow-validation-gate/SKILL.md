---
name: flow-validation-gate
description: "Validates business workflows end to end from frozen sources through data states, processing jobs, selections, and rendered outputs. Use before approval or publication to issue an evidence-backed pass, conditional pass, or fail."
metadata:
  type: qa
  category: quality
  related-skills:
    - flow-pm
    - flow-discovery-analyst
    - flow-data-contract-specialist
    - flow-process-architect
    - flow-presentation-builder
---

# Flow Validation Gate

## Overview

This skill is the final assurance gate for business-workflow automation. It validates completeness, lineage, temporal correctness, data-state preservation, rule classification, reproducibility, artifact structure, and rendered presentation.

It does not repair failures silently. It reports evidence, severity, ownership, and the exact gate required for release.

## When to Activate

- A workflow design is ready for approval.
- A generated workbook, report, slide deck, dashboard, or PDF is ready for delivery.
- Source-to-output traceability must be audited.
- Ordinary and conditional output inventories must be reconciled.
- A published result must be reproducible from a frozen snapshot.
- Formula/reference errors, missing outputs, or visual issues must be checked.
- A change request affects business rules, temporal grain, or presentation selection.

## Inputs

- Source snapshot and run manifest.
- Discovery evidence ledger.
- Canonical data contract.
- Workflow/job registry.
- Configuration and approval version.
- Output registry.
- Generated artifacts and renders.
- Parked decisions and accepted limitations.

## Outputs

- Validation report.
- Pass/fail status by gate.
- Defect list with severity and evidence.
- Coverage and reconciliation metrics.
- Accepted limitation list.
- Required remediation owner.
- Release recommendation.

## Status Model

Allowed overall statuses:

| Status | Meaning |
|---|---|
| `PASS` | All required correctness, completeness, traceability, and visual gates pass |
| `CONDITIONAL PASS` | Only explicitly accepted non-blocking limitations remain |
| `FAIL` | Any blocking defect, unresolved semantic conflict, missing approval, or incomplete output remains |

Never use `PASS WITH UNKNOWN`.

## Severity

| Severity | Definition | Release effect |
|---|---|---|
| `P0` | Wrong or destructive publication/data outcome | Block |
| `P1` | Materially incorrect, missing, or misleading output | Block |
| `P2` | Non-blocking usability, layout, or maintainability issue | Fix or explicitly accept |
| `P3` | Cosmetic observation | Record |

Missing authority for a content-changing decision is at least `P1`.

## Validation Gates

### Gate 1: Scope and Inventory

Verify:

- authoritative inventory identified;
- required ordinary outputs present;
- required conditional outputs present when applicable;
- carry-over outputs preserved;
- each output occurs exactly once unless duplication is intentional;
- stable output IDs match the registry.

### Gate 2: Source and Snapshot

Verify:

- source snapshot is frozen;
- source version/hash/ID is recorded;
- reporting period is correct;
- live/backfilled data is not substituted for historical snapshot;
- all required sources are available;
- source conflicts are resolved or blocking.

### Gate 3: Data Contract

Verify:

- business keys are stable;
- period keys and grain are explicit;
- units are correct;
- zero remains distinct from missing;
- imputed values are flagged;
- invalid values do not flow silently;
- canonical records are retained;
- presentation filters occur downstream.

### Gate 4: Processing

Verify:

- every output has a traceable job;
- dependency order is correct;
- formulas/rules match approved decisions;
- temporal families are separated;
- aggregation and rolling windows use the intended grain;
- deterministic and human-controlled rules are separated;
- parked rules are not hard-coded;
- retries and reruns are idempotent.

### Gate 5: Selection and Approval

Verify:

- eligible, candidate, and selected populations are distinguishable;
- manual lists are documented;
- omissions and overrides have reasons;
- approving authority is recorded;
- configuration and approval versions match the run;
- missing author decisions block affected outputs.

### Gate 6: Artifact Structure

Verify:

- file/container integrity;
- expected sheets/pages/slides;
- expected rows/records;
- formulas and references;
- no formula-error tokens;
- artifact metadata/version;
- output registry reconciliation.

### Gate 7: Visual Rendering

Inspect:

- clipping and overflow;
- illegible labels;
- incorrect units or formats;
- broken charts or missing series;
- inappropriate scale;
- legend mismatch;
- conditional panel count;
- pagination and spacing;
- reference-design deviations.

Visual inspection complements structural checks; it does not replace them.

### Gate 8: Reproducibility and Audit

Verify:

- rerun with the same snapshot and configuration produces the same deterministic results;
- human decisions are replayable from stored configuration;
- artifact links/paths are recorded;
- validation evidence is retained;
- superseded versions remain traceable.

### Gate 9: Memory and Handoff

Verify:

- current status updated;
- affected workflow block updated;
- parked items updated;
- change log updated;
- router updated only if route/topic/authority/phase/gate changed;
- next owner and gate are explicit.

## The Process

1. Read project-local validation rules.
2. Confirm the exact run and artifact targets.
3. Build a gate checklist from the contracts.
4. Run machine-readable structural checks.
5. Reconcile inventory and counts.
6. Trace a representative sample and every exception end to end.
7. Render and visually inspect the artifact.
8. Record defects with evidence and severity.
9. Re-run affected gates after remediation.
10. Issue final status.

For high-risk financial, regulatory, or public outputs, sample-based lineage is insufficient when full reconciliation is feasible.

## Validation Report Template

```markdown
# Workflow Validation Report

## Scope
- Run ID:
- Reporting period:
- Workflow family:
- Snapshot:
- Artifact:

## Result
- Overall: PASS | CONDITIONAL PASS | FAIL
- Blocking defects:
- Accepted limitations:

## Gate Results
| Gate | Status | Evidence | Defects |

## Reconciliation
| Expected | Actual | Difference | Status |

## Defects
| ID | Severity | Description | Evidence | Owner | Required action |

## Parked Decisions
- ...

## Release Recommendation
- ...
```

## Pass Criteria

`PASS` requires:

- zero `P0`;
- zero `P1`;
- all required approvals present;
- full required output coverage;
- no cross-grain leakage;
- no silent state coercion;
- no unresolved correctness conflict;
- structural checks pass;
- visual checks pass;
- reproducibility evidence exists;
- memory/handoff is current.

## Conditional Pass Criteria

Use only when:

- remaining items are `P2/P3`;
- the limitation does not alter correctness or completeness;
- the user/owner explicitly accepts it;
- impact and workaround are documented;
- no published meaning changes.

## Lazy Hooks

| Need | Existing skill | Boundary |
|---|---|---|
| Broader software test execution | `qa-engineer` | Only when code/system tests are in scope |
| Production-readiness decision | `quality-gate` | Only for deployment/release beyond artifact validation |
| Screenshot/render comparison | `visual-analyzer` | Only for visual evidence |
| Debugging repeated failures | `troubleshooter` | After the same failure recurs and diagnosis is needed |

When a hook is activated, explicitly state that `flow-pm` is the caller and results return to `flow-pm`; do not update or route through `master-pm`.

## Anti-Patterns

- Passing because the file opens.
- Validating formulas without rendering.
- Rendering without checking source lineage.
- Sampling away a known discrepancy.
- Treating missing approval as a cosmetic issue.
- Accepting a changed temporal grain under the same output.
- Converting a failure into an undocumented limitation.
- Fixing the artifact directly without correcting its workflow source.
- Marking completion before memory and handoff are updated.

## Escalation Rules

Immediately return `FAIL` and escalate to `flow-pm` when:

- published meaning conflicts with source evidence;
- a required output is missing;
- temporal grain is wrong;
- zero/missing/imputed states are collapsed;
- a parked rule is hard-coded;
- an author-controlled selection lacks approval;
- snapshot reproducibility is absent;
- a structural or visual defect makes output misleading.

## Quality Checklist

- [ ] Exact run and artifacts identified.
- [ ] All nine gates evaluated.
- [ ] Inventory counts reconcile.
- [ ] Snapshot and versions are recorded.
- [ ] Temporal grain validated.
- [ ] Data states validated.
- [ ] Human decisions validated.
- [ ] Structural checks completed.
- [ ] Visual checks completed.
- [ ] Defects have severity and evidence.
- [ ] Reproducibility checked.
- [ ] Memory/handoff checked.
- [ ] Final status follows criteria.

## Skill Links

- **Called by**: `flow-pm`.
- **Validates**: all five workflow phases and their handoffs.
- **Returns failures to**: the owning flow child skill through `flow-pm`.
- **Can lazily consult**: `qa-engineer`, `quality-gate`, `visual-analyzer`, `troubleshooter`.
- **Does not own**: silent remediation or release approval without evidence.

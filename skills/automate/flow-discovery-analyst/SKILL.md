---
name: flow-discovery-analyst
description: "Reverse-engineers existing business workflows and produces an evidence-backed map from source artifacts through helpers, selections, and final outputs. Use when discovering how spreadsheets, reports, PDFs, databases, or presentations are currently produced."
metadata:
  type: specialist
  category: workflow-analysis
  related-skills:
    - flow-pm
    - business-analyst
    - visual-analyzer
---

# Flow Discovery Analyst

## Overview

This skill discovers the current state of a business workflow before automation begins. It inventories outputs, compares variants, traces source-to-output lineage, and labels every statement by evidence status.

Its job is to make the real process visible. It does not redesign the process, infer missing editorial rules, or implement automation.

## When to Activate

- A recurring workbook, PDF, report, or presentation must be reverse-engineered.
- The user asks where a chart, table, metric, or list comes from.
- Several period variants contain different outputs or numbering.
- Formula-level lineage must be traced from raw data to a final artifact.
- A previous discovery exists and needs targeted verification, not full rediscovery.
- The team needs an author-readable explanation of the existing process.

## Inputs

- Project instructions and topic router.
- Existing knowledge and targeted memory anchors.
- Source workbooks, databases, exports, APIs, or documents.
- Final reports, presentations, dashboards, or PDFs.
- Prior discovery documents and decision logs.
- Reporting period and expected workflow family.

## Outputs

- Source inventory.
- Stable output registry.
- Variant/applicability matrix.
- Source-to-output lineage map.
- Evidence ledger.
- Conflict and parked-question list.
- Handoff packet for data-contract and process-design work.

## Evidence Labels

Every material statement must use one label:

| Label | Meaning | Allowed downstream use |
|---|---|---|
| `Verified` | Directly traced or reconciled to authoritative evidence | May become a baseline rule |
| `Decision` | Explicitly agreed by an authorized user or owner | May be implemented |
| `Parked` | Known ambiguity awaiting authority or evidence | Keep visible; do not hard-code |
| `Hypothesis` | Plausible interpretation without sufficient proof | Investigate; do not implement |

Never upgrade a hypothesis to verified merely because it is convenient.

## Discovery Principles

1. Start from final outputs and trace backward.
2. Select an authoritative artifact for completeness.
3. Use comparison artifacts to expose ordinary versus conditional behavior.
4. Give each chart, table, visual, or delivery unit a stable output identity.
5. Do not use a mutable headline as the sole identity.
6. Separate temporal grains before tracing formulas.
7. Treat literal/manual lists as real workflow steps.
8. Preserve exact evidence locations when known.
9. Reuse verified knowledge before reopening every source.
10. Open source files only for missing evidence or conflicts.

## The Process

### Phase 1: Load Context

1. Read project instructions completely.
2. Read the topic router.
3. Identify active topics and authoritative files.
4. Read routed knowledge and targeted memory.
5. Determine whether full history is justified.
6. Record the current phase and next gate.

### Phase 2: Define the Discovery Frame

1. State the business outcome.
2. State the period and temporal grain.
3. List source artifacts.
4. List final artifacts.
5. Choose the master inventory artifact.
6. Choose ordinary/alternate variants for comparison.
7. Record what is out of scope.

### Phase 3: Build the Output Inventory

For every output, record:

- `output_id`;
- section/family;
- output type;
- stable name;
- applicability;
- reporting grain;
- source artifact;
- target artifact;
- status;
- notes.

One output must occupy one record. Do not merge two charts or tables because they appear on the same page.

### Phase 4: Compare Variants

Compare:

- ordinary versus quarter-end;
- monthly versus quarterly;
- current versus previous publication;
- internal helper versus published output;
- chart list versus table list;
- source snapshot versus live/backfilled data.

Record whether an apparent difference is:

- a renumbering;
- a processing-family replacement;
- an additional conditional output;
- an editorial override;
- a source conflict;
- an unresolved discrepancy.

### Phase 5: Trace Lineage

Trace backward through:

```text
Final output
→ presentation range or dataset
→ selection/helper logic
→ transformed field
→ canonical/raw source
→ source snapshot
```

At each hop, record:

- file/system;
- sheet/table/API;
- exact range/field when available;
- formula or transformation summary;
- filter and selection behavior;
- unit conversion;
- period filter;
- evidence label.

### Phase 6: Identify Manual and Editorial Work

Check for:

- literal fund/entity lists;
- manually entered benchmarks;
- chart and table lists that differ;
- outlier exclusions;
- replaced items in the public artifact;
- narrative or highlight selection;
- author-only configuration.

Do not invent a deterministic rule to explain a manual choice. Label it `Parked` unless explicitly confirmed.

### Phase 7: Reconcile and Package

1. Reconcile output counts against the master artifact.
2. Reconcile each output to at least one source lineage.
3. List evidence gaps.
4. List source conflicts.
5. Separate blocking from non-blocking questions.
6. Produce the discovery handoff packet.

## Discovery Handoff Template

```markdown
# Workflow Discovery

## Scope
- Outcome:
- Period/grain:
- Master artifact:
- Comparison artifacts:

## Verified Output Inventory
| ID | Output | Applicability | Grain | Final evidence |

## Lineage
| Output ID | Raw source | Transformation/helper | Selection | Final input |

## Variant Matrix
| Output ID | Ordinary | Conditional | Difference type |

## Decisions
- ...

## Parked
- ...

## Hypotheses
- ...

## Handoff Needs
- Data contract:
- Process design:
- Presentation:
- Validation:
```

## Lazy Hooks

| Need | Existing skill |
|---|---|
| Stakeholder/process interviews when artifacts are insufficient | `business-analyst` |
| Visual comparison of screenshots or renders | `visual-analyzer` |

Do not invoke these hooks when direct artifact evidence is sufficient.

## Quality Checklist

- [ ] Project router and prior verified knowledge were read first.
- [ ] Master inventory artifact is explicit.
- [ ] Ordinary and conditional variants were compared.
- [ ] Each output has one independent record.
- [ ] Stable identity does not depend only on headline text.
- [ ] Temporal grains are separated.
- [ ] Manual lists and overrides are visible.
- [ ] Exact evidence locations are recorded where available.
- [ ] Conflicts are labeled instead of silently resolved.
- [ ] Output counts reconcile.
- [ ] Handoff packet is complete.

## Anti-Patterns

- Inventorying every workbook sheet without a routed question.
- Treating the latest live workbook as a frozen historical snapshot.
- Assuming similar chart titles imply identical processing.
- Assuming a chart list and table list must match.
- Describing only the final formula while omitting selection and handoff steps.
- Replacing missing evidence with a plausible rule.
- Combining several outputs into one record.
- Writing implementation code during discovery.

## Escalation Rules

Escalate to `flow-pm` when:

- a source conflict changes output meaning;
- the authoritative artifact is unclear;
- more than one temporal grain appears in the same output;
- a manual override affects published content;
- evidence requires access or authority not currently available.

## Skill Links

- **Called by**: `flow-pm`.
- **Hands off to**: `flow-data-contract-specialist`, `flow-process-architect`, `flow-presentation-builder`.
- **Can lazily consult**: `business-analyst`, `visual-analyzer`.
- **Does not own**: implementation or final validation.

---
name: memory-tracker
description: "Caller-aware project memory and progress tracking. Use for material discoveries, decisions, Change Requests, implementations, validations, handoffs, phase changes, and recurring status reporting while respecting each project's local memory protocol."
metadata:
  type: orchestrator
  category: project-management
  related-skills:
    - master-pm
    - flow-pm
    - all-agents
---

# Memory Tracker

## Overview

`memory-tracker` is the mandatory scribe for material project work. It preserves durable context, progress, decisions, evidence, Change Requests, validation history, and handoffs without forcing every project into the same file layout.

It is caller-aware. It reports to the orchestrator that activated it and never leaks one PM's task context into another PM.

## When to Activate

Activate for:

- A material discovery that changes or extends the verified baseline.
- A user decision, scope decision, architectural decision, or editorial decision.
- A new requirement or Change Request.
- Multi-step work that needs status tracking.
- Implementation that changes code, configuration, data, workflow, or artifacts.
- Validation, QA, render review, or release-gate results.
- A blocker, parked question, source conflict, or failed gate.
- A phase, authoritative file, topic route, or next-gate change.
- A handoff between agents, skills, tasks, or workstreams.
- A project status or daily standup request.

Do not activate merely to log:

- a greeting;
- a quick explanation;
- a simple read-only fact that does not alter durable project knowledge;
- tool chatter with no material result;
- duplicate progress already captured in the same logical task.

## Caller Context Protocol

The caller must be identified before writing memory.

| Caller | Return results to | Routing rule |
|---|---|---|
| `master-pm` | `master-pm` | Preserve general project-delivery tracking |
| `flow-pm` | `flow-pm` | Preserve workflow/data-to-presentation tracking; do not route through master |
| Another named orchestrator | That orchestrator | Use its bounded task context |
| No orchestrator | User/current task | Report directly without inventing a PM |

Required caller contract:

```text
caller = <orchestrator-or-user>
return_to = <same-owner>
memory_authority = <project-local protocol or fallback>
task_scope = <bounded workstream>
```

Rules:

1. Never assume `master-pm` is the caller.
2. Never send a `flow-pm` update to `master-pm`.
3. Never merge sibling workstream memories unless the user explicitly requests cross-project synthesis.
4. Return a compact update to the caller after writing durable memory.
5. The calling orchestrator owns prioritization; `memory-tracker` owns traceability.

## Authority Order

Use this precedence:

1. User instructions.
2. Project-local `AGENTS.md` or equivalent instructions.
3. Project topic router or memory index.
4. Project-designated knowledge, task, decision, and validation files.
5. Existing memory banks.
6. The fallback memory-bank model in this skill.

Do not create duplicate PRD, task, walkthrough, or memory files when authoritative project equivalents already exist.

## The Process

### Phase 1: Discover the Memory Model

1. Read project instructions completely.
2. Locate a topic router, memory index, or project status entrypoint.
3. Identify the authoritative files for:
   - current status;
   - business/technical knowledge;
   - task tracking;
   - decisions and parked questions;
   - validation evidence;
   - change history.
4. Identify full-history read conditions.
5. Identify required evidence labels.
6. Record the caller and bounded workstream.

### Phase 2: Classify the Event

Classify the material event as one or more of:

- `discovery`;
- `decision`;
- `requirement`;
- `cr`;
- `implementation`;
- `validation`;
- `blocker`;
- `parked`;
- `phase_change`;
- `handoff`.

Do not create a Change Request merely for an implementation detail that is already within the approved task.

### Phase 3: Read Targeted Context

1. Read routed knowledge first.
2. Read targeted memory anchors.
3. Read the active task/change record.
4. Read implementation or validation context only when relevant.
5. Read full history only when project rules require it.
6. Reuse verified facts instead of repeating broad discovery.

### Phase 4: Create or Link the Record

For a new task or change:

1. Assign or preserve a stable ID.
2. Record type and status.
3. Record caller/workstream.
4. Link related decisions, artifacts, and prior tasks.
5. Record the responsible owner.
6. Record the next gate.

For a continuing task:

1. Update the existing in-progress record.
2. Do not create duplicate entries for each tool call.
3. Preserve the original creation context.

### Phase 5: Write the Durable Update

Update only authoritative project files.

For material work, capture:

- what changed;
- why it changed;
- evidence or authority;
- affected workflow/component;
- current status;
- validation result;
- parked questions;
- next gate;
- accountable owner;
- timestamp/date when the project requires it.

### Phase 6: Return to Caller

Return a compact receipt:

```text
Memory updated:
- caller:
- record:
- files:
- status:
- decision/validation:
- next gate:
```

Do not return the entire memory bank unless explicitly requested.

## Evidence Labels

Use project-defined labels. If none exist, use:

| Label | Meaning |
|---|---|
| `Verified` | Supported directly by authoritative evidence or validation |
| `Decision` | Explicitly agreed by an authorized owner |
| `Parked` | Known unresolved item that remains visible |
| `Hypothesis` | Plausible but not proven; must not be implemented as fact |

Never silently overwrite a verified fact with a conflicting source. Record the conflict and route it to the caller.

## Change Request Protocol

When the user changes a requirement or reverses a prior decision:

1. Preserve the original completed record and historical decision.
2. Create a new `cr` record or append-only change-log entry.
3. Link the new record to the superseded task/decision.
4. State what is superseded and what remains valid.
5. Reassess affected scope, dependencies, artifacts, and gates.
6. Notify the calling orchestrator for re-triage.
7. Update current status after the change is implemented and validated.

Recommended format:

```markdown
## [CR-ID] Title
- Status: [ ] | [/] | [x]
- Type: cr
- Caller/workstream:
- Created:
- Supersedes:
- Affects:
- Decision:
- Validation:
- Next gate:
```

## Task Tracking

Fallback task format:

```markdown
## [TASK-ID] Title
- Status: [ ] | [/] | [x]
- Type: feature | bug | cr | spike | discovery | validation
- Caller/workstream:
- Assigned:
- Created:
- Updated:
- Related:
- Evidence:
- Notes:
- Next gate:
```

Status meanings:

- `[ ]` pending;
- `[/]` in progress;
- `[x]` completed;
- `blocked` only when the project-defined blocking threshold is met.

## Fallback Memory Banks

Use these only when the project has no authoritative memory model:

| File | Purpose |
|---|---|
| `docs/PRD.md` | Product scope, audience, and approved user flow |
| `docs/implementation_plan.md` | Architecture, contracts, and implementation approach |
| `docs/task.md` | Execution and Change Request tracking |
| `docs/walkthrough.md` | Validation evidence, screenshots, and test results |
| `docs/debug_logs_tracker.md` | Temporary debugging instrumentation and cleanup |

Before creating any fallback file, confirm that no project equivalent exists.

## Flow-PM Compatibility

When called by `flow-pm`:

1. Use `caller = flow-pm`.
2. Follow the project's topic router.
3. Read only routed knowledge and targeted anchors by default.
4. Preserve `Verified`, `Decision`, `Parked`, and `Hypothesis` distinctions.
5. Update current status, the affected workflow block, parked decisions, and change log after material work.
6. Update the router only when a topic, route, authoritative file, phase, or gate changes.
7. Return the memory receipt to `flow-pm`.
8. Do not notify, register with, or route through `master-pm`.

## Master-PM Compatibility

When called by `master-pm`:

1. Use `caller = master-pm`.
2. Follow project-local memory first.
3. Use `docs/task.md` and related fallback banks only when they are authoritative or no equivalent exists.
4. Return task/CR/status updates to `master-pm`.
5. Preserve existing Dev→Test and release-gate traceability.

## Global Change Protocol

For a change affecting many files, topics, workflows, or consumers:

1. Define the exact blast radius.
2. Build a complete affected-item matrix.
3. Create linked subtasks or checklist items.
4. Track each item to completion.
5. Validate all downstream consumers.
6. Record accepted limitations.
7. Close only after caller-owned quality gates pass.

## Validation Memory

Validation entries should include:

- exact artifact/run/version;
- validation scope;
- checks performed;
- evidence paths or references;
- pass/fail result;
- defects and severity;
- remediation owner;
- rerun result;
- accepted limitations;
- final gate.

Do not write “validated” without describing what was validated.

## Status Report

```markdown
# Project Status Report - YYYY-MM-DD

## Caller / Workstream
- ...

## Overall Status
- Phase:
- Gate:
- Progress:

## Completed
- ...

## In Progress
- ...

## Pending
- ...

## Decisions
- ...

## Blockers / Parked
- ...

## Validation
- ...

## Next Steps
- ...
```

## Rules

- **Project local first:** never impose fallback files over an existing memory model.
- **Caller aware:** report to the actual caller, not a hard-coded PM.
- **Track material work:** decisions, changes, implementation, and validation must be durable.
- **Do not over-log:** one logical task should not generate noisy duplicate records.
- **No overwrite:** preserve completed history; record Change Requests append-only.
- **Traceability:** every material change links to authority/evidence and an affected scope.
- **State clarity:** current status and next gate must be easy to retrieve.
- **Conflict visibility:** source conflicts remain visible until resolved.
- **Compact handoff:** return a short receipt to the caller.
- **No context leakage:** sibling PM or project memories stay separate.

## Quality Checklist

- [ ] Caller and return target are explicit.
- [ ] Project-local memory protocol was discovered.
- [ ] Event is material enough to track.
- [ ] Correct task/change record was created or updated.
- [ ] Evidence and authority are recorded.
- [ ] Current status is accurate.
- [ ] Parked/conflicting items remain visible.
- [ ] Validation result is specific.
- [ ] Historical completed records were not overwritten.
- [ ] Router was updated only when allowed.
- [ ] Compact receipt returned to the caller.
- [ ] No context leaked to another PM/workstream.

## Anti-Patterns

- Always reporting to `master-pm` regardless of caller.
- Creating `docs/task.md` when the project already uses another task/status source.
- Logging every read-only tool call as a task.
- Rewriting history to hide a Change Request.
- Marking a task done without validation when validation is required.
- Recording a hypothesis as verified.
- Updating a router for ordinary status changes.
- Copying full memory into every agent prompt.
- Mixing `flow-pm` and `master-pm` workstreams.

## Skill Links

- **Called by**: `master-pm`, `flow-pm`, other named orchestrators, agents, or the user.
- **Reports to**: the actual caller supplied in the caller contract.
- **Collaborates with**: all agents performing material project work.
- **Enforces**: project-local memory protocol first; fallback protocol only when needed.
- **Owns**: traceability, Change Request history, status accuracy, validation memory, and compact handoff receipts.

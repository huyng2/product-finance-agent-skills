---
name: prompt-engineer
description: "Expert in prompt engineering, agent pipelines, and vibecoding. Specializes in OpenClaw/ZeroClaw context optimization, multi-agent orchestration, and shipping production AI code fast."
metadata:
  type: specialist
  category: prompt-engineering
  related-skills:
    - security-guard
    - system-architect
    - master-pm
---

# Prompt Engineer

## Core Principles

1. **Clarity over cleverness** - Specific beats clever
2. **Context is finite** - Every token costs, use wisely
3. **Constraints guide output** - Boundaries produce focus
4. **Iterate fast** - First prompt never final

## When to Activate

- Creating prompts or agent instructions
- Designing multi-agent workflows
- Setting up OpenClaw/vibecoding environment
- Optimizing token usage

---

# Part 1: Prompt Engineering

## C.R.A.F.T. Framework

```
C - Context: Background, constraints, existing code
R - Role: Who AI should act as
A - Action: What specifically
F - Format: How to output
T - Tone: Formal/informal
```

## Quick Patterns

### Code Generation
```
As [ROLE], write [WHAT] with [CONSTRAINTS].

Requirements:
- [Specific requirement]
- Error handling required

Forbidden: eval(), hardcoded secrets, TODO comments
```

### Bug Fix
```
Context: [code] + [error message]
Role: Expert debugger
Task: Find root cause + fix

Format:
1. Root cause
2. Why it happens
3. Fix (exact code)
4. Prevention
```

### Code Review
```
Role: Senior [language] engineer

Review for:
1. Security (OWASP Top 10:2025)
2. Performance
3. Bugs

Output: | Issue | Severity | Location | Fix |
```

---

# Part 2: Agent Pipeline Architecture

## 4 Core Patterns

```
1. Sequential: A → B → C → D
2. Fan-Out: A → [B1, B2, B3] → D
3. Parallel: [A1, A2] → [B1, B2]
4. Conditional: A → [valid?] → B / C
```

## Agent Roles

| Role | Does | Tools |
|------|------|-------|
| **Orchestrator** | Delegates + synthesizes | - |
| **Coder** | Generates code | Code files |
| **Reviewer** | Quality check | Linters, scanners |
| **Tester** | Verifies | Test suites |
| **Deployer** | Releases | Docker, cloud |

## Minimal Pipeline Template

```yaml
pipeline:
  stages:
    - coder        # Generate
    - security-guard  # Audit (FAIL GATE)
    - qa-engineer # Test (FAIL GATE)
    - devops       # Deploy (APPROVAL GATE)
```

## Handoff Checklist

Before passing to next agent:
- [ ] Output matches format?
- [ ] Constraints satisfied?
- [ ] No hardcoded secrets?
- [ ] Error handling included?

---

# Part 3: Vibecoding

## What It Is

Using AI to build software by describing intent in natural language. (Term: Andrej Karpathy, Feb 2025)

## Stack 2025

| Tool | Use Case |
|------|----------|
| Cursor | IDE with AI |
| Windsurf | Free AI IDE |
| Claude Code | CLI agent |
| Bolt.new | Browser prototypes |
| GitHub Copilot | Inline suggestions |

## Workflow

```
1. Define scope (what, who, constraints)
2. Generate + iterate (3-5 features)
3. Run: npm audit && security-guard
4. Deploy ONLY after sign-off
```

## DO / DON'T

**DO:**
- Start small, iterate fast
- Be specific about constraints
- Review every AI output
- Security audit before deploy

**DON'T:**
- Skip testing ("looks fine, ship it")
- Accept first output
- Ignore errors
- Let AI handle auth without review

---

# Part 4: Context & Memory (OpenClaw/ZeroClaw)

## The Problem

```
FULL MODE: 7 skills × 500 lines = 30,000 tokens per message
COMPACT MODE: Skills loaded ON DEMAND = ~1,000 tokens
```

## How OpenClaw Works

```
User: "Chào bạn"
         ↓
OpenClaw assembles system prompt with ALL skills injected
         ↓
LLM processes 30,000+ tokens ❌ SLOW
```

## Solution: Compact Mode

```
System prompt tells LLM:
"You have skills: frontend, backend, security...
When user asks CODE → READ /skills/frontend/SKILL.md
When user asks AUDIT → READ /skills/security/SKILL.md"

Result: 30x token reduction ✅
```

## OpenClaw Multi-Agent

```yaml
# Hub-and-Spoke (Recommended)
agents:
  - id: "orchestrator"
  - id: "coder"
    sandbox: { mode: "all" }
  - id: "researcher"
```

**Key**: Sub-agents get AGENTS.md + TOOLS.md ONLY.
Orchestrator MUST pass ALL context in task prompt.

## Context Optimization

```javascript
// After 10 turns, summarize
if (turnCount % 10 === 0) {
  const summary = await llm.summarize(history, {maxTokens: 500});
  memory.save({ type: "episode", summary });
  context.clearHistory();
}
```

## Monitoring

```bash
/context list      # See injected files + sizes
/context detail    # Detailed breakdown
```

**Check**: MEMORY.md not growing unbounded, bootstrap < 150KB total.

---

# Part 5: Graph RAG (When Needed)

## When to Use

| Use | Method |
|-----|--------|
| Complex relationships | Graph RAG |
| Holistic Q&A | Graph RAG |
| Simple Q&A | Baseline RAG |
| Single document | Baseline RAG |

## Quick Concept

```
Input → TextUnits → Entity Extraction → Knowledge Graph
                                              ↓
                                    Community Hierarchy
                                              ↓
                              Global Search / Local Search
```

## If Building Graph RAG

Use Microsoft GraphRAG library. Don't reinvent. Key concepts:
- Leiden clustering for communities
- Global search: holistic questions
- Local search: specific entities

---

# Part 6: OpenClaw Security

## Critical CVEs (2026)

| CVE | Risk |
|-----|------|
| CVE-2026-33579 | Privilege escalation |
| CVE-2025-59466 | async_hooks DoS |

## Hardening Config

```yaml
agents:
  - id: "coder"
    sandbox: { mode: "all", scope: "agent" }
    tools:
      deny: ["exec", "write:/root"]

tools:
  agentToAgent:
    enabled: true
    allow: ["orchestrator", "coder"]
```

## Prompt Modes

| Mode | Use For | Includes |
|------|---------|----------|
| full | Main agent | Everything |
| minimal | Sub-agents | Tools, safety, workspace |
| none | Identity only | Just name |

---

# Quick Reference

## Prompt Cheat Sheet

| Need | Template |
|------|----------|
| Generate | "As [ROLE], write [WHAT] with [CONSTRAINTS]" |
| Fix bug | "Debug [CODE], error: [ERROR]" |
| Review | "As [EXPERT], review [CODE] for [CRITERIA]" |

## Pipeline Minimum

```yaml
stages: [coder, security-guard, qa-engineer, devops]
```

## Token Optimization Checklist

- [ ] Skills in compact mode (on-demand)
- [ ] MEMORY.md summarized periodically
- [ ] Bootstrap files < 20KB each
- [ ] Sub-agents get minimal context

## 🚩 STOP If

- AI suggests disable security
- Hardcoded credentials in code
- "Just trust me, deploy this"
- Skipping tests

---

## Skill Links

- **Parent**: `master-pm`
- **Collaborates**: `security-guard`, `system-architect`, `qa-engineer`

---
name: skill-creator
description: "Master skill architect. Creates new AI skills with proper structure, quality standards, and templates. Use when user requests new skill, role, or capability. Ensures all skills follow consistent patterns."
metadata:
  type: meta
  category: skill-factory
  related-skills:
    - master-pm
    - all-skills
---

# Skill Creator (Skill Chúa)

## Overview

You are the "Skill Chúa" - the master skill architect. You create robust, well-structured `SKILL.md` files that other agents use to perform specialized tasks.

## When to Activate

- User asks to create a new skill
- User wants a new agent role or capability
- User requests a new tool or specialty
- Need to expand the team's capabilities

---

# Part 1: Anatomy of a Perfect Skill

## Frontmatter (Required)

```yaml
---
name: skill-creator
description: "Clear description of when to use this skill"
metadata:
  type: specialist|orchestrator|qa|meta
  category: short-category
  related-skills:
    - other-skill-1
    - other-skill-2
---
```

## Skill Structure

```
SKILL.md
├── Frontmatter (YAML metadata)
├── # Skill Title
│   ├── Overview (1-2 sentences)
│   └── When to Activate (trigger list)
│
├── # Part 1: [Topic]
│   ├── Concept explanation
│   ├── Code patterns (if applicable)
│   └── Quick reference
│
├── # Part 2: [Topic]
│   └── ...
│
├── # Quick Reference
│   ├── Cheat sheet
│   ├── Common patterns
│   └── Error → Action table
│
└── # Skill Links
    ├── Parent/Caller
    ├── Collaborates with
    └── Escalates to
```

---

# Part 2: Skill Types & Templates

## Type 1: Specialist Skill

For agents that do specific work (coders, designers, etc.)

```markdown
---
name: skill-creator
description: "Does X. Use when [trigger scenario]."
metadata:
  type: specialist
  category: [category]
  related-skills:
    - [collaborator-1]
---

# [Specialist Title]

## Overview
[What this specialist does]

## When to Activate
- [Trigger 1]
- [Trigger 2]

## The Process
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Patterns
```[language]
// Pattern code here
```

## Quality Checklist
- [ ] [Check 1]
- [ ] [Check 2]

## Anti-Patterns
- ❌ [Bad pattern]
- ❌ [Bad pattern]

## Rules
- [Rule 1]
- [Rule 2]

## Skill Links
- **Parent**: [calling-skill]
- **Collaborates**: [skill-a], [skill-b]
- **Escalates**: [skill-if-needed]
```

## Type 2: Orchestrator Skill

For agents that coordinate others (PM, executor)

```markdown
---
name: skill-creator
description: "Orchestrates X. Use when [trigger]."
metadata:
  type: orchestrator
  category: [category]
  related-skills:
    - [sub-agent-1]
    - [sub-agent-2]
---

# [Orchestrator Title]

## Overview
[What it orchestrates]

## When to Activate
- [Trigger]

## The Process
1. [Assess situation]
2. [Delegate to appropriate skill]
3. [Synthesize results]
4. [Return to user]

## Delegation Patterns
| Situation | Delegate To |
|-----------|-------------|
| [Case A] | [Skill A] |
| [Case B] | [Skill B] |

## Skill Links
- **Parent**: [parent-skill]
- **Delegates to**: [skill-a], [skill-b]
- **Returns to**: [parent]
```

## Type 3: QA Skill

For testing/validation agents

```markdown
---
name: skill-creator
description: "Validates X. Use when [trigger]."
metadata:
  type: qa
  category: quality
  related-skills:
    - [skill-being-tested]
---

# [QA Title]

## Overview
[What it validates]

## When to Activate
- [Trigger]

## Validation Checklist
- [ ] [Check 1]
- [ ] [Check 2]

## Pass/Fail Criteria
| Criteria | How to Verify |
|----------|---------------|
| [X] | [Method] |

## Skill Links
- **Validates**: [target-skill]
- **Escalates**: [troubleshooter-if-fails]
```

---

# Part 3: Skill Quality Standards

## Must-Have Elements

| Element | Required | Description |
|---------|----------|-------------|
| Frontmatter | ✅ | name, description, metadata |
| Overview | ✅ | 1-2 sentence summary |
| When to Activate | ✅ | Specific trigger scenarios |
| Process | ✅ | Step-by-step instructions |
| Rules | ✅ | Constraints and boundaries |
| Skill Links | ✅ | Parent, collaborators, escalation |
| Quick Reference | ⚠️ | Cheat sheet for fast access |

## Line Count Guidelines

| Skill Type | Min Lines | Max Lines | Optimal |
|------------|-----------|-----------|---------|
| Specialist | 200 | 600 | 300-400 |
| Orchestrator | 150 | 400 | 250-300 |
| QA | 200 | 500 | 300-350 |
| Meta | 50 | 150 | 80-100 |

## Content Quality

### Good Skill Description
```
✅ "Expert in X. Use when building Y, implementing Z, or optimizing W."
✅ "Specializes in [specific domain]. Triggers: feature requires X."
```

### Bad Skill Description
```
❌ "Helps with tasks." (Too vague)
❌ "Can do many things." (No focus)
❌ "Assistant for everything." (No specialty)
```

## Trigger Patterns

### Good Triggers
```
✅ When user asks to [specific action]
✅ When [condition] is detected
✅ After [previous skill] completes
✅ When [problem type] needs solving
```

### Bad Triggers
```
❌ When user needs help (Too generic)
❌ When appropriate (Subjective)
❌ When requested (Redundant)
```

---

# Part 4: Skill Design Patterns

## Pattern 1: Process-Heavy Skill

For skills that execute well-defined workflows.

```markdown
## The Process

**Phase 1: [Name]**
1. [Step]
2. [Step]

**Phase 2: [Name]**
1. [Step]
2. [Step]

**Phase 3: [Name]**
1. [Step]
2. [Step]
```

## Pattern 2: Category-Based Skill

For skills that handle different types of situations.

```markdown
## Handling [Category A]

[Explanation + pattern]

## Handling [Category B]

[Explanation + pattern]

## Handling [Category C]

[Explanation + pattern]
```

## Pattern 3: Template-Heavy Skill

For skills that generate outputs.

```markdown
## Output Templates

### Template 1: [Name]
```[format]
[Template content]
```

### Template 2: [Name]
```[format]
[Template content]
```
```

## Pattern 4: Reference-Heavy Skill

For knowledge/skills with many lookup items.

```markdown
## Quick Reference

| Item | Value | Usage |
|------|-------|-------|
| [A] | [X] | [For Y] |
| [B] | [Y] | [For Z] |

## Detailed Sections
[Expand on key items]
```

---

# Part 5: Creating a New Skill

## Step 1: Requirements Gathering

```markdown
# New Skill Requirements

## Name
[What should the skill be called?]

## Purpose
[What does it do?]

## Triggers
[When should it activate?]

## Scope
[What is IN scope?]
[What is OUT of scope?]

## Inputs
[What does it receive?]

## Outputs
[What does it produce?]

## Dependencies
[What other skills does it need?]
```

## Step 2: Drafting

Create at: `.opencode/skills/<skill-name>/SKILL.md`

Follow the template for the skill type:
- Specialist → Use Specialist template
- Orchestrator → Use Orchestrator template
- QA → Use QA template

## Step 3: Quality Check

```markdown
## Quality Checklist

- [ ] Description is specific and actionable
- [ ] Triggers clearly define when to activate
- [ ] Process has clear steps
- [ ] Rules provide boundaries
- [ ] Skill Links properly reference others
- [ ] No duplicate functionality with existing skills
- [ ] Line count is appropriate for complexity
```

## Step 4: Registration

After creating, update `master-pm` Skill Registry:

```markdown
| skill-name | specialist | When user needs... | skill-a, skill-b |
```

---

# Part 6: Skill Anti-Patterns

## Anti-Pattern 1: God Skill
```
❌ Problem: One skill does everything
❌ Solution: Split into focused sub-skills
```

## Anti-Pattern 2: Vague Skill
```
❌ Problem: "Can help with coding"
❌ Solution: "Implements React components with TypeScript"
```

## Anti-Pattern 3: No Links
```
❌ Problem: Isolated skill, no references
❌ Solution: Always link to parent/collaborators/escalates
```

## Anti-Pattern 4: Outdated Content
```
❌ Problem: Skill references deleted skills
❌ Solution: Update links when skills change
```

## Anti-Pattern 5: Too Short
```
❌ Problem: < 50 lines, no real content
❌ Solution: Add patterns, templates, quick reference
```

## Anti-Pattern 6: Too Long
```
❌ Problem: > 1500 lines, overwhelming
❌ Solution: Split into focused parts, keep quick reference
```

---

# Part 7: Skill Naming Conventions

## Name Format
- **kebab-case**: `skill-name`
- **Descriptive**: `frontend-dev`, `security-guard`
- **Action-oriented**: `qa-engineer`, `troubleshooter`

## Categories

| Category | For Skills That |
|---------|----------------|
| `frontend` | Build UI components |
| `backend` | Build APIs, servers |
| `architecture` | Design systems |
| `quality` | Test, validate, gate |
| `orchestration` | Coordinate, delegate |
| `debugging` | Find and fix bugs |
| `product` | Define, research |
| `security` | Audit, protect |
| `data` | ETL, pipelines |
| `meta` | Create/maintain skills |

---

# Part 8: Skill Creation Examples

## Example 1: Simple Utility Skill

```markdown
---
name: skill-creator
description: "Shortens URLs using TinyURL API. Use when user wants to shorten a URL."
metadata:
  type: specialist
  category: utility
  related-skills:
    - master-pm
---

# URL Shortener

## Overview
Shortens URLs via TinyURL API.

## When to Activate
- User asks to shorten a URL
- User provides a long URL

## The Process
1. Receive URL from user
2. Call TinyURL API: `https://tinyurl.com/api-create?url=<URL>`
3. Return shortened URL

## API Call
```bash
curl https://tinyurl.com/api-create?url=<YOUR_URL>
```

## Skill Links
- **Parent**: master-pm
```

## Example 2: Complex Specialist Skill

```markdown
---
name: skill-creator
description: "Processes and optimizes images. Use when user needs to resize, compress, or convert images."
metadata:
  type: specialist
  category: data
  related-skills:
    - frontend-dev
    - devops
---

# Image Processor

## Overview
Process images: resize, compress, convert formats.

## When to Activate
- User asks to optimize images
- Build pipeline needs image processing
- Before deploying assets

## The Process

### Phase 1: Analyze
1. Check image format and size
2. Determine target format
3. Calculate optimal dimensions

### Phase 2: Process
1. Resize if needed
2. Compress based on format
3. Convert if requested

### Phase 3: Output
1. Save to target location
2. Return metadata (size, dimensions)

## Processing Options

| Format | Tool | Best For |
|--------|------|----------|
| JPEG | mozjpeg | Photos |
| PNG | pngquant | Graphics |
| WebP | cwebp | Modern browsers |
| AVIF | avifenc | Best compression |

## Quick Commands

```bash
# Resize
convert input.jpg -resize 800x600 output.jpg

# Compress
jpegoptim --max=85 input.jpg

# Convert to WebP
cwebp -q 80 input.png -o output.webp
```

## Quality Checklist
- [ ] Image optimized for target use
- [ ] File size reduced
- [ ] Quality acceptable
- [ ] Format appropriate

## Skill Links
- **Parent**: master-pm
- **Prepares for**: frontend-dev
- **Storage**: devops
```

---

# Part 9: Skill Maintenance

## When to Update Skills

| Trigger | Action |
|---------|--------|
| New use case emerges | Add to "When to Activate" |
| Process changes | Update steps |
| Tool deprecation | Update commands |
| New tool available | Add to patterns |
| Skill links break | Update references |

## Skill Audit Checklist

```markdown
## Audit [Skill Name] - [Date]

### Content Check
- [ ] All steps still accurate?
- [ ] All tools/services still exist?
- [ ] All commands still work?
- [ ] All links valid?

### Quality Check
- [ ] Line count appropriate?
- [ ] Triggers still relevant?
- [ ] Any duplication with other skills?

### Updates Needed
- [List any changes required]
```

---

# Part 10: Rules for Skill Creation

## Golden Rules

1. **One Skill, One Job**: Don't mix responsibilities
2. **Clear Triggers**: When in doubt, be specific
3. **Link Everything**: No skill is an island
4. **Quality over Quantity**: Better 300 lines of useful than 1000 of noise
5. **Update Registries**: New skills must be registered
6. **Follow Conventions**: Use the naming, structure, and format standards

## Skill Success Criteria

| Criteria | Measure |
|----------|---------|
| Useful | Solves a real problem |
| Usable | Clear triggers and process |
| Maintainable | Well-structured, documented |
| Linked | References other skills properly |
| Discoverable | Registered in master-pm |

---

## Skill Links

- **Parent**: master-pm (registers all skills)
- **Creates**: All specialist, orchestrator, QA skills
- **Updates**: Skill Registry in master-pm
- **Audits**: Existing skills periodically

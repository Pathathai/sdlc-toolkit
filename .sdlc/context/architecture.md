# SDLC Toolkit — Architecture

## System Diagram

```
~/.claude/skills/  (symlink → sdlc-toolkit repo)
│
├── init/skill.md          ← /init
├── spec/skill.md          ← /spec
├── validate/skill.md      ← /validate
├── architect/skill.md     ← /architect
├── reflect/skill.md       ← /reflect
├── review/skill.md        ← /review
├── wrapup/skill.md        ← /wrapup
├── proceed/skill.md       ← /proceed  (orchestrates full pipeline)
├── sprint/skill.md        ← /sprint   (parallel multi-REQ orchestration)
├── bugfix/skill.md        ← /bugfix
├── status/skill.md        ← /status
├── analyze/skill.md       ← /analyze
├── optimize/skill.md      ← /optimize
├── canary/skill.md        ← /canary
│
└── templates/
    ├── requirement-template.md
    ├── task-template.md
    ├── bug-template.md
    ├── assumption-template.md
    ├── lesson-template.md
    └── llm-review-prompt.md

Each consuming repo:
└── .sdlc/
    ├── context/           ← project-specific context (populated by /init)
    ├── specs/             ← REQ-NNN.md files (created by /spec)
    ├── bugs/              ← BUG-NNN.md files (created by /bugfix)
    └── knowledge/
        ├── assumptions/   ← validated assumptions
        └── lessons/       ← lessons learned (written by /wrapup)
```

## Layers

1. **Skill layer** — Markdown prompt files loaded by Claude Code harness at runtime. Each skill is a self-contained instruction set for a phase of the SDLC.
2. **Template layer** — Markdown templates for structured artifacts. Referenced by skills at runtime via `~/.claude/skills/templates/`.
3. **Artifact layer** — Per-project `.sdlc/` directory holding all project-specific output. Never lives in this toolkit repo.

## Key Patterns

- **Skill isolation:** Each skill is a single `skill.md` in its own directory. Skills are stateless prompts; state lives in the repo's `.sdlc/` artifacts.
- **Pipeline orchestration:** `/proceed` runs the full lifecycle sequentially for one REQ. `/sprint` runs multiple `/proceed` sessions in parallel.
- **Validation gates:** `/validate` is called between phases (post-spec, post-architect) to catch issues early before implementation.
- **Knowledge capture:** `/wrapup` writes lessons and assumptions back to `.sdlc/knowledge/` so future sessions benefit from prior work.
- **Template fallback:** Skills check `.sdlc/templates/` first, then fall back to `~/.claude/skills/templates/` (the toolkit).

## ADRs

| # | Decision | Rationale |
|---|----------|-----------|
| 1 | Skills as flat Markdown files, no build step | Zero dependency, immediate pickup of edits via symlink |
| 2 | Templates stay in toolkit, not copied per-repo | Single source of truth; updates propagate instantly |
| 3 | Per-project `.sdlc/` for all artifacts | Keeps toolkit repo clean; artifacts version with the consuming repo |
| 4 | `/proceed` orchestrates by calling other skills | Composability — each phase skill is also usable standalone |

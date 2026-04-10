# SDLC Toolkit — Conventions

## File Organization
```
sdlc-toolkit/
├── <skill-name>/
│   └── skill.md        # One skill per directory
├── templates/
│   └── *.md            # Shared artifact templates
└── README.md
```

Each skill lives in its own directory with a single `skill.md`. No subdirectories within a skill directory.

## Naming
- Skill directories: lowercase, single word (e.g., `spec`, `architect`, `wrapup`)
- Template files: kebab-case with `-template` suffix (e.g., `requirement-template.md`)
- Spec artifacts in consuming repos: `REQ-NNN.md` (zero-padded, e.g., `REQ-001.md`)
- Bug artifacts in consuming repos: `BUG-NNN.md`

## Skill Authoring
- Skills are self-contained Markdown prompt files — they must work without assuming any prior context
- Reference templates as: `~/.claude/skills/templates/<template-name>.md`
- Reference project context as: `.sdlc/context/<file>.md`
- Use numbered steps for sequential phases; use headers to separate phases clearly
- Gate on user confirmation before destructive or irreversible actions (e.g., merging, deploying)

## Git Conventions
- Branch: `feat/<short-description>` or `fix/<short-description>`
- Commits: imperative mood, present tense (e.g., `feat: add /sprint skill`)
- PRs: title under 70 chars; body with Summary + Test plan sections
- Main branch: `main`; PRs required, no direct pushes

## Testing / Validation
- No automated tests — skills are validated by running them against real projects
- Before merging a skill change, manually run the affected skill end-to-end on a test repo
- `/validate` skill can be used to sanity-check any phase output

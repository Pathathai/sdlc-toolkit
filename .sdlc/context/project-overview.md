# SDLC Toolkit — Project Overview

## What It Does
A collection of Claude Code skills and templates that implement a spec-driven SDLC workflow. Skills are installed once via symlink and work across any code repo. They cover the full development lifecycle: spec → validate → architect → implement → reflect → review → wrapup, plus supporting skills for bugfix, status, analyze, optimize, and parallel sprint orchestration.

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Runtime | Claude Code (harness reads `.md` skill files directly) |
| Skills | Markdown prompt files (`skill-name/skill.md`) |
| Templates | Markdown (`templates/*.md`) |
| Installation | Symlink: `~/.claude/skills → ~/Documents/GitHub/sdlc-toolkit` |
| Dependencies | None — pure Markdown, no build step |

## Project Scope
**In scope:**
- Claude Code skills for spec-driven development lifecycle
- Markdown templates for requirements, tasks, bugs, assumptions, lessons
- The SDLC workflow process itself

**Out of scope:**
- Application code or runtime logic
- Per-project `.sdlc/` artifacts (those live in each consuming repo)
- CI/CD configuration for consuming repos

---
id: REQ-001
title: "Basic CLI Calculator"
status: complete
deployable: false
created: 2026-04-09
updated: 2026-04-09
---

## Description

A standalone command-line calculator tool written in JavaScript, created as a demo of simple Node.js CLI development. The user enters a mathematical expression at the prompt, the tool evaluates it, and prints the result. This is a self-contained utility — not part of the SDLC toolkit's skill system.

## Acceptance Criteria

- [ ] User can enter an expression containing addition (`+`), subtraction (`-`), multiplication (`*`), and division (`/`)
- [ ] The result is printed to stdout immediately after input
- [ ] Division by zero produces a clear error message (not a crash)
- [ ] Invalid expressions (non-numeric input, malformed syntax) produce a clear error message
- [ ] The tool runs without installing any dependencies (`node calculator.js` is sufficient)
- [ ] After each result, the tool prompts for the next expression (REPL loop) until the user exits with `q`, `quit`, or `Ctrl+C`
- [ ] Operator precedence is respected (`2 + 3 * 4` = 14, not 20)
- [ ] Parentheses are supported for grouping (`(2 + 3) * 4` = 20)

## External Dependencies

- None (Node.js built-ins only — `readline` for CLI input)

## Assumptions

- Node.js is available in the execution environment
- Expressions are single-line only (no multi-line input)
- Floating-point arithmetic precision follows JavaScript's native `number` type — no arbitrary precision required
- No history or session persistence is needed

## Questions

- None

## Out of Scope

- Exponents, modulo, or any operator beyond `+ - * /`
- GUI or web interface
- Package publishing (npm)
- Unit test suite (can be added in a follow-up)
- Expression history or session saving

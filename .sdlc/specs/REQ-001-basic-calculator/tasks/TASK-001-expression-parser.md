---
id: TASK-001
title: "Implement expression tokenizer and recursive descent parser"
status: complete
parent: REQ-001
created: 2026-04-09
updated: 2026-04-09
dependencies: []
---

## Description

Implement the core expression evaluator inside `demos/calculator.js`. The evaluator accepts a raw string expression and returns a numeric result (or throws a descriptive error). No REPL or user I/O in this task — pure evaluation logic only.

## Files to Create/Modify

- `demos/calculator.js` — create with tokenizer + parser + evaluator functions

## Acceptance Criteria

- [ ] `evaluate('2 + 3')` returns `5`
- [ ] `evaluate('10 - 4 * 2')` returns `2` (precedence: `*` before `-`)
- [ ] `evaluate('(2 + 3) * 4')` returns `20` (parentheses override precedence)
- [ ] `evaluate('10 / 0')` throws an error with message containing "Division by zero"
- [ ] `evaluate('2 + abc')` throws an error with message containing "Unexpected token" or similar
- [ ] `evaluate('2 + ')` throws an error indicating incomplete expression
- [ ] Whitespace in expressions is handled (`'2  +  3'` works)
- [ ] Negative numbers are supported (`'-5 + 3'` returns `-2`)

## Technical Notes

**Tokenizer** — scan the string left-to-right, emit tokens:
```
{ type: 'NUMBER', value: 3.14 }
{ type: 'OP', value: '+' }
{ type: 'LPAREN' }
{ type: 'RPAREN' }
```
Skip whitespace. Throw on unrecognized characters.

**Parser** — recursive descent, three mutually recursive functions:
- `parseExpression()` — handles `+` and `-` (lowest precedence)
- `parseTerm()` — handles `*` and `/` (higher precedence)
- `parseFactor()` — handles numbers, `(expr)`, and unary `-`

**Division by zero** — check the divisor in `parseTerm()` before dividing:
```js
if (right === 0) throw new Error('Division by zero');
```

**Error messages** — throw `Error` with a human-readable message; the REPL layer (TASK-002) will catch and print them.

Export (CommonJS) `evaluate` function so it's testable independently:
```js
module.exports = { evaluate };
```

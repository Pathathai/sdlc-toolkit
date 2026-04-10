---
id: LESSON-001
title: "Recursive descent parser is the right choice for expression evaluation without eval()"
domain: "architecture"
component: "architecture/parsing"
tags: [javascript, parsing, cli, demo]
req: REQ-001
created: 2026-04-10
---

## What Happened

REQ-001 required a CLI calculator with proper operator precedence and parentheses. The natural shortcut would be `eval()`, but that's unsafe and opaque. A recursive descent parser was chosen instead.

## Lesson

For expression evaluation in Node.js demos with operator precedence and parentheses, implement a three-function recursive descent parser:
- `parseExpression()` — handles `+`/`-` (lowest precedence)
- `parseTerm()` — handles `*`/`/` (higher precedence)
- `parseFactor()` — handles numbers, `(expr)`, unary `-`

This grammar naturally enforces precedence without any special-casing. The tokenizer + parser separation keeps each function small and readable. Total implementation: ~60 lines.

## Why It Matters

Using `eval()` introduces security risk and makes the code non-educational. The recursive descent approach is explicit, safe, and easy to extend. Skipping it leads to either `eval()` hacks or brittle regex-based parsers.

## Applies When

Building any expression evaluator in JavaScript/Node.js — calculators, formula parsers, simple DSLs — where operator precedence and grouping must be handled correctly without external libraries.

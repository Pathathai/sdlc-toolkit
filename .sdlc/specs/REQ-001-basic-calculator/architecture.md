# REQ-001 — Architecture

## Approach

A single-file Node.js script (`demos/calculator.js`) with two logical layers:

1. **Expression evaluator** — Recursive descent parser that handles operator precedence and parentheses without `eval()` or any external library.
2. **REPL loop** — Node.js `readline` interface that reads user input, passes it to the evaluator, and prints results.

Placing the file under `demos/` keeps it clearly separated from the SDLC toolkit's skill system.

## File Structure

```
demos/
└── calculator.js    ← entire implementation (parser + REPL)
```

## Expression Evaluator Design

Recursive descent parser implementing this grammar:

```
expression = term ( ('+' | '-') term )*
term       = factor ( ('*' | '/') factor )*
factor     = NUMBER | '(' expression ')' | '-' factor
```

This naturally enforces operator precedence (`*`/`/` bind tighter than `+`/`-`) and supports arbitrarily nested parentheses. Division by zero is checked at the `term` level before performing the operation.

Tokenizer converts the raw input string into a flat list of tokens (numbers, operators, parens) before parsing begins.

## Key Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| 1 | Recursive descent parser instead of `eval()` | `eval()` is unsafe and opaque; recursive descent is explicit, readable, and educational — appropriate for a demo |
| 2 | Single file, no modules | Zero setup — `node calculator.js` just works; keeps the demo self-contained |
| 3 | `readline` for REPL loop | Built into Node.js; handles `Ctrl+C` gracefully via the `close` event |
| 4 | Place under `demos/` not repo root | Keeps toolkit root clean; signals this is example code, not toolkit infrastructure |

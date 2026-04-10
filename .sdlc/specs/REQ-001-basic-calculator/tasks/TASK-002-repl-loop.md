---
id: TASK-002
title: "Implement CLI REPL loop"
status: complete
parent: REQ-001
created: 2026-04-09
updated: 2026-04-09
dependencies: [TASK-001]
---

## Description

Add the interactive REPL loop to `demos/calculator.js` using Node.js `readline`. The loop reads expressions from stdin, calls `evaluate()` from TASK-001, prints results, and handles errors gracefully without crashing.

## Files to Create/Modify

- `demos/calculator.js` — append REPL logic (readline interface + main loop)

## Acceptance Criteria

- [ ] Running `node demos/calculator.js` starts the calculator and prints a welcome message
- [ ] Each input line is evaluated and the result printed on the next line
- [ ] Entering `q` or `quit` (case-insensitive) exits cleanly with a goodbye message
- [ ] `Ctrl+C` exits cleanly (no stack trace printed)
- [ ] Evaluation errors print a user-friendly message (e.g., `Error: Division by zero`) and the loop continues — it does not exit
- [ ] An empty line input is ignored (no output, prompts again)
- [ ] The prompt character is `> `

## Technical Notes

Use Node.js `readline.createInterface`:
```js
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
```

Listen on the `line` event for each input. Use the `close` event to print the goodbye message and exit cleanly on `Ctrl+C`.

The REPL should wrap `evaluate()` in a try/catch and print `error.message` on failure — never let an uncaught error terminate the process mid-session.

Example session:
```
Basic Calculator (q to quit)
> 2 + 3
5
> (10 - 2) * 3
24
> 5 / 0
Error: Division by zero
> q
Bye!
```

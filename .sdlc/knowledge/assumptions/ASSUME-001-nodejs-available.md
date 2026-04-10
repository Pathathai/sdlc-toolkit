---
id: ASSUME-001
title: "Node.js is available in the execution environment"
status: validated
req: REQ-001
created: 2026-04-10
resolved: 2026-04-10
---

## Assumption

Node.js is installed and available in the `PATH` of anyone running the demo calculator tool.

## Context

The calculator is a Node.js CLI script with no bundling or packaging. It requires `node` to be available to run `node demos/calculator.js`.

## Resolution

Validated — the tool ran successfully during implementation and smoke testing using the local Node.js installation. No issues encountered.

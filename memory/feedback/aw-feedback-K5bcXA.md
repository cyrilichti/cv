# Resolve workflow commands relative to the documented working directory

- Source: agent
- Workflow: work

## Context

While executing /work for ICY-286, standalone.md instructed running node ../../../commands/prepare-delivery-context.ts from the work skill directory. That resolves to cv/commands, while the actual command is cv/.agents/commands/prepare-delivery-context.ts.

## Problem

The documented invocation fails with MODULE_NOT_FOUND before preparing the delivery context. Execute the standalone command relative to its references directory, or correct its command path and working-directory statement consistently. Recovered this run by invoking the actual .agents/commands path from the repository root.

# Work skill command paths resolve outside .agents

- Source: agent
- Workflow: work

## Context

Executing /work for ICY-282 from .agents/skills/work as instructed made node ../../../commands/prepare-delivery-context.ts fail with MODULE_NOT_FOUND. The command exists at .agents/commands/prepare-delivery-context.ts and ran successfully from the repository root.

## Problem

The standalone instructions resolve ../../../commands from the skill directory to cv/commands, while installed commands live in cv/.agents/commands. Execute instructions use the same path pattern. Align the documented working directory and relative command paths so delivery does not require manual recovery.

# New Linear proposals missing from the proposal list

- Source: agent
- Workflow: propose

## Context

In the CV project, `$propose explore` created ICY-280 and ICY-281. Direct lookups show both tickets open in the CV project and tagged `proposal`.

## Problem

Repeated calls to `search-items.ts` with the CV project, label `proposal`, and `open_only: true` returned an empty list. A direct Linear GraphQL query also omitted ICY-280 from the issues collection even after a direct issue query returned the same ticket with no archive date. The cause was not established. The list can hide newly created proposals and leave a subsequent exploration unable to detect duplicates.

---
name: job-search
description: Search recent job listings on demand and rank them against this repository's executive CV, with optional distance, salary, and contract filters.
---

# Job Search

Search afresh on every invocation and return a dated report. Do not subscribe to
alerts, apply to jobs, or contact employers as part of this skill.

## Inputs

The main argument is a positive integer number of calendar days. Optional filters
are combinable:

- `--max-distance-km`: non-negative distance from Agde, France.
- `--min-salary-eur-year`: non-negative minimum gross annual salary in euros.
- `--contract`: an explicitly requested contract type, such as CDI or CDD.

Accept equivalent natural-language input when unambiguous. For example,
`$job-search 7 --max-distance-km 80 --min-salary-eur-year 65000 --contract CDI`.
Without filters, use CV relevance alone; do not silently add location, salary,
contract, remote-work, or title restrictions.

Validate inputs before searching. Missing, zero, negative, fractional, or
non-numeric days require a corrected positive integer; do not choose a default.
Reject negative or non-numeric numeric filters. Clarify an ambiguous salary's
currency, period, and gross/net basis before using it as a threshold. Preserve
other valid arguments when requesting a correction.

## CV evidence

Resolve paths from the repository root. Read
`src/features/one-column/data/executive.ts` on every invocation; do not import
its React SVG dependencies or use an older copy of the CV. If it is unavailable,
report the problem before ranking jobs.

Build a compact evidence profile from its current responsibilities, achievements,
management scope, skills, and certifications. The current CV includes product
and engineering leadership, entrepreneurship, budget and portfolio decisions,
transverse coordination, delivery recovery, service reliability, and AI adoption.
Use these as search leads only while supported by the file. Consider IT program
leadership where actual duties match; do not claim a program-director title or
qualifications absent from the CV. Do not send contact details or the full CV
to search engines; use role and skill keywords.

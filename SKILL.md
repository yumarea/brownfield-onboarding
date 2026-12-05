---
name: brownfield-onboarding
description: >-
  Understand existing repositories unit by unit from source, contracts, and test evidence while
  preserving existing code, isolating unverified leads as explicit gaps, and keeping documentation
  synchronized.
---

# Brownfield Onboarding

Treat static file scans and folder names as leads, never as verified behavior.

## When to use

- Understanding an existing codebase or newly discovered development unit for the first time.
- Refreshing unit development docs, README summaries, or project conventions after behavior changes.

## When not to use

- Do not treat greenfield projects with no existing business behavior as brownfield enrichment.
- Do not use scanner output as a substitute for owner-confirmed business meaning, and do not silently modernize or rewrite existing product code.

## Required invariants

- **One unit at a time**: Process one indexed development unit and its minimal cited code/test set rather than loading the entire repo.
- **Fact vs inference**: Every behavioral statement cites concrete source, test, contract, or owner evidence; unverified items stay `unverified` or in `gaps`.
- **Short READMEs**: Keep unit READMEs to concise entrypoints and summaries; keep detailed technical analysis in unit development docs.
- **No speculative promotion**: Never promote one-off implementation quirks or unverified guesses into reusable conventions or Skills.

## Workflow and templates

1. Follow [the standalone brownfield workflow](references/workflow.md).
2. Document each unit using [unit-understanding-template.md](assets/unit-understanding-template.md) and track batch progress in [brownfield-progress.json](assets/brownfield-progress.json).
3. If the repository uses AICG, optionally follow [the AICG integration](references/aicg.md).

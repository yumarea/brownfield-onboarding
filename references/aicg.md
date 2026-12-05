# Optional AICG Integration

Use this guide inside an AICG-governed brownfield repository. Outside AICG, ignore this file and follow [the standalone workflow](workflow.md).

## Managed artifacts and CLI commands

- **Unit index & baselines**: Read `docs/ai/development/index.json` and one unit document under `docs/development/` (or `docs/ai/development/units/`).
- **Check gaps**: Inspect `brownfield.gaps` via:
  ```sh
  aicg check . --json
  ```
- **Enrichment policy**: Respect `features.brownfieldEnrichment` (`ask` / `on` / `off`) and `brownfieldEnrichmentDecision`; ask at most once before recording existing business behavior into `docs/memory/INDEX.json` and owning module pages.
- **Run unit enrichment**: When `on` or approved:
  ```sh
  aicg enrich . --json
  ```
- **Refresh after edits**: Re-run `aicg sync . --dry-run` and `aicg check . --json` so generated `docs/ai/skills/brownfield-understanding/SKILL.md` and `docs/ai/skills/development/` stay aligned.

## Boundaries

- `aicg init` creates scan baselines (`scanned-baseline`), not semantic completion.
- Modernization or migration of legacy code requires a separate approved plan (`staged-migration` or `new-code-standard` cannot rewrite existing code silently).

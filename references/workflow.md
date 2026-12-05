# Brownfield Onboarding Workflow

## 1. Build or read the unit inventory

1. List each independent development unit (root app, service, package, or module) with its manifests, entrypoints, stacks, and doc path.
2. Record initial scan status as `scanned-baseline`; never mark a unit understood merely because files were scanned.

## 2. Inspect one unit with minimal source closure

1. Select one unit from the inventory and open only its manifests, entrypoint candidates, primary source handlers, contracts, and existing tests.
2. Document **Evidence-reviewed behavior** and **Local development workflow**:
   - Responsibilities and public entrypoints
   - Call chains, data sources, state transitions, and external side effects
   - Trusted test/build commands actually observed (mark unexecuted commands as `not yet verified`)
   - Open unknowns in an explicit **Gaps** section

## 3. Keep README and conventions honest

1. Update the unit's README summary block without deleting or overwriting human-authored sections outside managed markers.
2. Only extract a reusable convention when a pattern recurs with evidence across real files; use neutralized code shapes and verify against tests.

## 4. Verify and advance

1. Run trusted verification commands declared for the unit and record exact exits and residual gaps.
2. Update batch progress and proceed to the next unit; stop and escalate whenever manifests conflict, boundaries overlap, or migration/deletion/business-rule changes are required.

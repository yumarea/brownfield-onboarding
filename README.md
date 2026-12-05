# Brownfield Onboarding

Understand existing codebases unit by unit using verifiable code and test evidence. Prevents agents from treating directory names, scan baselines, or unexecuted commands as behavioral facts. Works standalone; AICG is optional.

## Quick start

Install the Skill for your client, then ask your assistant:

> Use brownfield-onboarding to document the billing service unit from actual source and tests, keeping unknowns as explicit gaps.

> 使用 brownfield-onboarding 按单元梳理现有代码库，只写源码与测试能证明的行为，不确定项保留为 gap。

## Install

```sh
git clone https://github.com/yumarea/brownfield-onboarding.git ~/.codex/skills/brownfield-onboarding
```

Or via npm:

```sh
npm install --save-dev brownfield-onboarding
mkdir -p .agents/skills
cp -R node_modules/brownfield-onboarding .agents/skills/brownfield-onboarding
```

## When it runs

- Onboarding into a legacy/existing repository or newly discovered sub-project.
- Updating stale development documentation, unit READMEs, or project conventions after code changes.

The standalone [workflow](references/workflow.md) and [templates](assets/unit-understanding-template.md) require no CLI. Inside an AICG-managed repository, use the [optional AICG integration](references/aicg.md).

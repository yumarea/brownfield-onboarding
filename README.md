# Brownfield Onboarding

When you inherit a service, give your assistant its entry point, API contract and tests. Brownfield Onboarding helps the assistant write a module guide that traces requests through the code, identifies side effects and lists questions the evidence leaves open. It works independently of AICG.

## Try it

> Use brownfield-onboarding to trace a refund through the billing service. Show which records change, cite the tests and flag any retry behavior you cannot verify.

> 使用 brownfield-onboarding 按单元梳理现有代码库，只写源码与测试能证明的行为，不确定项保留为 gap。

Look for a short README summary, a development guide and a **Gaps** section. A directory scan alone leaves the module at `scanned-baseline`. The guide should mark commands that nobody ran as unverified.

## Install with npm

From the project root, use Bash or zsh to install the package and copy it from `node_modules` into the skill directory your client reads. This example uses `.agents/skills` and stops before copying if the skill folder already exists.

```sh
npm install --save-dev brownfield-onboarding &&
mkdir -p .agents/skills &&
mkdir .agents/skills/brownfield-onboarding &&
cp -R node_modules/brownfield-onboarding/. .agents/skills/brownfield-onboarding/ &&
grep -Fx 'name: brownfield-onboarding' .agents/skills/brownfield-onboarding/SKILL.md
```

The last command prints `name: brownfield-onboarding` when the entry file is in place. Open a new session in this project and check that your client lists `brownfield-onboarding` before trying a prompt.

## Install with Git instead

For personal use in Codex, clone the repository into your user skills directory.

```sh
git clone https://github.com/yumarea/brownfield-onboarding.git ~/.codex/skills/brownfield-onboarding
```

## Keeping documentation current

Start with one service or package in a legacy repository. After a behavior change, revisit the affected guide and README. Only document a project convention when the same pattern appears in multiple verified examples.

The standalone [workflow](references/workflow.md) and [templates](assets/unit-understanding-template.md) require no CLI. Inside an AICG-managed repository, use the [optional AICG integration](references/aicg.md).

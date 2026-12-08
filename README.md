# u-gabrieldo-one-shot-typescript-prompt-formula-7166b351

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/minhvo7332/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/minhvo7332/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Ship-once TypeScript formula v1: strict types, zero escape hatches, proof-before-shipped. A small TypeScript CLI that prints a reusable one-shot prompt formula — the formula is the artifact. It sets the agent's role, spells out concrete engineering constraints (strict typing with no `any`, no `as` casts, no `@ts-ignore` / `@ts-expect-error`, no `!` assertions; typed errors; tests; a clean build + lint gate), says exactly how the agent verifies its own work and what proof it must paste before calling the app shipped, and adapts across projects through parameters and three short variants: web app, API service, and CLI tool.

This program lives by the formula it prints: strict `tsconfig` (with `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`), ESLint rules that ban the same escape hatches the formula bans, 12 passing tests, and a clean build.

## Run it

```sh
npm install
node main.ts --variant web --project ShopBoard --stack "React + Vite"
node main.ts --variant api --out formula-api.md
node main.ts --list
```

With no arguments it prints the web variant with placeholder parameters. `npm run check` runs typecheck, lint, build, and tests; every gate must be green before the formula may call itself shipped.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>

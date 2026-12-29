# @codecorex/typescript-config

tsconfig de CodeCorex: `strict`, `noUncheckedIndexedAccess`, ESM y sin emitir.

```bash
pnpm add -D @codecorex/typescript-config typescript@~6.0
```

```json
{ "extends": "@codecorex/typescript-config/react.json", "include": ["src"] }
```

Variantes: `base.json`, `node.json` y `react.json`. Más información en
[codecorex-toolkit](https://github.com/sergioluis24/codecorex-toolkit).

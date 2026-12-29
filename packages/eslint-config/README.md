# @codecorex/eslint-config

ESLint 10 (flat config) para TypeScript y React con las reglas de CodeCorex: sin `any`, sin `console.log`,
`interface` en lugar de `type` y las reglas de hooks de React.

```bash
pnpm add -D @codecorex/eslint-config eslint typescript@~6.0
```

```js
// eslint.config.js
import codecorex from '@codecorex/eslint-config'

export default [...codecorex]
```

Más información en [codecorex-toolkit](https://github.com/sergioluis24/codecorex-toolkit).

# codecorex-toolkit

Configuración compartida de los proyectos de CodeCorex. Cada proyecto la instala como dependencia en lugar de
copiarla, así una mejora llega a todos con una actualización.

> **Hogar provisional.** Este repo vive en `sergioluis24` mientras se prepara la cuenta oficial `CodeCorex-RD`.
> Los paquetes `@codecorex/*` se publican en npm y no dependen de qué cuenta de GitHub tenga el repo.

| Paquete                                                      | Qué trae                                                                                                                                             |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@codecorex/eslint-config`](packages/eslint-config)         | ESLint 10 (flat config) + typescript-eslint + react-hooks, con las reglas de AGENTS.md: sin `any`, sin `console.log`, `interface` en lugar de `type` |
| [`@codecorex/typescript-config`](packages/typescript-config) | `base.json` (strict, `noUncheckedIndexedAccess`, ESM, sin emitir), `node.json` y `react.json`                                                        |
| [`@codecorex/tailwind-config`](packages/tailwind-config)     | `base.css` para Tailwind v4: foco visible, `prefers-reduced-motion` y ajustes táctiles. Sin colores de marca                                         |
| [`@codecorex/prettier-config`](packages/prettier-config)     | Prettier: sin punto y coma, comillas simples, 100 columnas                                                                                           |

## Uso en un proyecto

```bash
pnpm add -D @codecorex/eslint-config @codecorex/typescript-config @codecorex/prettier-config eslint typescript@~6.0 prettier
pnpm add -D @codecorex/tailwind-config   # si usa Tailwind
```

`eslint.config.js`

```js
import codecorex from '@codecorex/eslint-config'

export default [...codecorex, { rules: {/* reglas propias del proyecto */} }]
```

`tsconfig.json`

```json
{ "extends": "@codecorex/typescript-config/react.json", "include": ["src"] }
```

`package.json`

```json
{ "prettier": "@codecorex/prettier-config" }
```

CSS principal (Tailwind v4):

```css
@import 'tailwindcss';
@import '@codecorex/tailwind-config/base.css';

@theme {
  /* La marca del cliente: la genera la skill design-tokens */
  --color-focus: var(--color-primary);
}
```

> TypeScript va fijado en `~6.0` porque typescript-eslint aún no admite TypeScript 7.

> **Antes de la primera publicación en npm** (falta crear la organización `codecorex` en npmjs.com), se puede
> instalar desde GitHub: `pnpm add -D "github:sergioluis24/codecorex-toolkit#path:/packages/eslint-config"`.

## Desarrollo

```bash
pnpm install
pnpm test          # cada config acepta código correcto y rechaza el que rompe las reglas
pnpm lint
pnpm format:check
```

- Ramas: `main` y `dev`. Los PRs van contra `dev`, con Conventional Commits.
- El CI usa los workflows reutilizables de [codecorex-workflows](https://github.com/sergioluis24/codecorex-workflows).
- Cada PR que cambie un paquete incluye un changeset (`pnpm changeset`).

## Publicar en npm

1. Crear la organización `codecorex` en [npmjs.com](https://www.npmjs.com/org/create) (gratis para paquetes
   públicos) y un token de automatización.
2. Guardarlo en este repo como el secret `NPM_TOKEN`.
3. Activar _Settings → Actions → General → Allow GitHub Actions to create and approve pull requests_.

Desde ahí, [`release.yml`](.github/workflows/release.yml) abre un PR "versionar paquetes" cuando llegan
changesets a `main`, y publica al mergearlo. Sin `NPM_TOKEN` no hace nada.

## Migración a CodeCorex-RD

Transferir el repo (Settings → Danger Zone → Transfer) y reemplazar `sergioluis24/codecorex-` por
`CodeCorex-RD/codecorex-` en `.github/workflows/`, en los `repository.url` de `packages/*/package.json` y en este
README.

## Licencia

[MIT](LICENSE)

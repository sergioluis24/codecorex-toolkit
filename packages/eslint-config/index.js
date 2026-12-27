// ESLint flat config de CodeCorex. Uso en eslint.config.js:
//
//   import codecorex from '@codecorex/eslint-config'
//   export default codecorex
//
// Para añadir reglas del proyecto: export default [...codecorex, { rules: {...} }]
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      '**/node_modules/**',
      '**/dev-dist/**',
      '**/.astro/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // AGENTS.md: nada de console.log en producción.
      'no-console': ['error', { allow: ['info', 'warn', 'error'] }],
      // AGENTS.md: sin any (usar @ts-expect-error con explicación si hace falta).
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-expect-error': 'allow-with-description' },
      ],
      // AGENTS.md: interface en lugar de type para objetos.
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
    },
  },
  {
    files: ['**/*.{jsx,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
)

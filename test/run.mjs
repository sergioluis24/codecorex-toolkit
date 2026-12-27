// Pruebas del toolkit: cada configuración tiene que aceptar código correcto y
// rechazar el código que viola las reglas de AGENTS.md.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { ESLint } from 'eslint'
import codecorex from '@codecorex/eslint-config'

let fallos = 0
const check = (nombre, ok) => {
  console.info(`${ok ? '✓' : '✗'} ${nombre}`)
  if (!ok) fallos++
}

// ESLint
const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: codecorex,
  cwd: path.resolve('test/fixtures'),
})
const reglas = async (archivo) =>
  (await eslint.lintFiles([archivo])).flatMap((r) => r.messages.map((m) => m.ruleId ?? m.message))

check('eslint acepta código correcto', (await reglas('ok/**/*')).length === 0)
const malas = await reglas('mal/reglas.ts')
for (const regla of [
  '@typescript-eslint/no-explicit-any',
  'no-console',
  '@typescript-eslint/consistent-type-definitions',
]) {
  check(`eslint marca ${regla}`, malas.includes(regla))
}
check(
  'eslint marca react-hooks/rules-of-hooks',
  (await reglas('mal/hooks.tsx')).includes('react-hooks/rules-of-hooks'),
)

// TypeScript
const tsc = (proyecto) => {
  try {
    execFileSync(
      process.execPath,
      ['node_modules/typescript/bin/tsc', '-p', `test/fixtures/${proyecto}`],
      { stdio: 'pipe' },
    )
    return ''
  } catch (error) {
    return String(error.stdout)
  }
}
check('tsconfig react compila código correcto', tsc('tsconfig.ok.json') === '')
check('tsconfig base aplica noUncheckedIndexedAccess', tsc('tsconfig.mal.json').includes('TS2322'))

// Paquetes publicables: lo que exportan existe y va en "files".
for (const nombre of ['eslint-config', 'typescript-config', 'tailwind-config', 'prettier-config']) {
  const pkg = JSON.parse(readFileSync(`packages/${nombre}/package.json`, 'utf8'))
  const archivos = Object.values(pkg.exports).map((ruta) => ruta.replace(/^\.\//, ''))
  check(
    `${pkg.name}: exports incluidos en files`,
    archivos.every((a) => pkg.files.includes(a)),
  )
  check(`${pkg.name}: publishConfig público`, pkg.publishConfig?.access === 'public')
}

if (fallos) {
  console.error(`\n${fallos} prueba(s) fallaron`)
  process.exit(1)
}
console.info('\nTodo en verde')

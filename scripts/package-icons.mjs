import { generateIcons } from './generate.mjs'
import { copyFile, mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'

const pkg = resolve('packages/forma-icons-react')
const output = resolve(pkg, 'dist')
const site = resolve('icon-site/public')
const glyphs = await generateIcons({ check: !process.argv.includes('--generate') })
const names = glyphs.map(({ name }) => name)
const files = await readdir('react')
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
const program = ts.createProgram(
  files.filter((file) => /\.tsx?$/.test(file)).map((file) => resolve('react', file)),
  {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    declaration: true,
    strict: true,
    skipLibCheck: true,
    types: ['react'],
    outDir: output,
  },
)
const diagnostics = ts.getPreEmitDiagnostics(program)
if (diagnostics.length)
  throw Error(diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'))
// Keep TypeScript's declarations and catalog, but compile geometry only once per icon.
const result = program.emit(undefined, (file, data, bom, _error, inputs) => {
  if (file.endsWith('.js') && inputs?.[0]?.fileName.endsWith('.tsx')) return
  ts.sys.writeFile(file, data, bom)
})
if (result.emitSkipped || result.diagnostics.length) throw Error('Icon compilation failed')
// Constant React children are reused on re-render. The entry point only exports named functions.
for (const { name, weight, nodes } of glyphs) {
  const parts = nodes.map(
    ({ tag, props }, i) =>
      `/* @__PURE__ */ jsx('${tag}', ${JSON.stringify(props)}${nodes.length > 1 ? ", '" + i + "'" : ''})`,
  )
  const children = parts.length === 1 ? parts[0] : '[' + parts.join(', ') + ']'
  const code = `import { jsx } from 'react/jsx-runtime'
import { renderIcon } from './render.js'
const children = ${children}
export function ${name}(props) {
  return renderIcon(${weight}, children, props)
}
`
  await writeFile(resolve(output, name + '.js'), code)
}
// Keep standalone TSX behind its own entry and format only the requested icon.
const definitions = glyphs.map(
  ({ name, file, weight, jsx }) =>
    `  get ${name}() { return standalone('${name}', '${file}', ${weight}, ${JSON.stringify(jsx)}) }`,
)
await copyFile('scripts/standalone.mjs', resolve(output, 'standalone.js'))
await writeFile(
  resolve(output, 'sources.js'),
  `import { standalone } from './standalone.js'\nexport const sources = {\n${definitions.join(',\n')}\n}\n`,
)
await writeFile(
  resolve(output, 'sources.d.ts'),
  "export declare const sources: Readonly<Record<import('./index.js').IconName, string>>\n",
)
await writeFile(
  resolve(output, 'loaders.js'),
  'export const loaders = {\n' +
    names.map((name) => `  ${name}: () => import('./${name}.js'),\n`).join('') +
    '}\n',
)
for (const file of ['render.js', 'dynamic.js', 'dynamic.d.ts'])
  await copyFile(resolve(pkg, file), resolve(output, file))
await copyFile('LICENSE', resolve(pkg, 'LICENSE-Forma'))
await mkdir(site, { recursive: true })
await copyFile('LICENSE', resolve(site, 'forma.txt'))
for (const file of ['dm-sans.txt', 'bricolage-grotesque.txt'])
  await copyFile('licenses/' + file, resolve(site, file))
console.log(`${names.length} icons built in packages/forma-icons-react/dist`)

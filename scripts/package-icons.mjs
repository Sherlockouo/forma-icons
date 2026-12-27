import { execFileSync } from 'node:child_process'
import { copyFile, mkdir, readdir, rm, writeFile, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'

const pkg = resolve('packages/forma-icons-react')
const output = resolve(pkg, 'dist')
const site = resolve('icon-site/public')
const files = await readdir('react')
const names = files
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => file.slice(0, -4))
  .sort()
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
const result = program.emit()
if (result.emitSkipped || result.diagnostics.length) throw Error('Icon compilation failed')
// Keep source text off the ordinary component import path.
const sources = {}
for (const name of names) sources[name] = await readFile('react/' + name + '.tsx', 'utf8')
await writeFile(
  resolve(output, 'sources.js'),
  'export const sources = ' + JSON.stringify(sources) + '\n',
)
await writeFile(
  resolve(output, 'sources.d.ts'),
  "export declare const sources: Record<import('./index.js').IconName, string>\n",
)
await writeFile(
  resolve(output, 'loaders.js'),
  'export const loaders = {\n' +
    names.map((name) => `  ${name}: () => import('./${name}.js'),\n`).join('') +
    '}\n',
)
for (const file of ['dynamic.js', 'dynamic.d.ts'])
  await copyFile(resolve(pkg, file), resolve(output, file))
await copyFile('LICENSE', resolve(pkg, 'LICENSE-Forma'))
await mkdir(site, { recursive: true })
await copyFile('LICENSE', resolve(site, 'forma.txt'))
for (const file of ['dm-sans.txt', 'bricolage-grotesque.txt'])
  await copyFile('licenses/' + file, resolve(site, file))
const [tarball] = JSON.parse(
  execFileSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', site], {
    cwd: pkg,
    encoding: 'utf8',
  }),
)
console.log(`${names.length} icons → ${tarball.filename} (${tarball.size} bytes)`)

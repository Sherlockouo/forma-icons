import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, rm, symlink, writeFile, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { build } from 'vite'

const pkg = JSON.parse(await readFile('packages/forma-icons-react/package.json', 'utf8'))
const project = await mkdtemp(resolve(tmpdir(), 'forma-test-'))
try {
  const file = (name) => resolve(project, name)
  // Exercise npm's actual publish file list. No archive is shipped with the website.
  const [packed] = JSON.parse(
    execFileSync('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', project], {
      cwd: resolve('packages/forma-icons-react'),
      encoding: 'utf8',
    }),
  )
  assert.equal(packed.name, pkg.name)
  assert.ok(
    packed.files.every(
      ({ path }) =>
        path.startsWith('dist/') || ['package.json', 'README.md', 'LICENSE-Forma'].includes(path),
    ),
  )
  const tarball = file(packed.filename)
  await writeFile(
    file('package.json'),
    JSON.stringify({ name: 'consumer', private: true, type: 'module' }),
  )
  execFileSync(
    'npm',
    [
      'install',
      tarball,
      '--offline',
      '--no-audit',
      '--no-fund',
      '--ignore-scripts',
      '--legacy-peer-deps',
    ],
    { cwd: project },
  )
  // Use the host's installed peer dependencies so this test needs no registry.
  for (const module of ['react', 'react-dom', '@types'])
    await symlink(resolve('node_modules', module), file('node_modules/' + module), 'junction')
  await writeFile(
    file('app.tsx'),
    `
    import { Home, GitHub, type IconProps, type IconName } from 'forma-icons-react'
    import { WeChat } from 'forma-icons-react/icons/WeChat'
    import { DynamicIcon } from 'forma-icons-react/dynamic'
    const props: IconProps = { size: 18, color: '#666' }
    const name: IconName = 'WeChat'
    export const app = <><Home {...props}/><GitHub/><WeChat/><DynamicIcon name={name}/></>
    // @ts-expect-error unknown names must be rejected
    const invalid: IconName = 'MissingIcon'
  `,
  )
  execFileSync(
    process.execPath,
    [
      resolve('node_modules/typescript/bin/tsc'),
      '--noEmit',
      '--strict',
      '--target',
      'es2020',
      '--module',
      'NodeNext',
      '--jsx',
      'react-jsx',
      'app.tsx',
    ],
    { cwd: project, stdio: 'inherit' },
  )
  await writeFile(
    file('render.mjs'),
    `
    import assert from 'node:assert/strict'
    import * as icons from 'forma-icons-react'
    import { GitHub } from 'forma-icons-react/icons/GitHub'
    import { DynamicIcon } from 'forma-icons-react/dynamic'
    import { createElement } from 'react'
    import { renderToStaticMarkup,renderToReadableStream } from 'react-dom/server'
    assert.equal(GitHub,icons.GitHub)
    assert.ok(Object.keys(icons).length>=560)
    for(const component of Object.values(icons)) assert.match(renderToStaticMarkup(createElement(component,{size:18})),/width="18"/)
    const stream=await renderToReadableStream(createElement(DynamicIcon,{name:'GitHub',size:19}))
    await stream.allReady
    assert.match(await new Response(stream).text(),/width="19"/)
    assert.equal(renderToStaticMarkup(createElement(DynamicIcon,{name:'constructor',fallback:'unknown'})),'unknown')
  `,
  )
  execFileSync(process.execPath, ['render.mjs'], { cwd: project, stdio: 'inherit' })
  const toolbar = [
    'GitHub',
    'Home',
    'Search',
    'ArrowRight',
    'Heart',
    'User',
    'Trash',
    'X',
    'Plus',
    'WeChat',
    'ShoppingCart',
    'LogIn',
    'Eye',
    'Grid',
    'Menu',
    'Code',
    'File',
    'Download',
    'Filter',
    'Star',
  ]
  for (const [path, names] of [
    ['forma-icons-react', ['GitHub']],
    ['forma-icons-react/icons/GitHub', ['GitHub']],
    ['forma-icons-react', toolbar],
  ]) {
    await writeFile(file('entry.js'), `export { ${names.join(', ')} } from '${path}'`)
    const result = await build({
      root: project,
      configFile: false,
      logLevel: 'error',
      build: {
        write: false,
        lib: { entry: file('entry.js'), formats: ['es'] },
        rolldownOptions: { external: ['react/jsx-runtime'] },
      },
    })
    const [chunk] = (Array.isArray(result) ? result[0] : result).output
    const modules = Object.keys(chunk.modules).filter(
      (x) => x.includes('/forma-icons-react/dist/') && !x.endsWith('/index.js'),
    )
    assert.deepEqual(
      modules.map((x) => x.split('/').pop()).sort(),
      [...names.map((name) => name + '.js'), 'render.js'].sort(),
    )
    console.log(
      path,
      names.length + ' icons + shared renderer',
      Buffer.byteLength(chunk.code),
      'bytes (React external)',
    )
  }
} finally {
  await rm(project, { recursive: true, force: true })
}

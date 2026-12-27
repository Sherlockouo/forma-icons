import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { Resvg, initWasm } from '@resvg/resvg-wasm'
import assert from 'node:assert/strict'
import ts from 'typescript'
import { pathToFileURL } from 'node:url'
import { standalone } from './standalone.mjs'

export async function generateIcons({ check }) {
  const glyphs = []

  await initWasm(
    readFileSync(new URL('../node_modules/@resvg/resvg-wasm/index_bg.wasm', import.meta.url)),
  )
  const output = (path, content) => {
    if (check)
      assert.equal(readFileSync(path, 'utf8'), content, path + ' is stale. Run npm run generate')
    else writeFileSync(path, content)
  }

  // Keep the exact component spelling (GitHub, WeChat, …) in the search catalog.
  const { outputText } = ts.transpileModule(readFileSync('react/keywords.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  })
  const { iconGroups } = await import(
    'data:text/javascript;base64,' + Buffer.from(outputText).toString('base64')
  )
  const names = Object.values(iconGroups).flatMap((group) => Object.keys(group))
  const filename = (name) =>
    name === 'Undo2'
      ? 'undo-2.svg'
      : name
          .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
          .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
          .toLowerCase() + '.svg'
  assert.deepEqual(
    readdirSync('icons')
      .filter((file) => file.endsWith('.svg'))
      .sort(),
    names.map(filename).sort(),
  )
  const fingerprints = new Map()
  const dom = new JSDOM()
  const parser = new dom.window.DOMParser()
  for (const name of names.sort()) {
    assert.match(name, /^[A-Z][a-zA-Z0-9]*$/)
    const file = filename(name)
    const svg = readFileSync('icons/' + file, 'utf8').trim()
    const document = parser.parseFromString(svg, 'image/svg+xml')
    const root = document.documentElement
    const weight = root.getAttribute('stroke-width')
    assert.match(weight, /^[1-4](?:\.\d+)?$/, file)
    const header = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round">`
    const shapes = [...root.children]
    assert(shapes.length > 0, file)
    for (const shape of shapes) {
      assert(['path', 'circle', 'rect', 'ellipse'].includes(shape.localName), file)
      assert.equal(shape.childNodes.length, 0)
      for (const { name: attr, value } of shape.attributes) {
        if (attr === 'transform') assert.match(value, /^rotate\([0-9.]+ 12 12\)$/, file)
        else {
          assert.match(attr, /^(d|x|y|cx|cy|r|rx|ry|width|height|stroke-width|stroke|fill)$/, file)
          assert.match(value, /^(currentColor|none|[MmVvHhZzLlCcSsQqAaTt0-9., -]+)$/, file)
        }
      }
    }
    const body = shapes
      .map(
        (shape) =>
          '  <' +
          shape.localName +
          ' ' +
          [...shape.attributes].map((a) => a.name + '="' + a.value + '"').join(' ') +
          ' />',
      )
      .join('\n')
    assert.equal(svg, header + '\n' + body + '\n</svg>', file + ': one shape per line')
    const resvg = new Resvg(svg, { fitTo: { mode: 'zoom', value: 4 } })
    const image = resvg.render()
    const pixels = image.pixels
    image.free()
    resvg.free()
    const key = createHash('sha256').update(pixels).digest('hex')
    assert(!fingerprints.has(key), file + ' duplicates ' + fingerprints.get(key))
    fingerprints.set(key, file)
    assert(
      pixels.some((pixel) => pixel > 0),
      file + ': empty glyph',
    )
    const jsx = body.replaceAll('stroke-width=', 'strokeWidth=').replaceAll('\n', '\n      ')
    const tsx = standalone(name, file, weight, jsx)
    const nodes = shapes.map((shape) => ({
      tag: shape.localName,
      props: Object.fromEntries(
        [...shape.attributes].map((a) => [a.name === 'stroke-width' ? 'strokeWidth' : a.name, a.value]),
      ),
    }))
    glyphs.push({ name, file, weight, jsx, nodes })
    output('react/' + name + '.tsx', tsx)
  }
  dom.window.close()
  assert.deepEqual(
    readdirSync('react')
      .filter((file) => file.endsWith('.tsx'))
      .sort(),
    names.map((name) => name + '.tsx').sort(),
  )
  output(
    'react/index.ts',
    names.map((name) => `export { ${name} } from './${name}.js'\n`).join('') +
      "export type IconProps = import('react').SVGProps<SVGSVGElement> & { size?: number | string }\n" +
      "export type IconName = keyof typeof import('./index.js')\n",
  )
  output('react/names.ts', 'export const iconNames: string[] = ' + JSON.stringify(names) + '\n')
  console.log(names.length, 'unique icons')

  return glyphs
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await generateIcons({ check: process.argv.includes('--check') })
}

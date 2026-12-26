import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { Resvg, initWasm } from "@resvg/resvg-wasm"
import assert from 'node:assert/strict'

await initWasm(readFileSync(new URL("../node_modules/@resvg/resvg-wasm/index_bg.wasm",import.meta.url)))
const check = process.argv.includes('--check')
const output = (path, content) => {
  if (check) assert.equal(readFileSync(path, 'utf8'), content, path + ' is stale. Run npm run build')
  else writeFileSync(path, content)
}
const glyphs = []
const unique = new Set()
const header = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">'
for (const file of readdirSync('icons').sort()) {
  assert.match(file, /^[a-z][a-z0-9]*(-[a-z0-9]+)*\.svg$/)
  const slug = file.slice(0, -4)
  const name = slug.split('-').map(word => word[0].toUpperCase()+word.slice(1)).join('')
  const svg = readFileSync('icons/' + file,'utf8').trim()
  assert(svg.startsWith(header), file + ': use the standard root')
  const document = new JSDOM(svg, { contentType:'image/svg+xml' }).window.document
  const shapes = [...document.documentElement.children]
  assert(shapes.length > 0, file)
  for (const shape of shapes) {
    assert(['path','circle','rect'].includes(shape.localName), file)
    assert.equal(shape.childNodes.length, 0)
    for (const { name, value } of shape.attributes) {
      assert.match(name, /^(d|x|y|cx|cy|r|rx|width|height|stroke-width|stroke|fill)$/)
      assert.match(value, /^(currentColor|none|[MmVvHhZzLlCcSsQqAaTt0-9., -]+)$/)
    }
  }
  const body = shapes.map(shape => '  <' + shape.localName + ' ' + [...shape.attributes].map(a => a.name + '="' + a.value + '"').join(' ') + ' />').join('\n')
  assert.equal(svg, header+'\n'+body+'\n</svg>', file + ': one shape per line')
  const pixels = new Resvg(svg, { fitTo:{ mode:'zoom', value:4 } }).render().pixels
  const fingerprint = Buffer.from(pixels).toString('base64')
  assert(!unique.has(fingerprint), file + ': duplicate glyph')
  unique.add(fingerprint)
  assert(pixels.some(pixel => pixel > 0), file + ': empty glyph')
  const jsx = body.replaceAll('stroke-width=', 'strokeWidth=').replaceAll('\n','\n      ')
  const tsx = `// Generated from icons/${file} · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ${name}({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      ${jsx.trim()}
    </svg>
  )
}
`
  glyphs.push({ name, slug, svg, tsx })
  output('react/'+name+'.tsx', tsx)
}
const expected = glyphs.map(item => item.name+'.tsx').sort()
assert.deepEqual(readdirSync('react').filter(file=>file.endsWith('.tsx')).sort(), expected)
output('react/index.ts', glyphs.map(({name}) => `export { ${name} } from './${name}'\n`).join(''))
output('catalog.js', 'const glyphs = ' + JSON.stringify(glyphs, null, 2) + '\n')
console.log(glyphs.length, 'unique icons')

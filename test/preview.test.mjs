import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { JSDOM } from 'jsdom'
import { renderToStaticMarkup } from 'react-dom/server'
import { icons, flows, groups } from 'forma-icons-react/catalog'
import { iconNames } from 'forma-icons-react/names'
import { sources } from 'forma-icons-react/sources'
import * as components from 'forma-icons-react'

test('Every icon is searchable, importable and available as standalone TSX', () => {
  assert.ok(icons.length >= 627)
  assert.ok(icons.filter((icon) => icon.directory === 'brands').length >= 120)
  assert.deepEqual(icons.map((i) => i.id).sort(), iconNames)
  assert.deepEqual(Object.keys(components).sort(), iconNames)
  for (const icon of icons) {
    assert.equal(icon.Demo, components[icon.id])
    assert.equal(sources[icon.id], readFileSync('react/' + icon.id + '.tsx', 'utf8'))
    assert.ok(icon.note && groups.includes(icon.detail))
    const svg = renderToStaticMarkup(
      createElement(icon.Demo, { size: 20, strokeWidth: 2, color: 'red', 'aria-label': 'test' }),
    )
    for (const attr of [
      'width="20"',
      'height="20"',
      'stroke-width="2"',
      'color="red"',
      'role="img"',
      'aria-label="test"',
    ])
      assert.ok(svg.includes(attr), icon.id)
    assert.ok(!svg.includes('aria-hidden'))
  }
})
test('Workflows contain valid, unique icons', () => {
  for (const [name, items] of flows) {
    assert.ok(items.length && items.every(Boolean), name)
    assert.equal(new Set(items).size, items.length, name)
  }
})

test('Shared renderer preserves each original SVG geometry and stroke', () => {
  const dom = new JSDOM()
  const parser = new dom.window.DOMParser()
  function geometry(svg) {
    const root = parser.parseFromString(svg, 'image/svg+xml').documentElement
    assert.equal(root.localName, 'svg')
    return {
      weight: root.getAttribute('stroke-width'),
      shapes: [...root.children].map((shape) => [
        shape.localName,
        Object.fromEntries([...shape.attributes].map((a) => [a.name, a.value])),
      ]),
    }
  }
  try {
    for (const { id, Demo } of icons) {
      const file = sources[id].match(/^\/\/ Generated from (icons\/[a-z0-9-]+\.svg)/)[1]
      const svg = renderToStaticMarkup(createElement(Demo))
      assert.deepEqual(geometry(svg), geometry(readFileSync(file, 'utf8')), id)
    }
  } finally {
    dom.window.close()
  }
})

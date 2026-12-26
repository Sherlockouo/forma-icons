import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'

const read = file => readFileSync(file, 'utf8')
test('search, switch source, copy and recover when clipboard access is unavailable', async () => {
  const { window } = new JSDOM(read('index.html'), { runScripts:'outside-only' })
  window.eval(read('catalog.js') + '\n' + read('preview.js'))
  const find = text => window.document.querySelector(text)
  find('input').value = 'Missing'
  find('input').oninput()
  assert.equal(find('#empty').hidden,false)
  find('input').value = 'Arrow_Right'
  find('input').oninput()
  let text
  window.navigator.clipboard = { writeText: async value => {text=value} }
  await find('main button').onclick()
  assert.equal(text,read('icons/arrow-right.svg').trim())
  find('#tsx').click()
  await find('main button').onclick()
  assert.equal(text,read('react/ArrowRight.tsx'))
  delete window.navigator.clipboard
  await find('main button').onclick()
  assert.equal(find('textarea').hidden, false)
  assert.equal(find('textarea').value,text)
  window.close()
})

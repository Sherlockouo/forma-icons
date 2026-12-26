const $ = selector => document.querySelector(selector)
let format = 'svg'
let timer

async function copy(item) {
  const content = item[format]
  const source = $('textarea')
  clearTimeout(timer)
  source.hidden = true
  try {
    await navigator.clipboard.writeText(content)
    $('output').textContent = item.name + ' · ' + format.toUpperCase() + ' copied'
  } catch {
    source.value = content
    source.hidden = false
    source.focus()
    source.select()
    $('output').textContent = 'Select and copy the source below manually.'
  }
  timer = setTimeout(() => { $('output').textContent = '' }, 3000)
}

function render() {
  const query = $('input').value.toLowerCase().replace(/[-_\s]/g,'')
  const matches = glyphs.filter(icon => icon.name.toLowerCase().includes(query))
  $('#count').textContent = matches.length + ' of ' + glyphs.length + ' icons'
  $('#empty').hidden = matches.length > 0
  $('textarea').hidden = true
  $('main').replaceChildren(...matches.map(item => {
    const button = document.createElement('button')
    button.innerHTML = item.svg
    button.append(item.slug)
    button.setAttribute('aria-label','Copy ' + item.slug + ' ' + format)
    button.onclick = () => copy(item)
    return button
  }))
}

for (const button of document.querySelectorAll('section button')) {
  button.onclick = () => {
    format = button.id
    $('#svg').setAttribute('aria-pressed', format === 'svg')
    $('#tsx').setAttribute('aria-pressed', format === 'tsx')
    render()
  }
}
$('select').onchange = e => $('main').style.setProperty('--size', e.target.value + 'px')
$('input').oninput = render
render()

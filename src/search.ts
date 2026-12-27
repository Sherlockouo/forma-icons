import type { IconItem } from 'forma-icons-react/catalog'

const index = new WeakMap<IconItem, string>()

function searchText(item: IconItem) {
  let text = index.get(item)
  if (text === undefined) {
    text = [item.id, item.category, item.detail, item.note].join(' ').toLowerCase()
    index.set(item, text)
  }
  return text
}

export function searchIcons(items: IconItem[], search: string, alpha: boolean) {
  const query = search.trim().toLowerCase()
  const terms = query.split(/[\s_-]+/).filter(Boolean)
  const results = terms.length
    ? items.filter((item) => {
        const text = searchText(item)
        return terms.every((term) => text.includes(term))
      })
    : items
  if (alpha) return [...results].sort((a, b) => a.id.localeCompare(b.id))
  if (!terms.length) return results
  const exact = terms.join('')
  const first: IconItem[] = []
  const rest: IconItem[] = []
  for (const item of results) {
    const match = item.id.toLowerCase() === exact || item.note.split(' ')[0] === exact
    if (match) first.push(item)
    else rest.push(item)
  }
  return first.concat(rest)
}

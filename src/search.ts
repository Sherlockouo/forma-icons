import type { IconItem } from '../react/catalog'

export function matchesSearch(item: IconItem, query: string) {
  const text = [item.id, item.title, item.category, item.detail, item.note].join(' ').toLowerCase()
  return query
    .trim()
    .toLowerCase()
    .split(/[\s_-]+/)
    .every((word) => text.includes(word))
}

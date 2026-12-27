import type { IconItem } from '../react/catalog'
import license from '../LICENSE?raw'

const sources = import.meta.glob<string>('../react/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export function sourceFor(icon: IconItem, size: number, stroke: number | undefined, color: string) {
  const original = icon.category === 'Forma Icons'
  const path = `../react/${icon.id}.tsx`
  const source = sources[path]
    .replace(/size = 24/, 'size = ' + size)
    .replace("color = 'currentColor'", `color = '${color}'`)
    .replace(/strokeWidth = [\d.]+/, (value) => (stroke == null ? value : 'strokeWidth = ' + stroke))
  return (original ? '/* ' + license.trim() + ' */\n' : '') + source
}

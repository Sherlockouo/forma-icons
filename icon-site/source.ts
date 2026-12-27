import type { IconItem } from 'forma-icons-react/catalog'
import license from '../LICENSE?raw'

import { sources } from 'forma-icons-react/sources'

export function sourceFor(icon: IconItem, size: number, stroke: number | undefined, color: string) {
  const original = icon.category === 'Forma Icons'
  const source = sources[icon.id]
    .replace(/size = 24/, 'size = ' + size)
    .replace("color = 'currentColor'", `color = '${color}'`)
    .replace(/strokeWidth = [\d.]+/, (value) => (stroke == null ? value : 'strokeWidth = ' + stroke))
  return (original ? '/* ' + license.trim() + ' */\n' : '') + source
}

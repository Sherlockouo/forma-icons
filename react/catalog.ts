import * as components from './index.js'
import { iconGroups } from './keywords.js'
import { iconFlows, type IconName } from './flows.js'

const originals = new Set<IconName>([
  'ArrowLeft',
  'ArrowRight',
  'Book',
  'Bookmark',
  'Check',
  'Columns',
  'Copy',
  'Dashboard',
  'Grid',
  'Heart',
  'Landscape',
  'Mute',
  'Play',
  'ShoppingBag',
  'TrendingUp',
  'Undo2',
  'Volume',
  'X',
])
const brands = new Set<string>(Object.keys(iconGroups.平台品牌))
export const groups = Object.keys(iconGroups)
export type IconItem = {
  id: IconName
  title: string
  kind: 'icon'
  note: string
  detail: string
  directory: 'forma' | 'extra' | 'brands'
  category: string
  Demo: typeof components.Home
}
export const icons: IconItem[] = Object.entries(iconGroups).flatMap(([detail, entries]) =>
  Object.entries(entries).map(([id, note]) => ({
    id: id as IconName,
    Demo: components[id as IconName],
    title: id,
    category: originals.has(id as IconName) ? 'Forma Icons' : brands.has(id) ? '平台图标' : '扩展图标',
    directory: originals.has(id as IconName) ? 'forma' : brands.has(id) ? 'brands' : 'extra',
    kind: 'icon' as const,
    detail,
    note,
  })),
)

// 首屏覆盖常用页面操作。其余图标和各流程仍按各自的定义顺序展示。
const common: IconName[] = [
  'Home',
  'Search',
  'Menu',
  'User',
  'Bell',
  'Settings',
  'Heart',
  'ShoppingCart',
  'ArrowLeft',
  'ArrowRight',
  'ChevronDown',
  'X',
  'Plus',
  'Check',
  'Edit',
  'Trash',
  'Mail',
  'MessageCircle',
  'Send',
  'Share',
  'Bookmark',
  'Star',
  'Calendar',
  'MapPin',
  'Lock',
  'Eye',
  'CreditCard',
  'Package',
  'Folder',
  'Upload',
  'Download',
  'Copy',
]
const ranks = new Map<string, number>(common.map((id, i) => [id, i]))
icons.sort((a, b) => (ranks.get(a.id) ?? common.length) - (ranks.get(b.id) ?? common.length))

const iconByName = new Map(icons.map((item) => [item.id, item]))
export const flows = new Map(
  Object.entries(iconFlows).map(([name, ids]) => [name, ids.map((id) => iconByName.get(id)!)]),
)

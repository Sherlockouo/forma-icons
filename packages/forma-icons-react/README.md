# forma-icons-react

在 React 项目中安装下载的本地包。使用 TypeScript 时请同时安装匹配 React 版本的 `@types/react`。

```sh
npm install ./forma-icons-react-0.2.0.tgz
```

```tsx
import { Home, Search, GitHub, WeChat } from 'forma-icons-react'

export function Toolbar() {
  return (
    <nav>
      <a aria-label="首页" href="/"><Home size={24} /></a>
      <button aria-label="搜索"><Search size={20} strokeWidth={2.5} /></button>
      <GitHub aria-label="GitHub" />
      <WeChat color="#07c160" aria-label="微信" />
    </nav>
  )
}
```

ESM 打包器可移除未使用的导出。也可直接导入单个模块。

```tsx
import { GitHub } from 'forma-icons-react/icons/GitHub'
import type { IconProps, IconName } from 'forma-icons-react'
```

如果图标名来自接口或配置，可从独立的动态入口按字符串加载。它会为打包器提供异步模块列表，首次显示某个图标时才加载该模块。名称已知时优先使用上面的静态导入。

```tsx
import type { IconName } from 'forma-icons-react'
import { DynamicIcon } from 'forma-icons-react/dynamic'

export function ProviderIcon({ name }: { name: IconName }) {
  return <DynamicIcon name={name} size={20} fallback={null} />
}
```

默认 24px、跟随文字颜色、对辅助技术隐藏。可传入标准 SVG 属性，包含 `className`、`aria-label` 和 `aria-labelledby`。请避免动态索引整个包的命名空间，以便打包器确定要保留的图标。

原始 Forma Icons 的许可见 LICENSE-Forma。平台图标为 Forma 风格的非官方单色重绘，用于标识对应服务。商标归各自权利人所有。

需要构建图标浏览器时，`forma-icons-react/names` 导出图标名称数组 `iconNames`。从 `forma-icons-react/catalog` 动态导入 `icons`、`groups` 和 `flows`，从 `forma-icons-react/sources` 动态导入 `sources` 可查看独立 TSX 源码。日常页面使用命名导入即可。

# forma-icons-react

[图标预览](https://forma-icons-98qg.vercel.app/) · [GitHub](https://github.com/Sherlockouo/forma-icons) · [制作图标](https://github.com/Sherlockouo/forma-icons/blob/main/CONTRIBUTING.md)

560 个 React SVG 组件，提供 TypeScript 声明、ESM 命名导出和独立的动态加载入口。React 17+ 由项目提供。使用 TypeScript 时安装与项目 React 对应的 `@types/react`。

## 安装

```sh
npm install forma-icons-react
```

## 按名称使用

```tsx
import { Home, Search, GitHub, WeChat } from 'forma-icons-react'

export function Toolbar() {
  return (
    <nav>
      <a aria-label="首页" href="/"><Home size={24} /></a>
      <button type="button" aria-label="搜索"><Search size={20} strokeWidth={2.5} /></button>
      <GitHub aria-label="GitHub" />
      <WeChat color="#07c160" aria-label="微信" />
    </nav>
  )
}
```

名称区分大小写。可在图标站点击图标复制导入语句和 JSX，或先收藏，再在「安装 React 包」复制一组图标的导入语句。

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| `size` | `24` | 同时设置宽高，可传数字或 `"1em"` |
| `color` | `currentColor` | 随文字颜色变化，也可传入 CSS 颜色 |
| `strokeWidth` | 按图标设计 | 调整主描边，部分细节保留独立的线宽 |
| `aria-label` / `aria-labelledby` | 未设置 | 默认隐藏装饰图标，设置名称后以图片语义呈现 |

支持 `className`、`style` 等标准 SVG 属性。纯图标按钮请给按钮命名，按钮已经有可见文字时保持图标为装饰即可。

## 按需加载

常规页面使用上面的命名导入。支持 tree shaking 的打包器可以移除未使用的图标。也可以直接导入单个模块。

```tsx
import { GitHub } from 'forma-icons-react/icons/GitHub'
import type { IconProps } from 'forma-icons-react'

export function RepoIcon(props: IconProps) {
  return <GitHub size={20} {...props} />
}
```

如果名称来自接口或配置，可使用独立的动态入口。每个图标首次使用时加载对应模块。加载期间或名称不存在时显示 `fallback`。只有需要运行时选择时才引入这个入口，打包器可能为候选图标生成多个异步文件。

```tsx
import type { IconName } from 'forma-icons-react'
import { DynamicIcon } from 'forma-icons-react/dynamic'

export function ProviderIcon({ name }: { name: IconName }) {
  return <DynamicIcon name={name} size={20} fallback={null} />
}
```

## 构建图标选择器

`forma-icons-react/names` 提供名称数组 `iconNames`。需要完整目录时再加载 `forma-icons-react/catalog`，其中 `icons` 包含全部组件、分类与关键词，`flows` 是按工作流程组织的 Map。独立源码位于 `forma-icons-react/sources` 的 `sources` 对象中。

```ts
const { icons } = await import('forma-icons-react/catalog')
const social = icons.filter(icon => icon.detail === '平台品牌')
```

绘制、注册搜索词、生成组件和验证步骤见 [图标制作指南](https://github.com/Sherlockouo/forma-icons/blob/main/CONTRIBUTING.md)。

MIT。分发时保留许可声明。平台图标是非官方的单色重绘，商标归各自权利人所有。

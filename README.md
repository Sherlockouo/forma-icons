# Forma Icons

[浏览图标](https://forma-icons-98qg.vercel.app/) · [npm](https://www.npmjs.com/package/forma-icons-react) · [制作新图标](CONTRIBUTING.md) · [SVG 文件](icons) · [React 源码](react)

560 枚圆角图标，覆盖 17 个分类、31 个使用流程和 120 个平台标识。图标采用 24 × 24 画布，默认继承文字颜色。

[![Forma Icons 图标站](docs/forma-icons.png)](https://forma-icons-98qg.vercel.app/?icon=GitHub)

## 使用图标

在已有 React 项目中安装。包名是 `forma-icons-react`，组件名区分大小写。

```sh
npm install forma-icons-react
```

```tsx
import { Home, Search, GitHub } from 'forma-icons-react'

export function Toolbar({ onSearch }: { onSearch: () => void }) {
  return (
    <nav>
      <a href="/" aria-label="首页"><Home size={20} /></a>
      <button type="button" onClick={onSearch}>
        <Search size={18} strokeWidth={2.5} /> 搜索
      </button>
      <a href="https://github.com/Sherlockouo/forma-icons" aria-label="GitHub">
        <GitHub size="1.5em" color="#2563eb" />
      </a>
    </nav>
  )
}
```

在 [图标站](https://forma-icons-98qg.vercel.app/) 按 `/` 搜索中文或英文，例如「微信」或 `credit-card`。点击目标图标，调整尺寸、颜色和线宽。右侧两个代码框分别复制导入语句和 JSX。要导入多枚图标，先点书签收藏，再打开「安装 React 包」复制合并的导入语句。

| 场景 | 推荐方式 |
| --- | --- |
| 代码里已知组件名 | `import { WeChat, GitHub } from 'forma-icons-react'`，支持移除未使用导出的 ESM 打包器会保留所选组件和共享渲染函数 |
| 直接加载一个模块 | `import { WeChat } from 'forma-icons-react/icons/WeChat'`，适合没有打包器做 tree shaking 的环境 |
| 运行时按名称加载 | 从 `forma-icons-react/dynamic` 引入 `DynamicIcon`，用法见 [React 包文档](packages/forma-icons-react/README.md) |
| 普通 HTML 或设计工具 | 在站点复制 SVG，或从 [icons](icons) 取文件。内联 SVG 可继承页面文字颜色 |

`size` 默认是 24，接受数字或 CSS 长度。每枚图标有自己的默认线宽。传入 `strokeWidth` 可覆盖外轮廓线宽。支持 `className`、`style` 等 SVG 属性。装饰图标默认对辅助技术隐藏，纯图标按钮请在按钮上标注操作名。独立表意的图标可直接传 `aria-label`。

## 制作图标

[制作指南](CONTRIBUTING.md) 以新增包裹图标为例，包含可运行的 SVG、命名、注册、预览、校验和提交步骤。修改 [SVG](icons)、[搜索词](react/keywords.ts) 和 [流程](react/flows.ts) 后，从仓库根目录运行：

```sh
npm ci
npm run generate
npm run dev
```

## 构建和验证

使用 Node.js 22.17 或更高的兼容版本。运行下面的命令前先安装依赖。

```sh
npm test
npm run test:package
npm run build
npx playwright install chromium
npm run test:site
```

- `npm test` 检查 SVG、生成文件、类型、组件和流程。`npm run test:package` 在临时项目检验真实安装内容、按需导入、动态加载和打包体积。
- `npm run build` 生成 npm 包的 ESM、类型声明及独立网站。Vercel 从仓库根目录构建并发布 `dist/`。运行 `npm run preview` 查看生产构建。
- React 包位于 [packages/forma-icons-react](packages/forma-icons-react)。[发布说明](CONTRIBUTING.md#发布新版本) 包含从 GitHub 推送到 npm 安装验证的完整步骤。

## 许可

[MIT](LICENSE)。再分发时保留版权及许可声明。平台标识为非官方的 Forma 风格重绘，商标归各自权利人所有。

# 制作 Forma 图标

以新增 `ParcelPlus` 为例。示例用于演练，不在当前 560 枚正式图标中。动手前先在图标站查找相近图形，确定现有图标无法表达的操作。

## 1. 准备环境

在独立的 `forma-icons` 仓库内使用 Node.js 22.17+ 和 npm。

```sh
git switch -c feat/parcel-plus
npm ci
```

组件名使用 PascalCase，文件名使用小写短横线。比如 `ParcelPlus` 对应 `icons/parcel-plus.svg`，`GitHub` 对应 `icons/git-hub.svg`。名称同时用于导入、收藏和分享链接。重命名会影响使用者。

## 2. 绘制 SVG

创建 `icons/parcel-plus.svg`，复制下面的完整示例。可以先在 Figma 等工具里画形状，再把路径整理成这个格式。

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
  <path d="M9 20l-6-3V7l9-4 9 4v4M3 7l9 5 9-5M12 12v4" />
  <path d="M18 14v7m-3.5-3.5h7" />
</svg>
```

- 保持根元素的属性顺序和换行。画布是 24 × 24，圆端圆角，以 3.2 为起点，根据内白调整。示例线宽为 2.8，给右下角的加号留出空间。含描边的图形应留在画布内，优先留 1–2 个单位的边距。
- 每行放一个自闭合的 `path`、`circle`、`ellipse` 或 `rect`，缩进两个空格。可在局部调整 `stroke-width`。实心点使用 `fill="currentColor"` 和 `stroke="none"`。
- 只允许以中心点为轴的旋转，例如 `transform="rotate(60 12 12)"`。把其他变换烘焙到路径。移除字体、外部资源、脚本和设计工具生成的附加属性。
- 只提交有权按 MIT 许可分发的图形。平台标识归入「平台品牌」，在小尺寸下保留品牌识别特征。

## 3. 注册分类和搜索词

在 [react/keywords.ts](react/keywords.ts) 的 `购物支付` 对象里增加一行。首词是中文显示名，后面放空格分隔的同义词与英文关键词。每个名称只放在一个分类里。

```ts
ParcelPlus: '新增包裹 新建快递 发货 parcel add shipping',
```

在 [react/flows.ts](react/flows.ts) 的 `物流售后` 数组里把 `'ParcelPlus',` 插到 `'Package',` 前面。一个图标可以加入多个相关流程，每个流程中出现一次。

## 4. 生成和预览

```sh
npm run generate
npm run dev
```

生成器会创建 `react/ParcelPlus.tsx`，并更新 `react/index.ts` 和 `react/names.ts`。这些文件随 SVG 一起提交。修改图形请回到 SVG，再次生成并重新启动开发服务。删除图标时，同步清理对应 SVG、TSX、分类和流程条目。

打开终端打印的本地网址，搜索「新增包裹」和 `parcel-plus`。与 `Package` 和 `PackageCheck` 并排对比 16、20、24、32px 的轮廓、重心、内白和加号位置。深浅主题都要看。测试换色、复制 SVG、复制独立 TSX 和导入语句。

## 5. 检查和提交

```sh
npm test
npm run test:package
npm run build
npx playwright install chromium
npm run test:site
git add icons/parcel-plus.svg react/ParcelPlus.tsx react/index.ts react/names.ts react/keywords.ts react/flows.ts
git diff --cached --check
```

本机已安装 Chrome 时可改用 `BROWSER_CHANNEL=chrome npm run test:site`。遇到 `duplicate glyph` 请检查渲染结果是否与另一枚相同，遇到 `is stale` 请重新生成。提交 PR 时说明使用场景、与相近图标的差别、验证结果及小尺寸截图。等待审阅后合并到 main。

## 发布新版本

仅供维护者使用。根项目是私有构建工程，公开包名为 `forma-icons-react`。

1. 在 `packages/forma-icons-react/package.json` 更新版本号，运行 `npm install` 同步锁文件。跑完上一节的全部测试。
2. 在包目录执行 `npm publish --dry-run --access public`，检查包名、版本、README、许可和文件清单。确认 `npm whoami` 是有发布权限的账号。
3. 将通过验证的提交推送到 GitHub，核对远端提交，再从干净的工作区执行下面的发布命令。按 npm 提示完成账号验证。

```sh
cd packages/forma-icons-react
npm publish --access public
npm view forma-icons-react version
```

4. 在独立 React 项目运行 `npm install forma-icons-react`，验证命名导入和动态入口。消费项目通过 npm 升级，并提交更新后的锁文件。

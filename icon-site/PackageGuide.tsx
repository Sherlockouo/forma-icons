import { useState } from 'react'
import { Copy, Download } from '../react'
import { importIcons, installCommand, packageFile } from '../src/iconUsage'

export default function PackageGuide({ saved }: { saved: string[] }) {
  const [notice, setNotice] = useState('')
  function code(text: string, label: string) {
    return (
      <button
        className="snippet"
        title={label}
        onClick={async (e) => {
          const el = e.currentTarget.querySelector('code')!
          try {
            await navigator.clipboard.writeText(text)
            setNotice(label.slice(2) + '已复制')
          } catch {
            const range = document.createRange()
            range.selectNodeContents(el)
            document.getSelection()?.removeAllRanges()
            document.getSelection()?.addRange(range)
            setNotice('已选中，请手动复制')
          }
        }}
      >
        <span className="sr-only">{label}</span>
        <code>{text}</code>
        <Copy size={16} />
      </button>
    )
  }
  return (
    <div className="instructions package-guide">
      <h3>1. 下载并安装</h3>
      <p>将安装包放进 React 项目根目录，在同一目录执行下方命令。</p>
      <a className="download-pkg" href={'/' + packageFile} download={packageFile}>
        <Download size={17} />
        {packageFile}
      </a>
      {code(installCommand, '复制安装命令')}
      <h3>2. 按名称导入</h3>
      <p>
        {saved.length
          ? '已把你收藏的图标合并为一行。'
          : '先收藏常用图标，就能在这里一次复制它们的导入语句。'}
      </p>
      {code(importIcons(saved.length ? saved : ['Home', 'WeChat', 'GitHub']), '复制批量导入语句')}
      {code(`<${saved[0] ?? 'Home'} size={20} />`, '复制用法')}
      <p role="status">{notice}</p>
      <details>
        <summary>单图标路径与动态名称</summary>
        {code("import { Home } from 'forma-icons-react/icons/Home'", '复制单图标路径')}
        <p>名称来自配置时可使用独立的动态入口，按需加载对应模块。</p>
        {code("import { DynamicIcon } from 'forma-icons-react/dynamic'", '复制动态入口')}
        {code('<DynamicIcon name="GitHub" size={24} />', '复制动态用法')}
      </details>
    </div>
  )
}

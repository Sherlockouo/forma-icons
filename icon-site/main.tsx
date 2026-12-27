import { createRoot } from 'react-dom/client'
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/bricolage-grotesque'
import mark from '../mark.svg'
import { icons, groups, flows, type IconItem } from 'forma-icons-react/catalog'
import { searchIcons } from '../src/search'
import {
  ArrowLeft,
  Bookmark,
  Book,
  Package,
  Grid,
  Heart,
  Menu,
  Moon,
  Search,
  Sort,
  Sun,
  X,
} from 'forma-icons-react'
import Inspector, { defaults, type Settings } from './Inspector'
import PackageGuide from './PackageGuide'
import './style.css'

const categories = new Map(
  groups.map((group) => [group, icons.filter((icon) => icon.detail === group)]),
)
const storageKey = 'forma.icons.saved'
const params = new URLSearchParams(location.search)
const initialIcon = icons.find((i) => i.id === params.get('icon'))
function readSettings(): Settings {
  const size = Number(params.get('size'))
  const stroke = Number(params.get('stroke'))
  const color = params.get('color') ?? ''
  return {
    size: Number.isInteger(size) && size >= 12 && size <= 96 ? size : defaults.size,
    stroke: stroke >= 1 && stroke <= 4.5 ? stroke : undefined,
    color: /^#[0-9a-f]{6}$/i.test(color) ? color : defaults.color,
  }
}
const narrow = matchMedia('(max-width: 980px)')

function savedIcons(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return icons.filter((i) => Array.isArray(ids) && ids.includes(i.id)).map((i) => i.id)
  } catch {
    return []
  }
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(event) => {
        if (event.target === ref.current) close()
      }}
    >
      <div>{children}</div>
    </dialog>
  )
}

type SelectIcon = (item: IconItem) => void
const Tile = memo(function Tile({
  item,
  active,
  saved,
  select,
}: {
  item: IconItem
  active: boolean
  saved: boolean
  select: SelectIcon
}) {
  const title = item.note.split(' ')[0]
  return (
    <button
      title={title + ' · ' + item.id}
      aria-label={item.id + ' ' + title}
      aria-pressed={active}
      onClick={() => select(item)}
    >
      <item.Demo size={29} />
      <span>{item.id}</span>
      {saved && <Bookmark className="marker" size={11} fill="currentColor" />}
    </button>
  )
})

const IconGrid = memo(function IconGrid({
  items,
  active,
  saved,
  select,
}: {
  items: IconItem[]
  active?: IconItem
  saved: ReadonlySet<string>
  select: SelectIcon
}) {
  return (
    <div className="icons">
      {items.map((item) => (
        <Tile
          key={item.id}
          item={item}
          active={active === item}
          saved={saved.has(item.id)}
          select={select}
        />
      ))}
    </div>
  )
})

function App() {
  const [mode, setMode] = useState<'分类' | '流程'>('分类')
  const [section, setSection] = useState('全部图标')
  const [search, setSearch] = useState('')
  const [alpha, setAlpha] = useState(false)
  const [active, setActive] = useState(initialIcon ?? icons[0])
  const [modal, setModal] = useState(initialIcon && narrow.matches ? '预览' : '')
  const [dark, setDark] = useState(false)
  const [saved, setSaved] = useState(savedIcons)
  const [settings, update] = useState<Settings>(readSettings)
  const [problem, setProblem] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const nav = mode === '分类' ? categories : flows
  const savedSet = useMemo(() => new Set(saved), [saved])
  const favorites = useMemo(() => icons.filter((i) => savedSet.has(i.id)), [savedSet])
  const items = section === '我的收藏' ? favorites : (nav.get(section) ?? icons)
  const shown = useMemo(() => searchIcons(items, search, alpha), [items, search, alpha])
  const select = useCallback((item: IconItem) => {
    setActive(item)
    if (narrow.matches) setModal('预览')
  }, [])
  const selected = shown.includes(active) ? active : shown[0]

  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if (modal || e.altKey || e.metaKey || e.ctrlKey || e.isComposing) return
      if (e.key === '/' && e.target !== input.current) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [modal])

  useEffect(() => {
    const url = new URL(location.href)
    if (selected) url.searchParams.set('icon', selected.id)
    else url.searchParams.delete('icon')
    for (const [name, value] of Object.entries(settings)) {
      if (value == null || value === defaults[name as keyof typeof defaults])
        url.searchParams.delete(name)
      else url.searchParams.set(name, String(value))
    }
    if (settings.stroke == null) url.searchParams.delete('stroke')
    history.replaceState(null, '', url)
  }, [selected, settings])

  function toggle() {
    const next = saved.includes(selected.id)
      ? saved.filter((id) => id !== selected.id)
      : [...saved, selected.id]
    setSaved(next)
    if (section === '我的收藏') setModal('')
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      setProblem('浏览器存储不可用，收藏仅在本页有效')
    }
  }
  function choose(name: string) {
    setSection(name)
    setSearch('')
    setModal('')
    window.scrollTo(0, 0)
  }
  function close() {
    setModal('')
  }
  const filters = (
    <div className="filters">
      <div className="tabs">
        {(['分类', '流程'] as const).map((name) => (
          <button
            key={name}
            aria-pressed={mode === name}
            onClick={() => {
              setMode(name)
              setSection('全部图标')
              setSearch('')
              window.scrollTo(0, 0)
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <nav aria-label={'按' + mode + '浏览'}>
        <button aria-pressed={section === '全部图标'} onClick={() => choose('全部图标')}>
          <Grid size={17} />
          全部图标<small>{icons.length}</small>
        </button>
        {[...nav.entries()].map(([name, entries]) => {
          const Symbol = entries[0].Demo
          return (
            <button key={name} aria-pressed={section === name} onClick={() => choose(name)}>
              <Symbol size={17} strokeWidth={2.5} />
              {name}
              <small>{entries.length}</small>
            </button>
          )
        })}
      </nav>
    </div>
  )
  const inspector = selected && (
    <Inspector
      key={selected.id}
      item={selected}
      saved={saved.includes(selected.id)}
      toggle={toggle}
      settings={settings}
      update={update}
      close={modal === '预览' ? close : undefined}
    />
  )
  return (
    <div className={'site' + (dark ? ' dark' : '')}>
      <header>
        <div className="frame">
          <button
            className="logo"
            onClick={() => {
              setMode('分类')
              setActive(icons[0])
              choose('全部图标')
            }}
          >
            <img alt="" src={mark} />
            Forma <span>Icons</span>
          </button>
          <div className="toplinks">
            <button
              className="install"
              aria-label="安装 React 包"
              title="安装 React 包"
              onClick={() => setModal('安装 React 包')}
            >
              <Package size={17} />
              <span>安装 React 包</span>
            </button>
            <button
              aria-pressed={section === '我的收藏'}
              title="我的收藏"
              aria-label="我的收藏"
              onClick={() => choose(section === '我的收藏' ? '全部图标' : '我的收藏')}
            >
              <Bookmark size={17} />
              <span>我的收藏</span>
              {saved.length > 0 && <b>{saved.length}</b>}
            </button>
            <button aria-label="使用指南" title="使用指南" onClick={() => setModal('使用指南')}>
              <Book size={18} />
              <span>使用指南</span>
            </button>
            <button
              aria-label={dark ? '切换浅色' : '切换深色'}
              className="square"
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={20} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>
      <div className="frame workspace">
        <aside aria-label="筛选图标" className="left">
          {filters}
        </aside>
        <main>
          <div className="searchbar">
            <button className="compact" onClick={() => setModal('筛选图标')}>
              <Menu size={18} />
              筛选
            </button>
            <label className="search">
              <Search size={21} strokeWidth={2.6} />
              <input
                aria-label="搜索图标"
                placeholder="搜索图标名称或用途…"
                value={search}
                ref={input}
                onChange={(e) => {
                  setSearch(e.target.value)
                  window.scrollTo(0, 0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearch('')
                }}
              />
              {search ? (
                <button
                  aria-label="清除搜索"
                  onClick={() => {
                    setSearch('')
                    input.current?.focus()
                  }}
                >
                  <X size={17} />
                </button>
              ) : (
                <kbd>/</kbd>
              )}
            </label>
          </div>
          <div className="heading">
            <h1>{section}</h1>
            <small role="status">{shown.length}</small>
            <button title="切换排序" aria-pressed={alpha} onClick={() => setAlpha(!alpha)}>
              <Sort size={15} />
              {alpha ? '名称排序' : '默认排序'}
            </button>
          </div>
          {section === '我的收藏' && saved.length > 0 && (
            <button className="batch" onClick={() => setModal('安装 React 包')}>
              批量导入 {saved.length} 枚收藏
            </button>
          )}
          {problem && <p role="alert">{problem}</p>}
          <IconGrid items={shown} active={selected} saved={savedSet} select={select} />
          {!shown.length && (
            <div className="empty">
              {section === '我的收藏' && !saved.length ? (
                <>
                  <Heart size={36} />
                  <h2>还没有收藏</h2>
                  <p>选中图标后，点书签即可收藏。</p>
                </>
              ) : (
                <>
                  <Search size={36} />
                  <h2>没有匹配的图标</h2>
                  <p>试试「登录」「购物车」或「chevron」。</p>
                </>
              )}
              <button onClick={() => choose('全部图标')}>
                <ArrowLeft size={16} />
                查看全部图标
              </button>
            </div>
          )}
        </main>
        <aside aria-label="预览与导出" className="right">
          {selected ? inspector : <p>选择图标进行预览</p>}
        </aside>
      </div>
      {modal && (
        <Modal title={modal} close={close}>
          {modal === '预览' ? (
            inspector
          ) : (
            <>
              <div className="line modal-title">
                <h2>{modal}</h2>
                <button aria-label="关闭" onClick={close}>
                  <X size={18} />
                </button>
              </div>
              {modal === '安装 React 包' ? (
                <PackageGuide saved={favorites.map((i) => i.id)} />
              ) : modal === '筛选图标' ? (
                filters
              ) : (
                <div className="instructions">
                  <h3>查找和收藏</h3>
                  <p>
                    按 /
                    搜索中英文名称或用途。切换到「流程」可以依次查看登录、支付等场景的图标。收藏保存在本机浏览器中。
                  </p>
                  <h3>调整和导出</h3>
                  <p>
                    选择图标后调整尺寸、线宽与颜色。预览图放大展示，导出文件按设置的像素尺寸生成。第一个色块会让图标跟随文字颜色。
                  </p>
                  <h3>在项目中使用</h3>
                  <p>
                    点击页头的「安装 React 包」，按提示安装后即可复制导入语句。也可复制 SVG
                    或独立组件。纯图标按钮请添加操作名称。
                  </p>
                  <p>
                    包含 18 枚{' '}
                    <a
                      href="https://github.com/Sherlockouo/forma-icons"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Forma Icons
                    </a>{' '}
                    原图标及 {icons.length - 18} 枚本地扩展。平台图标为非官方的 Forma
                    风格重绘，商标归各自权利人所有。使用原图标时请保留随代码提供的{' '}
                    <a href="/forma.txt">MIT 许可</a>。
                  </p>
                </div>
              )}
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

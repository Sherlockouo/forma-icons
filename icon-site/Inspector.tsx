import { useEffect, useRef, useState } from 'react'
import { Bookmark, Check, Code, Copy, Download, Link, Rotate, X } from 'forma-icons-react'
import type { IconItem } from 'forma-icons-react/catalog'
import { importIcons, iconJsx } from '../src/iconUsage'
import license from '../LICENSE?raw'

const palette = ['currentColor', '#ff542e', '#ed355c', '#8b5cf6', '#2563eb', '#00996b']
const colorNames = ['跟随文字', '橙色', '红色', '紫色', '蓝色', '绿色']
export type Settings = { size: number; stroke?: number; color: string }
export const defaults = { size: 24, color: 'currentColor' }

type Props = {
  item: IconItem
  saved: boolean
  toggle: () => void
  settings: Settings
  update: (value: Settings) => void
  close?: () => void
}

export default function Inspector({ item, saved, toggle, settings, update, close }: Props) {
  const { size, stroke, color } = settings
  const { Demo, id } = item
  const [weight, setWeight] = useState(3.2)
  const picture = useRef<HTMLDivElement>(null)
  const [feedback, setFeedback] = useState('')
  const [manual, setManual] = useState('')
  const fallback = useRef<HTMLTextAreaElement>(null)
  const [pending, setPending] = useState(false)
  useEffect(() => {
    if (stroke == null)
      setWeight(Number(picture.current?.querySelector('svg')?.getAttribute('stroke-width')))
    setFeedback('')
    setManual('')
  }, [item, size, stroke, color])
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 2000)
    return () => clearTimeout(timer)
  }, [feedback])
  useEffect(() => {
    if (manual) fallback.current?.select()
  }, [manual])

  function svgText() {
    const svg = picture.current!.querySelector('svg')!.cloneNode(true) as SVGSVGElement
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    if (color !== 'currentColor') svg.setAttribute('stroke', color)
    return (item.category === 'Forma Icons' ? '<!-- ' + license.trim() + ' -->\n' : '') + svg.outerHTML
  }
  function download() {
    const url = URL.createObjectURL(new Blob([svgText()], { type: 'image/svg+xml' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = id + '.svg'
    anchor.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  async function copy(value: string, label: string) {
    setManual('')
    try {
      await navigator.clipboard.writeText(value)
      setFeedback(label + ' 已复制')
    } catch {
      setManual(value)
      setFeedback('请手动复制所选内容')
    }
  }
  async function copyReact() {
    setPending(true)
    try {
      const { sourceFor } = await import('./source')
      await copy(sourceFor(item, size, stroke, color), 'TSX')
    } catch {
      setFeedback('组件加载失败，请重试')
    } finally {
      setPending(false)
    }
  }
  return (
    <div className="inspector">
      <div className="line">
        <div>
          <h2>{id}</h2>
          <small>
            {item.note.split(' ')[0]} · {item.detail}
          </small>
        </div>
        <button
          className="square favorite"
          aria-label="收藏当前图标"
          aria-pressed={saved}
          onClick={toggle}
        >
          <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
        </button>
        {close && (
          <button className="square" aria-label="关闭预览" onClick={close}>
            <X size={18} />
          </button>
        )}
      </div>
      <div className="picture" ref={picture} style={{ fontSize: Math.round(46 + size * 1.35) }}>
        <Demo color={color} size={size} strokeWidth={stroke} />
        <button
          className="square share"
          aria-label="复制图标链接"
          title="复制图标链接"
          onClick={() => copy(location.href, '链接')}
        >
          <Link size={16} />
        </button>
      </div>
      <div className="line">
        <strong>自定义</strong>
        <button className="reset" onClick={() => update(defaults)}>
          <Rotate size={14} />
          重置
        </button>
      </div>
      <div className="colors">
        {palette.map((c, i) => (
          <button
            key={c}
            aria-pressed={color === c}
            aria-label={colorNames[i]}
            title={colorNames[i]}
            style={{ backgroundColor: c }}
            onClick={() => update({ ...settings, color: c })}
          >
            {color === c && <Check size={14} color={i ? 'white' : 'var(--bg)'} />}
          </button>
        ))}
        <label className="rainbow" style={palette.includes(color) ? undefined : { background: color }}>
          <input
            type="color"
            aria-label="自选颜色"
            value={color === 'currentColor' ? '#191a1c' : color}
            onChange={(e) => update({ ...settings, color: e.target.value })}
          />
        </label>
      </div>
      <label className="range">
        尺寸
        <input
          type="range"
          min="12"
          max="96"
          step="1"
          value={size}
          onChange={(e) => update({ ...settings, size: e.target.valueAsNumber })}
        />
        <span>{size} px</span>
      </label>
      <label className="range">
        线宽
        <input
          type="range"
          min="1"
          max="4.5"
          step="0.05"
          value={stroke ?? weight}
          onChange={(e) => update({ ...settings, stroke: e.target.valueAsNumber })}
        />
        <span>{stroke ?? weight}</span>
      </label>
      <div className="usage">
        <button
          className="snippet"
          title="复制导入语句"
          onClick={() => copy(importIcons([id]), '导入语句')}
        >
          <span className="sr-only">复制导入语句</span>
          <code>
            import {'{ '}
            <b>{id}</b>
            {' }'}
            <br />
            from 'forma-icons-react'
          </code>
          <Copy size={16} />
        </button>
        <button
          className="snippet"
          title="复制 JSX 用法"
          onClick={() => copy(iconJsx(id, settings), 'JSX')}
        >
          <span className="sr-only">复制 JSX 用法</span>
          <code>{iconJsx(id, settings)}</code>
          <Copy size={16} />
        </button>
      </div>
      <div className="actions">
        <button className="primary" onClick={() => copy(svgText(), 'SVG')}>
          <Copy size={17} />
          复制 SVG
        </button>
        <button aria-label="下载 SVG" title="下载 SVG" onClick={download}>
          <Download size={19} />
        </button>
        <button className="tsx" disabled={pending} onClick={copyReact}>
          <Code size={18} />
          {pending ? '载入中…' : '复制 React 组件'}
        </button>
      </div>
      <div role="status">{feedback}</div>
      {manual && <textarea aria-label="手动复制" ref={fallback} readOnly value={manual} />}
      {item.directory === 'brands' && <small className="brand-note">Forma 风格重绘 · 非官方标识</small>}
      {item.category === 'Forma Icons' && (
        <a href="https://github.com/Sherlockouo/forma-icons" target="_blank" rel="noreferrer">
          Forma Icons · MIT ↗
        </a>
      )}
    </div>
  )
}

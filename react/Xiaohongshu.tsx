// Generated from icons/xiaohongshu.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Xiaohongshu({ size = 24, color = 'currentColor', strokeWidth = 1.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 10l-.5 4M5 6v12H4m3-8 .5 4M10 6 9 10h2l-2 4h2m-2 4 2-1m1-10h2m-1 0v10m-1 0h2M16 8h3v4m-4 0h6v5h-1M17 5v14M21.5 7h.01" />
    </svg>
  )
}

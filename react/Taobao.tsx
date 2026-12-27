// Generated from icons/taobao.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Taobao({ size = 24, color = 'currentColor', strokeWidth = 2.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 5l2 1M3 10l2 1m-2 8 3-5m5-11L8 7m2-2h11v12q0 4-4 4m-6-12h6m-8 4h9m-5-4v8m-4-1v2l8-1-1-2" />
    </svg>
  )
}

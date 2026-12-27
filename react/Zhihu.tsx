// Generated from icons/zhihu.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Zhihu({ size = 24, color = 'currentColor', strokeWidth = 2.35, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 4 3 8m1.5-2H11M3 12h8M7.5 6Q8 16 3 20m4-6 4 5M14 6h7v11h-3l-3 3v-3h-1Z" />
    </svg>
  )
}

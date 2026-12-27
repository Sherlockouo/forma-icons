// Generated from icons/feishu.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Feishu({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 7l6 5 6-7 6 1-5 4q-4 9-8 8L3 17l4-2Q3 12 3 7ZM17 14l4-1q-3 6-9 7" />
    </svg>
  )
}

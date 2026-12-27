// Generated from icons/qq.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function QQ({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 10Q6 3 12 3t6.5 7Q23 18 20 17l-2-1q0 2-1 2.5l2 2q-7 1-7 0-1 1-7 0l2-2Q6 18 6 16l-2 1q-3 1 1.5-7ZM6 11q6 2 12 0M10 7.7h.02M14 7.7h.02" />
    </svg>
  )
}

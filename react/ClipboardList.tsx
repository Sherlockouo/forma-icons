// Generated from icons/clipboard-list.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ClipboardList({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 2.7h4q2 0 2 2v0.5999999999999996q0 2 -2 2h-4q-2 0 -2 -2v-0.5999999999999996q0 -2 2 -2ZM7 5H6q-2 0-2 3v10q0 3 3 3h10q3 0 3-3V8q0-3-2-3h-1M9 12h6m-6 4h4" />
    </svg>
  )
}

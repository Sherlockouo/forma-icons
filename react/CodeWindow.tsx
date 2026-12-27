// Generated from icons/code-window.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CodeWindow({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 4h12q3 0 3 3v10q0 3 -3 3h-12q-3 0 -3 -3v-10q0 -3 3 -3ZM9.5 9l-3 3 3 3m5-6 3 3-3 3" />
    </svg>
  )
}

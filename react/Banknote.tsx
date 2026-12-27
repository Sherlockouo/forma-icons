// Generated from icons/banknote.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Banknote({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 5h13q3 0 3 3v8q0 3 -3 3h-13q-3 0 -3 -3v-8q0 -3 3 -3ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM6.2 12h.01M17.8 12h.01" />
    </svg>
  )
}

// Generated from icons/file-search.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FileSearch({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 21H7q-3 0-3-3V6q0-3 3-3h7l5 5v2M11 15a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM18 18l3 3" />
    </svg>
  )
}

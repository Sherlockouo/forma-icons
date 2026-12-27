// Generated from icons/files.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Files({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 3h7q3 0 3 3v8q0 3 -3 3h-7q-3 0 -3 -3v-8q0 -3 3 -3ZM3 8v9q0 4 4 4h8" />
    </svg>
  )
}

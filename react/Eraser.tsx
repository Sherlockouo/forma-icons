// Generated from icons/eraser.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Eraser({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 16q-1.5-1.5 0-3L13 4q1.5-1.5 3 0l4 4q1.5 1.5 0 3l-9 9H8ZM8 9l7 7m-5 4h11" />
    </svg>
  )
}

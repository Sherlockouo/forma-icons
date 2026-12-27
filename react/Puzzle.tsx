// Generated from icons/puzzle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Puzzle({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 4h5q3-4 6 0h5v5q-5 3 0 6v5h-6q-2-5-5 0H4v-5q4-3 0-6Z" />
    </svg>
  )
}

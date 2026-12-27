// Generated from icons/trello.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Trello({ size = 24, color = 'currentColor', strokeWidth = 3.1, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 3h10q4 0 4 4v10q0 4 -4 4h-10q-4 0 -4 -4v-10q0 -4 4 -4ZM8.5 8v8m7-8v4" />
    </svg>
  )
}

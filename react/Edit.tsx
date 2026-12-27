// Generated from icons/edit.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Edit({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 15 15 4a3.55 3.55 0 0 1 5 5L9 20l-6 1ZM13 6l5 5" />
    </svg>
  )
}

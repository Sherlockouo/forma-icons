// Generated from icons/html5.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HTML5({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 3h16l-2 16-6 2-6-2ZM16 7H8l.5 4H16l-.6 4-3.4 1-3-1" />
    </svg>
  )
}

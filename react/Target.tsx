// Generated from icons/target.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Target({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0ZM8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0ZM12 12l9-9m-4 0v4h4" />
    </svg>
  )
}

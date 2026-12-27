// Generated from icons/touch.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Touch({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 8a5 5 0 1 1 10 0M12 7v8l-4-2q-3 1 2 7h8l2-7-8-3" />
    </svg>
  )
}

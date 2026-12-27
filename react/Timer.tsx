// Generated from icons/timer.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Timer({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.5 14a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0ZM9 2.7h6M12 3v3M18 8l2-2m-8 8 3-3" />
    </svg>
  )
}

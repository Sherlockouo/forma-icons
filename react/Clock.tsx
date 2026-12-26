// Generated from icons/clock.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Clock({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="12" cy="12" r="9.2" />
        <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

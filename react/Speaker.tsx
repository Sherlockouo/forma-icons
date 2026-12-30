// Generated from icons/speaker.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Speaker({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="3" />
        <circle cx="12" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="14.5" r="3.5" />
    </svg>
  )
}

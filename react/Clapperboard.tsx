// Generated from icons/clapperboard.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Clapperboard({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3" y="9" width="18" height="11.5" rx="2.5" />
        <path d="M3.5 9L5 4.5l14.5-1.5-1.5 5.5" />
        <path d="M9 4.2l1.5 4.5M14.5 3.6L16 8.2" />
    </svg>
  )
}

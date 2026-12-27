// Generated from icons/bluesky.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Bluesky({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 12C4 0 1 2 4 12l3 1q-5 3 1 7 3 1 4-5 1 6 4 5 6-4 1-7l3-1C23 2 20 0 12 12Z" />
    </svg>
  )
}

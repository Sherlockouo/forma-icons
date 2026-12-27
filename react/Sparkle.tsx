// Generated from icons/sparkle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Sparkle({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10.6 3q0 9 8.4 10-7.5.7-8.4 8Q9.5 14 3 13q7.6-1 7.6-10Zm8.6.3v4M17.2 5.3h4" />
    </svg>
  )
}

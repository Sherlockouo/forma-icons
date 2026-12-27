// Generated from icons/id-card.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function IdCard({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.5 4h13q3 0 3 3v10q0 3 -3 3h-13q-3 0 -3 -3v-10q0 -3 3 -3ZM6.7 10a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0ZM5.5 16q3-4 6 0M15 10h3m-3 4h2" />
    </svg>
  )
}

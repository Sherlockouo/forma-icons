// Generated from icons/share-up.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ShareUp({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 11v6q0 4 4 4h8q4 0 4-4v-6M12 14V3M7 8l5-5 5 5" />
    </svg>
  )
}

// Generated from icons/bell-plus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function BellPlus({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M18.2 12q.3 2.5 1.8 4.2H4q2-2.2 2-6a6 6 0 0 1 6.5-6" />
        <path d="M10 20.2q2 1.2 4 0" />
        <path d="M17.5 4v6M14.5 7h6" />
    </svg>
  )
}

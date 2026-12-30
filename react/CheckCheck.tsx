// Generated from icons/check-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CheckCheck({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.5 12.5l4.2 4.2L15 7.5" />
        <path d="M10.5 16.2l1.2 1.2L21 7.5" />
    </svg>
  )
}

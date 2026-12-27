// Generated from icons/signature.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Signature({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 17Q12-6 12 7q0 3-5 10 9-12 8-4t6-3M4 21h16" />
    </svg>
  )
}

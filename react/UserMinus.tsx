// Generated from icons/user-minus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function UserMinus({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5.1 7a3.9 3.9 0 1 0 7.8 0a3.9 3.9 0 1 0 -7.8 0ZM3 20q0-5.5 6-5.5 3 0 4 1.3M15 17h6" />
    </svg>
  )
}

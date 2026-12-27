// Generated from icons/cookie.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Cookie({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3a9 9 0 1 0 9 9q-4 0-4-4-5 0-5-5ZM8 10h.01M11 16h.01M16 13h.01" />
    </svg>
  )
}

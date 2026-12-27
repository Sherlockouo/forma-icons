// Generated from icons/chrome.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Chrome({ size = 24, color = 'currentColor', strokeWidth = 2.35, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM8.3 12a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0ZM12 8.3h8M9 14 5 7m10 7-4 7" />
    </svg>
  )
}

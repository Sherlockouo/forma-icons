// Generated from icons/keyboard-access.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function KeyboardAccess({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="3.5" />
        <path d="M7.5 12h7.5m-2.5-3l3 3-3 3M17 9v6" />
    </svg>
  )
}

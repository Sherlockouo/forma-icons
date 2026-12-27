// Generated from icons/message-check.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MessageCheck({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 4h10q4 0 4 4v6q0 4-4 4h-7l-6 3V8q0-4 3-4ZM9 11l2 2 5-5" />
    </svg>
  )
}

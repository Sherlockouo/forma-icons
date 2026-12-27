// Generated from icons/mail-open.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MailOpen({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 9l9-6 9 6v9q0 3-3 3H6q-3 0-3-3ZM4 10l8 5 8-5" />
    </svg>
  )
}

// Generated from icons/mail-warning.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MailWarning({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 19H6q-3 0-3-3V8q0-3 3-3h12q3 0 3 3v1M4 7l8 6 8-6m-2 6v3M18 20.5h.02" />
    </svg>
  )
}

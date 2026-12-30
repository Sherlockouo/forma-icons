// Generated from icons/certificate.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Certificate({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M11 19H6q-3 0-3-3V8q0-3 3-3h12q3 0 3 3v3" />
        <path d="M7 9.5h8M7 13.5h4.5" />
        <circle cx="17" cy="15" r="3" />
        <path d="M15.5 17.5V21l1.5-1 1.5 1v-3.5" />
    </svg>
  )
}

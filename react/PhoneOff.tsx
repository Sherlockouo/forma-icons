// Generated from icons/phone-off.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PhoneOff({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 16v-3q0-1 1-1.8 8-6 16 0 1 .8 1 1.8v3h-5l-1-3q-3-1-6 0l-1 3Z" />
    </svg>
  )
}

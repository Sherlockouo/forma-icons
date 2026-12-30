// Generated from icons/scan-eye.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ScanEye({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8V4h4.5M16.5 4H21v4M3 16v4h4.5M16.5 20H21v-4" />
        <path d="M6.5 12q5.5-6.5 11 0-5.5 6.5-11 0Z" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

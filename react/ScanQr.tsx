// Generated from icons/scan-qr.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ScanQr({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M9.5 8h5q1.5 0 1.5 1.5v5q0 1.5 -1.5 1.5h-5q-1.5 0 -1.5 -1.5v-5q0 -1.5 1.5 -1.5Z" />
    </svg>
  )
}

// Generated from icons/scan-face.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ScanFace({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M9 15q3 3 6 0M9 10h.02M15 10h.02" />
    </svg>
  )
}

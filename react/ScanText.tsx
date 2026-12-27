// Generated from icons/scan-text.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ScanText({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M8 9h8m-8 6h6" />
    </svg>
  )
}

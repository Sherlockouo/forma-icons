// Generated from icons/fingerprint.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Fingerprint({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 11a9 8 0 0 1 18 0v3M3 15.5v1m4 3.5q1-3 1-8a4 4 0 0 1 8 0q0 6 1 8M12 12q0 5-.6 9" />
    </svg>
  )
}

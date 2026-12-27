// Generated from icons/upload.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Upload({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 14V3M7 8l5-5 5 5M3.5 16v1.5q0 3 3 3h11q3 0 3-3V16" />
    </svg>
  )
}

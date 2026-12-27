// Generated from icons/paint-bucket.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PaintBucket({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 11l8-8 7 7-8 8-7-7ZM5 3l6 6M4 11h14m2 4q-4 5 0 6 3-1 0-6Z" />
    </svg>
  )
}

// Generated from icons/image-plus.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ImagePlus({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M11 4H7q-4 0-4 4v9q0 4 4 4h10q4 0 4-4v-4M4 17l5-5 4 4 2-2 5 5M18 3v6m-3-3h6" />
    </svg>
  )
}

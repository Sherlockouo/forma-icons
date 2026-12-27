// Generated from icons/images.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Images({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 3h8q3 0 3 3v7q0 3 -3 3h-8q-3 0 -3 -3v-7q0 -3 3 -3ZM3 8v9q0 4 4 4h9M8 13l5-4 7 6" />
    </svg>
  )
}

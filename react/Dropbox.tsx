// Generated from icons/dropbox.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Dropbox({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2 7l5-3 5 3-5 3Zm10 0 5-3 5 3-5 3ZM2 13l5-3 5 3-5 3Zm10 0 5-3 5 3-5 3ZM8 19l4 2 4-2" />
    </svg>
  )
}

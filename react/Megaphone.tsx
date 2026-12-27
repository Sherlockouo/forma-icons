// Generated from icons/megaphone.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Megaphone({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 9l12-5v15L8 14H5a2.5 2.5 0 0 1 0-5ZM8 9v5l2 6" />
    </svg>
  )
}

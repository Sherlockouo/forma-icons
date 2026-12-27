// Generated from icons/crop.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Crop({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 3v12q0 2 2 2h12M3 7h12q2 0 2 2v12" />
    </svg>
  )
}

// Generated from icons/play.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Play({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path fill="currentColor" d="M6.5 6Q6.5 3 9.4 4.7l10 6q2.1 1.3 0 2.6l-10 6Q6.5 21 6.5 18Z" />
    </svg>
  )
}

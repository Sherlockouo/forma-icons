// Generated from icons/file-signature.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FileSignature({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 21H6q-2 0-2-3V6q0-3 3-3h7l5 5M8 9h3m1 8 6-6 3 3-6 6-4 1Z" />
    </svg>
  )
}

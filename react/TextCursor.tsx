// Generated from icons/text-cursor.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TextCursor({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 3h2q4 0 4 4v10q0 4-4 4H6m12-18h-2q-4 0-4 4m0 10q0 4 4 4h2M8 12h8" />
    </svg>
  )
}

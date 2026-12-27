// Generated from icons/outlook.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Outlook({ size = 24, color = 'currentColor', strokeWidth = 2.25, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.5 6h7q2 0 2 2v9q0 2 -2 2h-7q-2 0 -2 -2v-9q0 -2 2 -2ZM5.6 12.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0ZM8 5V3h11v5M14 9h7v11H9M14 14l7-5" />
    </svg>
  )
}

// Generated from icons/mail.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Mail({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 4.5h12q3.5 0 3.5 3.5v8q0 3.5 -3.5 3.5h-12q-3.5 0 -3.5 -3.5v-8q0 -3.5 3.5 -3.5ZM4 7l6.5 5q1.5 1.2 3 0L20 7" />
    </svg>
  )
}

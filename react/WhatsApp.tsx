// Generated from icons/whats-app.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function WhatsApp({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 17a9 9 0 1 1 4 3l-5 1ZM9 8q-2 4 5 7l2-1m-7-6 1 1.5" />
    </svg>
  )
}

// Generated from icons/inbox.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Inbox({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 8l-1 6v6h18v-6l-1-6M4 14h4l2 3h4l2-3h4M12 3v8L8 7m4 4 4-4" />
    </svg>
  )
}

// Generated from icons/messenger.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Messenger({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 17C-1 10 5 3 12 3c12 0 12 17 0 17l-3-.4L5 21ZM7 14l4-4 3 2 3-2" />
    </svg>
  )
}

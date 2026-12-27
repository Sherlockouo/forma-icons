// Generated from icons/settings.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Settings({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM9 5l1-2h4l1 2 2 .9 2.2-.2 2 3.5-1.4 2v1.6l1.4 2-2 3.5-2.2-.2-2 .9-1 2h-4l-1-2-2-.9-2.2.2-2-3.5 1.4-2v-1.6l-1.4-2 2-3.5 2.2.2Z" />
    </svg>
  )
}

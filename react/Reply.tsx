// Generated from icons/reply.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Reply({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 5l-7 7 7 7v-4q7-1 11 3-1-9-11-9Z" />
    </svg>
  )
}

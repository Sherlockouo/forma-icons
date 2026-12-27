// Generated from icons/store.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Store({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 9l2-5h14l2 5q0 5-6 2-3 3-6 0-6 3-6-2ZM5 13v7h14v-7M12 20v-4" />
    </svg>
  )
}

// Generated from icons/type-script.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TypeScript({ size = 24, color = 'currentColor', strokeWidth = 2.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3h18v18H3ZM6 10h5m-2.5 0v7m9-7q-5-1-3 2l2 1q3 3-2 3" />
    </svg>
  )
}

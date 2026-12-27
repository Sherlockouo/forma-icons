// Generated from icons/unity.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Unity({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 4 4 7v6m11-9 5 3v6M6 17l6 4 6-4M4 7l8 5 8-5m-8 5v9" />
    </svg>
  )
}

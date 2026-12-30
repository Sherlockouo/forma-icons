// Generated from icons/text-spacing.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TextSpacing({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 5v14M20 5v14" />
        <path d="M9.5 14l2.5-7 2.5 7M10.3 12h3.4" />
        <path d="M7.5 18.5h9" />
    </svg>
  )
}

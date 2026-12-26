// Generated from icons/share.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Share({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="m7.5 10.5 7.5-4m-7.5 7 7.5 4" />
        <circle cx="5.4" cy="12" r="3" />
        <circle cx="17.9" cy="5.4" r="3" />
        <circle cx="17.9" cy="18.6" r="3" />
    </svg>
  )
}

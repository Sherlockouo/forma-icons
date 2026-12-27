// Generated from icons/mobile.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Mobile({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="5" y="2.6" width="14" height="18.8" rx="3.6" />
        <path d="M11 17.2h2" strokeWidth="2.5" />
    </svg>
  )
}

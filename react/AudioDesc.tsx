// Generated from icons/audio-desc.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function AudioDesc({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3.5" />
        <path d="M6.8 14.5l1.9-5 1.9 5M7.5 13h2.4" />
        <path d="M13.5 9.5h1.8a2.5 2.5 0 0 1 0 5h-1.8Z" />
    </svg>
  )
}

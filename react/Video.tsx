// Generated from icons/video.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Video({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="2.6" y="4.5" width="18.8" height="15" rx="4.6" />
        <path d="M10 9.3Q10 8 11.2 8.7L15.4 11.3Q16.4 12 15.4 12.7L11.2 15.3Q10 16 10 14.7Z" stroke="none" fill="currentColor" />
    </svg>
  )
}

// Generated from icons/star-half.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function StarHalf({ size = 24, color = 'currentColor', strokeWidth = 2.6, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3l3 5.6 6.5 1-4.7 4.6 1.1 6.4L12 17.5l-5.9 3.1 1.1-6.4-4.7-4.6 6.5-1ZM12 4v13" />
    </svg>
  )
}

// Generated from icons/cloud-upload.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CloudUpload({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6.5 18a4.5 4.5 0 0 1-.4-8.8A6.5 6.5 0 0 1 19 10a4.2 4.2 0 0 1-1 8M12 21V12m-3 3 3-3 3 3" />
    </svg>
  )
}

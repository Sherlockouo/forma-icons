// Generated from icons/google-drive.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GoogleDrive({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 4h6l6.5 11-3 5h-13l-3-5ZM9 4l6.5 11M15 4 5.5 20M9 15h12" />
    </svg>
  )
}

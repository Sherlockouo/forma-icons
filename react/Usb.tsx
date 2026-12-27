// Generated from icons/usb.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Usb({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 20V4m-3 3 3-4 3 4M5 10v3l7 5m7-10v3l-7 4M12 21h.02" />
    </svg>
  )
}

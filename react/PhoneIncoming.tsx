// Generated from icons/phone-incoming.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function PhoneIncoming({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 3.5h3.8l1.8 4.6-2.2 2.2q1.8 3.8 5.4 5.4l2.2-2.2 4.6 1.8V19q0 1.5-2.8 1Q4.2 17.5 3.2 6.2q-.2-2.7.8-2.7Z" />
        <path d="M20.5 3.5l-6 6M14.5 4.5v5h5" />
    </svg>
  )
}

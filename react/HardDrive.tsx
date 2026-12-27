// Generated from icons/hard-drive.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function HardDrive({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 12h12q3 0 3 3v2q0 3 -3 3h-12q-3 0 -3 -3v-2q0 -3 3 -3ZM3.5 14l2-8q.5-2 3-2h7q2.5 0 3 2l2 8M16 16h.01" />
    </svg>
  )
}

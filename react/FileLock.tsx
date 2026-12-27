// Generated from icons/file-lock.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FileLock({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8 21H6q-2 0-2-3V6q0-3 3-3h7l5 5M13 14v-2a2.5 2.5 0 0 1 5 0v2M12.5 14h6q2 0 2 2v3q0 2 -2 2h-6q-2 0 -2 -2v-3q0 -2 2 -2Z" />
    </svg>
  )
}

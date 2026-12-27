// Generated from icons/trash-restore.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TrashRestore({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 6h18M9 6V3h6v3M5 7l1 14h12l1-14m-10 7 3-3 3 3m-3-3v6" />
    </svg>
  )
}

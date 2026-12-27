// Generated from icons/split-view.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function SplitView({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M9 4H5q-2 0-2 2v12q0 2 2 2h4M15 4h4q2 0 2 2v12q0 2-2 2h-4M12 3v18" />
    </svg>
  )
}

// Generated from icons/git-commit.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GitCommit({ size = 24, color = 'currentColor', strokeWidth = 2.95, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <circle cx="12" cy="12" r="3.6" />
        <path d="M3 12h5.4M15.6 12H21" />
    </svg>
  )
}

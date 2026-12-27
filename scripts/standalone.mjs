export function standalone(name, file, weight, jsx) {
  return `// Generated from icons/${file} · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ${name}({ size = 24, color = 'currentColor', strokeWidth = ${weight}, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      ${jsx.trim()}
    </svg>
  )
}
`
}

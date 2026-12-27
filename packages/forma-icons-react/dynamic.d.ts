import type { ReactNode } from 'react'
import type { IconProps, IconName } from './index.js'

export declare function DynamicIcon(
  props: Omit<IconProps, 'name'> & { name: IconName; fallback?: ReactNode },
): ReactNode

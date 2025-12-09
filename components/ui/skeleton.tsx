//Core
import * as React from 'react'
//Utils
import { cn } from '@/lib/utils/tailwind/tailwind.util'

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='skeleton'
      className={cn('bg-accent animate-pulse rounded-md', className)}
      {...props}
    />
  )
}

export { Skeleton }

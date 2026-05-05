'use client'

import { Button } from '@/components/ui/button'
import type { ComponentProps, ReactNode } from 'react'

type ButtonProps = ComponentProps<typeof Button>

type StartCtaProps = {
  children: ReactNode
  size?: ButtonProps['size']
  variant?: ButtonProps['variant']
  className?: string
}

export function StartCta({ children, size = 'lg', variant = 'default', className }: StartCtaProps) {
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <a href="#get-started">{children}</a>
    </Button>
  )
}

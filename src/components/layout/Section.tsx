import type { ComponentPropsWithoutRef } from 'react'
import { Container } from './Container'
import type { ContainerSize } from './Container'

export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg'
export type SectionSurface = 'default' | 'subtle' | 'elevated'

export interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  spacing?: SectionSpacing
  size?: ContainerSize
  surface?: SectionSurface
  contained?: boolean
  containerClassName?: string
}

const paddings: Record<SectionSpacing, string> = {
  none: '',
  sm: 'py-[var(--section-y-sm)]',
  md: 'py-[var(--section-y-md)]',
  lg: 'py-[var(--section-y-lg)]',
}

const surfaces: Record<SectionSurface, string> = {
  default: 'bg-transparent',
  subtle: 'bg-surface-secondary/50 border-y border-separator',
  elevated: 'bg-surface border-y border-border',
}

export function Section({
  spacing = 'md',
  size = 'default',
  surface = 'default',
  contained = true,
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={[
        'scroll-mt-24',
        paddings[spacing],
        surfaces[surface],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {contained ? (
        <Container size={size} className={containerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  )
}

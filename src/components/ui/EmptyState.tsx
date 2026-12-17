import { Card } from '@heroui/react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  message: string
  description?: string
  action?: ReactNode
}

function EmptyState({ message, description, action }: EmptyStateProps) {
  return (
    <Card>
      <Card.Content className="flex flex-col items-center gap-3 p-8 text-center">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{message}</p>
          {description ? (
            <p className="text-sm text-muted">{description}</p>
          ) : null}
        </div>
        {action ? <div className="pt-1">{action}</div> : null}
      </Card.Content>
    </Card>
  )
}

export default EmptyState

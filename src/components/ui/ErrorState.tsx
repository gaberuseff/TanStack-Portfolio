import { m } from '#/paraglide/messages'
import { Button, Card } from '@heroui/react'
import { RefreshIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

interface ErrorStateProps {
  message: string
  onRetry?: () => void
  retryLabel?: string
}

function ErrorState({ message, onRetry, retryLabel }: ErrorStateProps) {
  return (
    <Card role="alert">
      <Card.Content className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
        <p className="text-sm font-medium text-muted">{message}</p>
        {onRetry ? (
          <Button variant="outline" size="sm" onPress={onRetry}>
            <HugeiconsIcon
              icon={RefreshIcon}
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{retryLabel ?? m.works_error_retry()}</span>
          </Button>
        ) : null}
      </Card.Content>
    </Card>
  )
}

export default ErrorState

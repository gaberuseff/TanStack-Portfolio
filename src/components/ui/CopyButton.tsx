import { m } from '#/paraglide/messages'
import { Button } from '@heroui/react'
import { Copy01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useEffect, useRef, useState } from 'react'

interface CopyButtonProps {
  value: string
  className?: string
}

function CopyButton({ value, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onPress={() => void handleCopy()}
      className={[
        copied ? 'text-accent' : 'text-muted hover:text-foreground',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <HugeiconsIcon
        icon={copied ? Tick02Icon : Copy01Icon}
        size={15}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span>{copied ? m.contact_action_copied() : m.contact_action_copy()}</span>
    </Button>
  )
}

export default CopyButton

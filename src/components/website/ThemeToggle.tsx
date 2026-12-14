import { m } from '#/paraglide/messages'
import { Button } from '@heroui/react'
import { Moon02Icon, Sun02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

type Theme = 'light' | 'dark'

function applyTheme(next: Theme) {
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(next)
  root.setAttribute('data-theme', next)
  root.style.colorScheme = next

  try {
    window.localStorage.setItem('theme', next)
  } catch {
    // Ignore storage errors in private/restricted browsing modes
  }
}

function ThemeToggle() {
  const handleToggle = () => {
    const isDark = document.documentElement.classList.contains('dark')
    applyTheme(isDark ? 'light' : 'dark')
  }

  return (
    <Button
      isIconOnly
      variant="ghost"
      size="sm"
      onPress={handleToggle}
      aria-label={m.theme_toggle_label()}
      className="text-muted hover:text-foreground"
    >
      <HugeiconsIcon
        icon={Moon02Icon}
        size={17}
        strokeWidth={1.75}
        aria-hidden="true"
        className="[.dark_&]:hidden"
      />
      <HugeiconsIcon
        icon={Sun02Icon}
        size={17}
        strokeWidth={1.75}
        aria-hidden="true"
        className="hidden [.dark_&]:block"
      />
    </Button>
  )
}

export default ThemeToggle

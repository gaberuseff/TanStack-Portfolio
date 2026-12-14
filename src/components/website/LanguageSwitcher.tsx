import { getLocale, setLocale } from '#/paraglide/runtime'
import { Button } from '@heroui/react'
import { Globe02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

function LanguageSwitcher() {
  const locale = getLocale()
  const isArabic = locale === 'ar'
  const nextLocale = isArabic ? 'en' : 'ar'

  return (
    <Button
      variant="ghost"
      size="sm"
      onPress={() => setLocale(nextLocale)}
      aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
      className="gap-1.5 px-2.5 text-sm font-medium text-muted hover:text-foreground"
    >
      <HugeiconsIcon
        icon={Globe02Icon}
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span>{isArabic ? 'EN' : 'العربية'}</span>
    </Button>
  )
}

export default LanguageSwitcher

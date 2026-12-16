import { BRAND_LOGO } from '#/config/constants'
import { m } from '#/paraglide/messages'
import { Link } from '@tanstack/react-router'

interface LogoProps {
  onClick?: () => void
}

function Logo({ onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 font-display text-lg font-bold"
    >
      <img
        src={BRAND_LOGO}
        alt={m.brand_logo_alt()}
        width={32}
        height={32}
        loading="eager"
        decoding="async"
        className="size-8 object-contain"
      />
      <span>{m.brand_name()}</span>
    </Link>
  )
}

export default Logo

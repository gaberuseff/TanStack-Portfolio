import profileImage from '#/assets/gaberusef.webp'
import Logo from '#/assets/logo.webp'

export interface QuickLink {
  label: string
  href: string
  external?: boolean
}

export const PROFILE_IMAGE = profileImage
export const BRAND_LOGO = Logo

export const CORE_STACK = [
  'React',
  'TypeScript',
  'TanStack',
  'Next.js',
  'Supabase',
] as const

export const RESUME_URL = '/resume.pdf'

export const CONTACT = {
  email: 'dev.gaber@gmail.com',
  phone: '+20 150 022 3440',
  whatsapp: 'https://wa.me/201500223440',
} as const

export const SOCIAL_LINKS = {
  github: 'https://github.com/gaberuseff',
  linkedin: 'https://linkedin.com/in/gaberuseff',
  x: 'https://x.com/gaberuseff',
} as const

export const HERO_QUICK_LINKS: QuickLink[] = [
  { label: 'GitHub', href: SOCIAL_LINKS.github, external: true },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, external: true },
  { label: 'Resume', href: RESUME_URL, external: true },
  { label: 'Email', href: `mailto:${CONTACT.email}` },
]

export const FOOTER_CONNECT_LINKS: QuickLink[] = [
  { label: 'GitHub', href: SOCIAL_LINKS.github, external: true },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, external: true },
  { label: 'X', href: SOCIAL_LINKS.x, external: true },
  { label: 'Email', href: `mailto:${CONTACT.email}` },
]

export interface QuickLink {
  label: string
  href: string
  external?: boolean
}

export interface SpecItem {
  label: string
  value: string
  meta?: string
}

export const PROFILE = {
  name: 'Your Name',
  role: 'Frontend Web Engineering',
  headline: 'Frontend engineer building fast, durable web products.',
  bio: 'I design and engineer resilient interfaces and full-stack applications, turning complex product requirements into clear, high-performance software built to last.',
  location: 'Giza, Egypt',
  coreStack: ['React', 'TypeScript', 'TanStack', 'Next.js', 'Supabase'],
  resumeUrl: '/resume.pdf',
} as const

export const CONTACT = {
  email: 'dev.gaber@gmail.com',
  phone: '+20 150 022 3440',
  whatsapp: 'https://wa.me/201500223440',
} as const

export const SOCIAL_LINKS = {
  github: 'https://github.com/username',
  linkedin: 'https://linkedin.com/in/username',
  x: 'https://x.com/username',
} as const

export const HERO_SPECS: SpecItem[] = [
  {
    label: 'Focus',
    value: PROFILE.role,
  },
  {
    label: 'Location',
    value: PROFILE.location,
  },
  {
    label: 'Core stack',
    value: PROFILE.coreStack.join(', '),
  },
]

export const HERO_QUICK_LINKS: QuickLink[] = [
  { label: 'GitHub', href: SOCIAL_LINKS.github, external: true },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, external: true },
  { label: 'Resume', href: PROFILE.resumeUrl, external: true },
  { label: 'Email', href: `mailto:${CONTACT.email}` },
]

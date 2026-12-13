export const site = {
  name: 'FORMA Studio',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
    /\/$/,
    '',
  ),
  email: 'pracownia@forma-studio.example',
  region: 'Małopolska, Podhale, Orawa',
  conceptNote:
    'FORMA Studio to projekt koncepcyjny przygotowany do portfolio. Pracownia, realizacje i dane kontaktowe są fikcyjne, a fotografie wygenerowano z użyciem AI.',
} as const;

export const navigation = [
  { href: '/projekty', label: 'Projekty' },
  { href: '/studio', label: 'Studio' },
  { href: '/oferta', label: 'Oferta' },
  { href: '/proces', label: 'Proces' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;

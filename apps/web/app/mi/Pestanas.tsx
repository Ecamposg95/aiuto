'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Las secciones de la cuenta, como pestañas en píldora. Marca dónde estás. */
export function Pestanas({ secciones }: { secciones: readonly (readonly [string, string])[] }) {
  const ruta = usePathname()
  return (
    <nav className="mt-5 flex flex-wrap gap-2" aria-label="Secciones de tu cuenta">
      {secciones.map(([href, etiqueta]) => {
        const activa = href === '/mi' ? ruta === '/mi' : ruta.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={activa ? 'page' : undefined}
            className={`rounded-full border-px px-4 py-2 text-sm transition ${
              activa ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink-2 hover:border-ink hover:text-ink'
            }`}
          >
            {etiqueta}
          </Link>
        )
      })}
    </nav>
  )
}

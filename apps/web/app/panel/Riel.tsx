'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Seccion = { ruta: string; etiqueta: string; pendientes?: number }

/**
 * El riel de navegación del panel.
 *
 * Es lo que hace que trabajar aquí se sienta como estar dentro de una consola y
 * no visitando páginas sueltas: no se mueve, marca dónde estás, y trae los
 * pendientes a la vista sin que haya que entrar a buscarlos.
 */
export function Riel({
  secciones,
  usuario,
  inicio = '/panel',
  subtitulo = 'Operación',
}: {
  secciones: Seccion[]
  usuario: string
  inicio?: string
  subtitulo?: string
}) {
  const ruta = usePathname()

  return (
    <div className="riel flex h-full flex-col">
      <div className="px-5 pb-4 pt-5">
        <Link href={inicio} className="inline-block">
          <Image src="/aiuto-lockup.png" alt="AIUTO" width={104} height={35} priority />
        </Link>
        <p className="label mt-3 truncate">{subtitulo}</p>
      </div>

      <nav className="flex flex-1 flex-col gap-[2px] pb-3" aria-label="Secciones del panel">
        {secciones.map((s) => {
          // La bandeja sólo está activa en su ruta exacta; las demás, también en
          // sus subrutas, para que editar una vacante siga marcando «Vacantes».
          const activa = s.ruta === inicio ? ruta === inicio : ruta.startsWith(s.ruta)
          return (
            <Link
              key={s.ruta}
              href={s.ruta}
              aria-current={activa ? 'page' : undefined}
              className="riel-enlace justify-between"
            >
              <span>{s.etiqueta}</span>
              {s.pendientes ? (
                <span className="pendientes">
                  {s.pendientes}
                </span>
              ) : null}
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-3 border-t-px border-line px-5 py-4">
        <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-purple-100 text-[13px] font-semibold uppercase text-purple" aria-hidden>
          {usuario.trim().charAt(0)}
        </span>
        <p className="truncate text-sm text-ink">{usuario}</p>
      </div>
    </div>
  )
}

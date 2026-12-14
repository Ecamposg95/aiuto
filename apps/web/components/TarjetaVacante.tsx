import Link from 'next/link'
import type { Vacante, Category } from '@aiuto/db'
import { formatearSueldo, etiquetaModalidad, etiquetaSeguroSocial, diasRestantes } from '@aiuto/core'

/**
 * La tarjeta de una vacante en un listado público (bolsa y perfil de empresa).
 *
 * Sin `company` no se repite el nombre de la empresa: en su propio perfil
 * sobra.
 */
export function TarjetaVacante({
  v,
  ahora,
  titulo = 'h2',
}: {
  v: Vacante & { category: Category; company?: { nombre: string } }
  ahora: Date
  /** Nivel del encabezado, según dónde viva la tarjeta. */
  titulo?: 'h2' | 'h3'
}) {
  const dias = diasRestantes(v.expiraEn, ahora)
  const Titulo = titulo
  return (
    <Link
      href={`/bolsa/${v.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border-px border-line bg-white p-5 transition hover:-translate-y-[2px] hover:border-field hover:shadow-flota"
    >
      {/* La barra de color de la categoría aparece al pasar, como en la portada. */}
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: v.category.color }}
        aria-hidden
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          className="rounded-full px-3 py-1 text-label uppercase"
          style={{ backgroundColor: v.category.colorTint, color: v.category.colorDark }}
        >
          {v.category.corto}
        </span>
        {dias !== null && dias <= 7 && (
          <span className="insignia insignia--riesgo">
            {dias === 0 ? 'Vence hoy' : `Quedan ${dias} días`}
          </span>
        )}
      </div>

      <Titulo className="mt-4 text-h3 transition group-hover:text-purple">{v.puesto}</Titulo>
      <p className="mt-1 text-sm text-ink-2">
        {v.company ? `${v.company.nombre} · ` : ''}{v.ubicacion} · {etiquetaModalidad(v.modalidad)}
      </p>

      <p className="cifras mt-4 text-h4">
        {formatearSueldo(v)}
        {v.sueldoNeto && <span className="ml-2 text-sm font-normal text-ink-2">neto</span>}
      </p>

      {/* Descripción breve y hasta cinco habilidades (máster prompt §7.2). */}
      <p className="mt-2 line-clamp-2 text-sm text-ink-2">{v.descripcion}</p>
      {v.conocimientos.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Habilidades clave">
          {v.conocimientos.slice(0, 5).map((c) => (
            <li key={c} className="rounded-full border-px border-line bg-off px-3 py-[2px] text-[13px] text-ink-2">
              {c}
            </li>
          ))}
        </ul>
      )}

      <div className="flex-1" aria-hidden />
      <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t-px border-line-soft pt-4 text-[13px] text-neutral">
        <li>{etiquetaSeguroSocial(v.seguroSocial, v.seguroSocialPct)}</li>
        <li>
          {v.numEntrevistas}{' '}
          {v.numEntrevistas === 1 ? 'entrevista' : 'entrevistas'}
        </li>
        <li>Cierra en ~{v.diasCierreEsperado} días</li>
      </ul>
    </Link>
  )
}

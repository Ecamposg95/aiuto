import Link from 'next/link'
import type { Metadata } from 'next'
import { formatearSueldo, etiquetaModalidad, etiquetaSeguroSocial, diasRestantes } from '@aiuto/core'
import { vacantesAbiertas, categoriasConVacantes, type FiltrosBolsa } from '@/lib/consultas'
import { BuscadorBolsa } from './BuscadorBolsa'

export const metadata: Metadata = {
  title: 'Bolsa de trabajo',
  description:
    'Vacantes que declaran sueldo, prestaciones, horario y cuántas entrevistas tiene el proceso.',
}

// Las vacantes cambian y vencen: nada de prerenderizado estático.
export const dynamic = 'force-dynamic'

export default async function Bolsa({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; q?: string; modalidad?: string; desde?: string; empresa?: string; ubicacion?: string }>
}) {
  const params = await searchParams
  const filtros: FiltrosBolsa = {
    categoria: params.categoria,
    q: params.q,
    modalidad: params.modalidad,
    desde: params.desde ? Number.parseInt(params.desde, 10) : undefined,
    empresa: params.empresa,
    ubicacion: params.ubicacion,
  }
  const buscando = Boolean(params.q || params.categoria || params.modalidad || params.desde || params.empresa || params.ubicacion)

  const [vacantes, categorias] = await Promise.all([
    vacantesAbiertas(filtros),
    categoriasConVacantes(filtros),
  ])
  const ahora = new Date()

  return (
    <div className="wrap py-7">
      <p className="label">Bolsa de trabajo</p>
      <h1 className="mt-3 text-h1">
        {vacantes.length === 0
          ? buscando
            ? 'Nada que empate con esa búsqueda'
            : 'Todavía no hay vacantes abiertas'
          : `${vacantes.length} ${vacantes.length === 1 ? 'vacante' : 'vacantes'}`}
      </h1>
      <p className="mt-4 max-w-[62ch] text-lead text-ink-2">
        Todas dicen cuánto pagan, qué prestaciones dan y cuántas entrevistas tiene el proceso
        antes de que lo empieces.
      </p>

      <BuscadorBolsa categorias={categorias} actual={params} />

      {vacantes.length === 0 ? (
        <div className="mt-7 border-t-px border-line pt-5">
          {buscando ? (
            <p className="text-ink-2">
              Prueba con menos filtros o con otra palabra.{' '}
              <Link href="/bolsa" className="text-purple underline">
                Ver todas las vacantes
              </Link>
              .
            </p>
          ) : (
            <>
              <p className="max-w-[62ch] text-ink-2">
                Estamos armando el inventario con empresas que ya trabajan con nosotros. Mientras
                llegan las primeras, esto es lo que puedes hacer:
              </p>
              {/* La bolsa vacía es lo primero que ve quien llega en el arranque:
                  no debe ser un callejón sin salida. */}
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {[
                  {
                    href: '/registro',
                    antetitulo: 'Si buscas trabajo',
                    titulo: 'Deja tu cuenta lista',
                    texto:
                      'Con cuenta guardas vacantes y sigues tus postulaciones en un solo lugar cuando empiecen a publicarse.',
                    accion: 'Crear cuenta',
                  },
                  {
                    href: '/empleabilidad',
                    antetitulo: 'Si buscas trabajo',
                    titulo: 'Prepárate mientras tanto',
                    texto:
                      'Asesoría de CV, entrevistas y búsqueda para llegar mejor a la próxima oportunidad.',
                    accion: 'Ver Empleabilidad',
                  },
                  {
                    href: '/empresas/registro',
                    antetitulo: 'Si contratas',
                    titulo: 'Publica las primeras vacantes',
                    texto:
                      'Registra tu empresa; en cuanto el equipo la apruebe puedes publicar con sueldo y prestaciones a la vista.',
                    accion: 'Registrar mi empresa',
                  },
                ].map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="group flex h-full flex-col rounded-[18px] border-px border-line bg-white p-5 transition hover:-translate-y-[2px] hover:border-field hover:shadow-flota"
                    >
                      <span className="label text-neutral">{r.antetitulo}</span>
                      <span className="mt-2 text-h3">{r.titulo}</span>
                      <span className="mt-2 text-ink-2">{r.texto}</span>
                      <span className="flex-1" aria-hidden />
                      <span className="mt-4 text-sm font-medium text-purple">
                        {r.accion} <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {vacantes.map((v) => {
            const dias = diasRestantes(v.expiraEn, ahora)
            return (
              <li key={v.id}>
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

                  <h2 className="mt-4 text-h3 transition group-hover:text-purple">{v.puesto}</h2>
                  <p className="mt-1 text-sm text-ink-2">
                    {v.company.nombre} · {v.ubicacion} · {etiquetaModalidad(v.modalidad)}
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
                        <li key={c} className="rounded-full border-px border-line bg-off px-3 py-[2px] text-[13px] text-ink-2">{c}</li>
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
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

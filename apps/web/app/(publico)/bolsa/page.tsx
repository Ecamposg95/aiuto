import Link from 'next/link'
import type { Metadata } from 'next'
import { vacantesAbiertas, categoriasConVacantes, type FiltrosBolsa } from '@/lib/consultas'
import { BuscadorBolsa } from './BuscadorBolsa'
import { TarjetaVacante } from '@/components/TarjetaVacante'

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
          {vacantes.map((v) => (
            <li key={v.id}>
              <TarjetaVacante v={v} ahora={ahora} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

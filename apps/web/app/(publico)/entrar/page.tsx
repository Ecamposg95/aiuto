import Link from 'next/link'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { prisma } from '@aiuto/db'
import { resumirSueldos } from '@aiuto/core'
import { auth, inicioSegunRol } from '@/auth'
import { vacantePublica } from '@/lib/consultas'
import { FormaEntrar } from './FormaEntrar'

export const metadata: Metadata = { title: 'Entrar', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function Entrar({
  searchParams,
}: {
  searchParams: Promise<{ cambiada?: string }>
}) {
  const { cambiada } = await searchParams
  const sesion = await auth()
  if (sesion?.user) redirect(inicioSegunRol(sesion.user.rol))

  const vacantes = await prisma.vacante.findMany({
    where: vacantePublica(),
    select: { sueldoMin: true, sueldoMax: true, periodicidad: true },
  })
  const sueldos = resumirSueldos(vacantes)

  return (
    <div className="wrap py-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-8">
        <div>
          <h1 className="text-h1">Entrar</h1>
          <p className="mt-3 text-ink-2">Con tu cuenta ves en qué va cada postulación tuya.</p>

          {cambiada === '1' && (
            <p role="status" className="mt-5 rounded-tarjeta border-px border-capital-humano bg-capital-humano-tint p-3 text-sm">
              Listo. Entra con tu contraseña nueva.
            </p>
          )}

          <FormaEntrar />

          <p className="mt-4 text-sm">
            <Link href="/recuperar" className="text-purple underline">
              ¿Olvidaste tu contraseña?
            </Link>
          </p>

          <p className="mt-5 text-sm text-ink-2">
            ¿No tienes cuenta?{' '}
            <Link href="/registro" className="text-purple underline">
              Crea una en un minuto
            </Link>
            . Las del equipo AIUTO se crean a mano.
          </p>
        </div>

        {/* En vez de decoración, lo que hay hoy del otro lado de la puerta. */}
        <aside className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="rounded-[18px] border-px border-line bg-off p-5 sm:p-6">
            {vacantes.length > 0 ? (
              <>
                <p className="label">Mientras tanto, esto es lo que hay abierto</p>
                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="kpi px-4 py-4">
                    <dd className="cifra">{vacantes.length}</dd>
                    <dt className="mt-1 text-ink-2">
                      {vacantes.length === 1
                        ? 'vacante abierta, con sueldo publicado'
                        : 'vacantes abiertas, todas con sueldo publicado'}
                    </dt>
                  </div>
                  {sueldos.suficiente && (
                    <div className="kpi px-4 py-4">
                      <dd className="cifra">{`$${sueldos.mediana.toLocaleString('es-MX')}`}</dd>
                      <dt className="mt-1 text-ink-2">paga la vacante de en medio, al mes</dt>
                    </div>
                  )}
                </dl>
                <Link href="/bolsa" className="btn-secundario mt-5 bg-white">
                  Verlas sin cuenta
                </Link>
              </>
            ) : (
              // Sin vacantes todavía: un "0 vacantes" no le dice nada a nadie.
              <>
                <p className="label">Mientras tanto</p>
                <ul className="mt-5 grid gap-3">
                  {([
                    ['/soluciones', 'Soluciones Empresariales', 'Especialistas en siete áreas para los retos de tu negocio.'],
                    ['/empleabilidad', 'Empleabilidad', 'Asesoría de CV, entrevistas y búsqueda de trabajo.'],
                    ['/empresas/registro', 'Publicar vacantes', 'Registra tu empresa para publicar en la bolsa.'],
                  ] as const).map(([href, titulo, texto]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group block rounded-tarjeta border-px border-line bg-white p-4 transition hover:border-field hover:shadow-tarjeta"
                      >
                        <span className="text-h4 transition group-hover:text-purple">
                          {titulo} <span aria-hidden>→</span>
                        </span>
                        <span className="mt-1 block text-sm text-ink-2">{texto}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

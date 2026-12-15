import Link from 'next/link'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth, inicioSegunRol } from '@/auth'
import { FormaRegistro } from './FormaRegistro'

export const metadata: Metadata = {
  title: 'Crear cuenta',
  description: 'Crea tu cuenta para seguir tus postulaciones sin preguntarle a nadie.',
}
export const dynamic = 'force-dynamic'

/** Lo que cambia por tener cuenta. Escrito como lo diría quien busca trabajo. */
const SIRVE_PARA = [
  [
    'Saber en qué va cada postulación',
    'Sin escribirle a nadie ni quedarte esperando a ciegas.',
  ],
  [
    'Enterarte cuando algo cambia',
    'Te escribimos en cada paso, también cuando la respuesta es no.',
  ],
  [
    'Recuperar lo que ya hiciste',
    'Si te postulaste antes con este mismo correo, tu historial aparece solo.',
  ],
] as const

export default async function Registro() {
  const sesion = await auth()
  if (sesion?.user) redirect(inicioSegunRol(sesion.user.rol))

  return (
    <div className="wrap py-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-8">
        <div>
          <h1 className="text-h1">Crear cuenta</h1>
          <p className="mt-3 text-ink-2">Toma un minuto y no pedimos nada más que esto.</p>

          <FormaRegistro />

          <p className="mt-5 text-sm text-ink-2">
            ¿Ya tienes una?{' '}
            <Link href="/entrar" className="text-purple underline">
              Entra aquí
            </Link>
            . Al registrarte aceptas el{' '}
            <Link href="/privacidad" className="text-purple underline">
              aviso de privacidad
            </Link>
            .
          </p>
        </div>

        <aside className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="rounded-[18px] border-px border-line bg-off p-5 sm:p-6">
            <p className="label">Para qué te sirve</p>
            <ul className="mt-5 grid gap-5">
              {SIRVE_PARA.map(([que, detalle]) => (
                <li key={que} className="flex gap-4">
                  <span
                    className="grid h-[32px] w-[32px] shrink-0 place-items-center rounded-full border-px border-line bg-white text-purple"
                    aria-hidden
                  >
                    ✓
                  </span>
                  <div>
                    <p className="text-h4">{que}</p>
                    <p className="mt-1 max-w-[46ch] text-ink-2">{detalle}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t-px border-line pt-4 text-sm text-ink-2">
              No necesitas cuenta para postularte. La cuenta sirve para no perder el hilo cuando
              son varias.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

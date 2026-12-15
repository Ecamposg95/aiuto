import Link from 'next/link'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth, inicioSegunRol } from '@/auth'
import { FormaRegistroEmpresa } from './FormaRegistroEmpresa'

export const metadata: Metadata = {
  title: 'Registrar empresa',
  description: 'Publica vacantes en la bolsa de AIUTO y contacta directo a quienes se postulan.',
}
export const dynamic = 'force-dynamic'

const COMO_FUNCIONA = [
  ['Registras tu empresa', 'Revisamos que sea una empresa real antes de activarla.'],
  ['Publicas tus vacantes', 'Con sueldo, prestaciones y lo que esperan de la persona. Sin eso no se publica.'],
  ['Hablas directo con los candidatos', 'Ves su perfil, su CV y su pitch, y les escribes desde tu panel.'],
] as const

export default async function RegistroEmpresa() {
  const sesion = await auth()
  if (sesion?.user) redirect(inicioSegunRol(sesion.user.rol))

  return (
    <div className="wrap py-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,30rem)_1fr] lg:gap-8">
        <div>
          <h1 className="text-h1">Registrar tu empresa</h1>
          <p className="mt-3 text-ink-2">
            Para publicar vacantes y gestionar a tus candidatos sin intermediarios.
          </p>
          <FormaRegistroEmpresa />
          <p className="mt-5 text-sm text-ink-2">
            ¿Ya tienes cuenta?{' '}
            <Link href="/entrar" className="text-purple underline">Entrar</Link>
          </p>
        </div>
        {/* Fija al costado mientras se llena el formulario, que es largo. */}
        <aside className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="rounded-[18px] border-px border-line bg-off p-5 sm:p-6">
            <p className="label">Cómo funciona</p>
            <ol className="relative mt-5 grid gap-5">
              {/* La línea que une los pasos. */}
              <span className="absolute bottom-[16px] left-[16px] top-[16px] w-px bg-line" aria-hidden />
              {COMO_FUNCIONA.map(([titulo, texto], i) => (
                <li key={titulo} className="relative flex gap-4">
                  <span className="cifras grid h-[32px] w-[32px] shrink-0 place-items-center rounded-full border-px border-line bg-white text-sm font-medium text-purple">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-h4">{titulo}</p>
                    <p className="mt-1 text-ink-2">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t-px border-line pt-4 text-sm text-ink-2">
              La publicación funciona con una licencia empresarial. Te contamos las condiciones al
              aprobar tu cuenta.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

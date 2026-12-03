import Image from 'next/image'
import Link from 'next/link'
import { exigirCandidato } from '@/lib/sesion'
import { sinLeer } from '@/lib/notificaciones'
import { SalirBoton } from '@/app/panel/SalirBoton'
import { Pestanas } from './Pestanas'

export const dynamic = 'force-dynamic'


export default async function MiLayout({ children }: { children: React.ReactNode }) {
  const usuario = await exigirCandidato()
  const nombre = usuario.nombre ?? usuario.email
  const avisos = await sinLeer(usuario.id)
  const SECCIONES = [
    ['/mi', 'Mis postulaciones'],
    ['/mi/perfil', 'Mi perfil'],
    ['/mi/guardadas', 'Guardadas'],
    ['/mi/avisos', avisos > 0 ? `Avisos (${avisos})` : 'Avisos'],
    ['/bolsa', 'Buscar vacantes'],
  ] as const

  return (
    <>
      <div className="sticky top-0 z-40 border-b-px border-line/70 bg-white/85 backdrop-blur-xl">
        <div className="wrap flex max-w-[78ch] items-center justify-between py-3">
          <Link href="/" className="inline-block">
            <Image src="/aiuto-lockup.png" alt="AIUTO" width={104} height={35} priority />
          </Link>
          <SalirBoton />
        </div>
      </div>
      <div className="wrap max-w-[78ch] py-6">
        <header className="border-b-px border-line pb-5">
          <p className="antetitulo">Tu cuenta en AIUTO</p>
          <p className="mt-2 text-h2">{nombre}</p>
          <Pestanas secciones={SECCIONES} />
        </header>

        <div className="mt-7">{children}</div>
      </div>
    </>
  )
}

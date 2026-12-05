import Link from 'next/link'
import { SitioPublico } from '@/components/SitioPublico'

/**
 * La 404 vive en la raíz y no hereda el layout de (publico); se envuelve a
 * mano para que quien llega por una liga rota tenga menú y pie.
 */
export default function NoEncontrado() {
  return (
    <SitioPublico>
      <div className="wrap max-w-[52ch] py-8">
        <p className="label">Error 404</p>
        <h1 className="mt-3 text-h1">Aquí no hay nada</h1>
        <p className="mt-4 text-lead text-ink-2">
          La página que buscas no existe, o la vacante que tenías guardada ya se cerró. Las
          vacantes de AIUTO viven 30 días (60 si se amplían) y después se retiran solas.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link href="/bolsa" className="btn">
            Ver las vacantes abiertas
          </Link>
          <Link href="/" className="btn-secundario">
            Ir al inicio
          </Link>
        </div>
      </div>
    </SitioPublico>
  )
}

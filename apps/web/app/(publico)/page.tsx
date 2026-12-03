import Link from 'next/link'
import Image from 'next/image'
import { VERTICALES } from '@aiuto/core'
import { BotonWhatsApp, MENSAJES_WHATSAPP } from '@/components/BotonWhatsApp'
import { IconoVertical } from '@/components/IconoVertical'

/**
 * Portada. Sigue siendo el distribuidor de las tres vertientes con el mismo
 * peso (máster prompt §4), con el tono de una startup de talento: portada y
 * cierre en blanco con la luz del isotipo (estilo Atlas Horizon, en claro), como todo el sitio (§3).
 *
 * Nada de cifras de tracción ni precios: lo que se promete aquí es lo que la
 * plataforma ya hace.
 */
const VERTIENTES = [
  {
    num: '01',
    para: 'Para empresas',
    titulo: 'Soluciones para empresas',
    texto: 'Encuentra soluciones profesionales para los desafíos de tu negocio.',
    accion: 'Explorar soluciones',
    ruta: '/soluciones',
    color: '#66a2ba',
  },
  {
    num: '02',
    para: 'Para talento',
    titulo: 'Bolsa de trabajo',
    texto: 'Conecta tu experiencia y talento con nuevas oportunidades profesionales.',
    accion: 'Explorar vacantes',
    ruta: '/bolsa',
    color: '#7cb39a',
  },
  {
    num: '03',
    para: 'Para profesionales',
    titulo: 'Empleabilidad',
    texto: 'Transforma tu perfil profesional y mejora tus oportunidades laborales.',
    accion: 'Mejorar mi empleabilidad',
    ruta: '/empleabilidad',
    color: '#cd5d22',
  },
] as const

/** Lo que la plataforma ya hace, dicho sin tecnicismos. */
const CAPACIDADES = [
  {
    titulo: 'Contacto directo',
    texto: 'La empresa ve el perfil y escribe al candidato dentro de AIUTO. Sin intermediarios ni correos perdidos.',
    color: '#66a2ba',
  },
  {
    titulo: 'Sueldo a la vista',
    texto: 'Cada vacante dice cuánto paga. Nadie pierde tiempo en un proceso que no le conviene.',
    color: '#7cb39a',
  },
  {
    titulo: 'Perfil con video',
    texto: 'Trayectoria, evidencias y un video corto: el talento se presenta como es, no como cabe en un PDF.',
    color: '#572967',
  },
  {
    titulo: 'Nadie se queda esperando',
    texto: 'Si una vacante pasa tres días hábiles sin contactar a nadie, AIUTO lo detecta y da seguimiento.',
    color: '#cd5d22',
  },
] as const

const PASOS = [
  ['Necesidad', 'Nos cuentas qué quieres resolver, con tus palabras.'],
  ['Contacto', 'Una persona de AIUTO te escucha; no un formulario automático.'],
  ['Diagnóstico', 'Entendemos el problema de fondo antes de proponer nada.'],
  ['Especialista', 'Identificamos a quien sabe resolverlo dentro de nuestra red.'],
  ['Propuesta', 'Recibes una propuesta clara, con alcance y condiciones.'],
  ['Ejecución y seguimiento', 'Acompañamos hasta que el resultado se nota.'],
] as const

/** La luz del isotipo, regada detrás de la portada. Decorativa. */
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="reticula reticula--tinta absolute inset-0" />
      <div className="aurora absolute -right-[10%] -top-[20%] h-[70vmax] w-[70vmax] rounded-full opacity-[.16] blur-[110px]"
        style={{ background: 'radial-gradient(circle at 30% 30%, #c20e59 0%, #572967 35%, transparent 65%)' }} />
      <div className="aurora absolute -bottom-[30%] -left-[15%] h-[60vmax] w-[60vmax] rounded-full opacity-[.2] blur-[120px] [animation-delay:-9s]"
        style={{ background: 'radial-gradient(circle at 60% 40%, #66a2ba 0%, #7cb39a 30%, transparent 62%)' }} />
      <div className="absolute right-[18%] top-[30%] h-[28vmax] w-[28vmax] rounded-full opacity-[.14] blur-[90px]"
        style={{ background: 'radial-gradient(circle, #e8b230 0%, #cd5d22 40%, transparent 70%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
    </div>
  )
}

/**
 * Vista de la plataforma, ilustrativa: cómo se ve una vacante con sus
 * postulaciones. Los datos son de muestra y no se leen en voz alta.
 */
function VistaPlataforma() {
  const filas = [
    { nombre: 'Mariana R.', rol: 'Gerente de operaciones', estado: 'Contactada', clase: 'insignia--activa' },
    { nombre: 'Luis A.', rol: 'Gerente de operaciones', estado: 'En revisión', clase: 'insignia--espera' },
    { nombre: 'Sofía T.', rol: 'Gerente de operaciones', estado: 'Nueva', clase: 'insignia--espera' },
  ]
  return (
    <div className="relative" aria-hidden>
      <div className="absolute -inset-6 -z-10 rounded-[32px] opacity-70 blur-[60px]"
        style={{ background: 'linear-gradient(120deg, #66a2ba55, #57296744, #c20e5933)' }} />
      <div className="overflow-hidden rounded-[20px] border-px border-line bg-white shadow-flota">
        <div className="flex items-center gap-2 border-b-px border-line-soft px-4 py-3">
          <span className="h-[10px] w-[10px] rounded-full bg-line" />
          <span className="h-[10px] w-[10px] rounded-full bg-line" />
          <span className="h-[10px] w-[10px] rounded-full bg-line" />
          <span className="ml-3 text-[12px] text-neutral">aiuto.com.mx/reclutamiento</span>
        </div>
        <div className="p-5 sm:pb-[88px]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="antetitulo">Vacante activa</p>
              <p className="mt-1 text-h3">Gerente de operaciones</p>
              <p className="text-sm text-ink-2">Querétaro · Presencial · Sueldo publicado</p>
            </div>
            <span className="insignia insignia--activa insignia--viva">Publicada</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[['Postulaciones', '12'], ['Contactadas', '5'], ['Días sin respuesta', '0']].map(([t, n]) => (
              <div key={t} className="kpi p-3 sm:p-4">
                <p className="text-[26px] font-semibold leading-none tracking-tight cifras">{n}</p>
                <p className="mt-1 text-[12px] text-neutral">{t}</p>
              </div>
            ))}
          </div>
          <ul className="mt-5">
            {filas.map((f) => (
              <li key={f.nombre} className="flex items-center justify-between gap-3 border-t-px border-line-soft py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-purple-100 text-[12px] font-semibold text-purple">
                    {f.nombre.slice(0, 1)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{f.nombre}</p>
                    <p className="text-[12px] text-neutral">Perfil completo · con video</p>
                  </div>
                </div>
                <span className={`insignia ${f.clase}`}>{f.estado}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="vidrio flotar absolute -bottom-5 -left-4 hidden max-w-[240px] border-line bg-white/90 p-4 shadow-flota sm:block">
        <span className="insignia insignia--riesgo">Seguimiento</span>
        <p className="mt-2 text-sm text-ink">3 días hábiles sin contacto: AIUTO avisa antes de que el talento se enfríe.</p>
      </div>
    </div>
  )
}

export default function Inicio() {
  return (
    <>
      {/* ------------------------------------------------------------ portada */}
      <section className="relative isolate overflow-hidden bg-white">
        <Aurora />
        <div className="wrap grid items-center gap-7 pb-7 pt-8 lg:grid-cols-[1.25fr_.75fr] lg:pb-8 lg:pt-[120px]">
          <div>
            <p className="antetitulo flex items-center gap-3">
              <span className="h-px w-6 bg-ink/30" aria-hidden />
              Ecosistema AIUTO
            </p>
            <h1 className="mt-5 max-w-[15ch] text-hero">
              El ecosistema que <span className="texto-espectro font-normal">conecta</span> necesidades con soluciones
            </h1>
            <p className="mt-5 max-w-[52ch] text-lead text-ink-2">
              Empresas que resuelven más rápido, talento que encuentra su lugar y profesionales que
              compiten mejor. La tecnología acelera; el criterio humano acierta.
            </p>
          </div>
          <div className="relative mx-auto hidden w-full max-w-[380px] lg:block" aria-hidden>
            <div className="absolute inset-[12%] rounded-full bg-purple-100 blur-[70px]" />
            <Image src="/aiuto-isotipo.png" alt="" width={520} height={520} priority className="flotar relative drop-shadow-[0_20px_50px_rgba(87,41,103,.18)]" />
          </div>
        </div>

        <div className="wrap pb-8">
          <ul className="grid gap-4 md:grid-cols-3">
            {VERTIENTES.map((v) => (
              <li key={v.ruta}>
                <Link href={v.ruta} className="group flex h-full flex-col rounded-[20px] border-px border-line bg-white/80 p-5 shadow-tarjeta backdrop-blur-xl transition hover:-translate-y-[2px] hover:border-field hover:shadow-flota">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] text-neutral">{v.num}</span>
                    <span className="h-[8px] w-[8px] rounded-full" style={{ backgroundColor: v.color, boxShadow: `0 0 16px ${v.color}` }} />
                  </div>
                  <p className="mt-6 text-[12px] uppercase tracking-[.18em] text-neutral">{v.para}</p>
                  <h2 className="mt-1 text-h3 font-medium text-ink">{v.titulo}</h2>
                  <p className="mt-2 flex-1 text-sm text-ink-2">{v.texto}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-purple">
                    {v.accion}
                    <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ plataforma */}
      <section className="overflow-x-clip">
      <div className="wrap grid items-center gap-8 py-8 lg:grid-cols-2 lg:py-[120px]">
        <div>
          <p className="antetitulo">La plataforma</p>
          <h2 className="mt-3 max-w-[16ch] text-seccion">Contratar y crecer, sin vueltas</h2>
          <p className="mt-4 max-w-[52ch] text-lead text-ink-2">
            AIUTO junta en un solo lugar lo que hoy se pierde entre correos, portales y llamadas.
          </p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {CAPACIDADES.map((c) => (
              <li key={c.titulo} className="border-t-px border-line pt-4">
                <span className="block h-[3px] w-6 rounded-full" style={{ backgroundColor: c.color }} aria-hidden />
                <p className="mt-3 text-h4">{c.titulo}</p>
                <p className="mt-1 text-sm text-ink-2">{c.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/empresas/registro" className="cta cta--tinta">Publicar vacantes <span aria-hidden>↗</span></Link>
            <Link href="/registro" className="cta cta--contorno">Crear mi perfil</Link>
          </div>
        </div>
        <VistaPlataforma />
      </div>
      </section>

      {/* ------------------------------------------------------------ soluciones */}
      <section className="border-y-px border-line bg-off py-8 lg:py-[110px]">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="antetitulo">Soluciones empresariales</p>
              <h2 className="mt-3 max-w-[20ch] text-seccion">¿Qué necesita resolver tu empresa?</h2>
            </div>
            <Link href="/soluciones" className="cta cta--contorno">Ver todas</Link>
          </div>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VERTICALES.map((v, i) => (
              <li key={v.slug} className={i === 0 ? 'sm:col-span-2' : undefined}>
                <Link
                  href={`/soluciones/${v.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border-px border-line bg-white p-5 transition hover:-translate-y-[2px] hover:shadow-flota"
                >
                  <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition group-hover:scale-x-100" style={{ backgroundColor: v.color }} aria-hidden />
                  <IconoVertical trazo={v.icono} color={v.color} />
                  <p className="mt-5 text-h4">{v.nombre}</p>
                  <p className="mt-1 flex-1 text-sm text-ink-2">{v.lema}</p>
                  <span className="mt-4 text-sm font-medium" style={{ color: v.color }}>Ver soluciones →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ método */}
      <section className="wrap py-8 lg:py-[110px]">
        <p className="antetitulo">Cómo trabajamos con empresas</p>
        <h2 className="mt-3 max-w-[22ch] text-seccion">No necesitas saber qué servicio pedir. Cuéntanos qué pasa.</h2>
        <ol className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {PASOS.map(([titulo, texto], i) => (
            <li key={titulo} className="relative border-t-px border-line pt-5">
              <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-rule border-purple bg-white" aria-hidden />
              <p className="font-mono text-[12px] text-purple">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-2 text-h4">{titulo}</p>
              <p className="mt-1 text-sm text-ink-2">{texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ------------------------------------------------------------ cierre */}
      <section className="relative isolate overflow-hidden bg-white">
        <Aurora />
        <div className="wrap py-8 text-center lg:py-[120px]">
          <p className="antetitulo">Tu siguiente movimiento</p>
          <h2 className="mx-auto mt-4 max-w-[18ch] text-seccion">
            Las mejores decisiones empiezan con la <span className="texto-espectro">conexión correcta</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[50ch] text-lead text-ink-2">
            Cuéntanos qué quieres resolver o descubre las vacantes abiertas. Una persona de AIUTO te acompaña.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/contacto" className="cta cta--tinta">Contarnos tu necesidad <span aria-hidden>↗</span></Link>
            <Link href="/bolsa" className="cta cta--contorno">Explorar vacantes</Link>
          </div>
        </div>
      </section>

      <BotonWhatsApp mensaje={MENSAJES_WHATSAPP.inicio} />
    </>
  )
}

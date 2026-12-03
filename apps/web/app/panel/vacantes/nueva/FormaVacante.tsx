'use client'

import { useActionState, useRef } from 'react'
import { crearVacante, editarVacante, type ResultadoAccion } from '@/lib/acciones'

type Categoria = { id: string; nombre: string }

const estadoInicial: ResultadoAccion = { ok: true }

/** Con qué se llena el formulario al pulsar «datos de ejemplo». Sólo en QA. */
const EJEMPLO: Record<string, string> = {
  empresa: 'Aceros del Pacífico',
  puesto: 'Jefe de producción',
  ubicacion: 'Manzanillo, Colima',
  modalidad: 'HIBRIDO',
  descripcion: 'Dirigir la planta, el equipo de turno y los indicadores de producción.',
  sueldoMin: '48000',
  sueldoMax: '62000',
  periodicidad: 'MENSUAL',
  seguroSocial: 'COMPLETO',
  seguroSocialPct: '100',
  prestaciones: 'Ley, fondo de ahorro, comedor, seguro de gastos médicos mayores.',
  horario: 'Lunes a sábado, turno matutino de 7:00 a 16:00.',
  conocimientos: 'Lean Manufacturing, SMED, Seguridad industrial',
  numEntrevistas: '2',
  diasCierreEsperado: '30',
  resultadosEsperados: 'Que la planta cumpla el plan de producción con cero accidentes y baje el desperdicio 10 % en el primer año.',
  requisitos: 'Cinco años dirigiendo planta de manufactura\nDisponibilidad para vivir en Manzanillo',
  instrucciones: 'Postúlate con tu CV actualizado; la primera entrevista es en línea.',
}

export function FormaVacante({
  categorias,
  vacanteId,
  valoresIniciales,
  modoQA = false,
  empresaFija,
}: {
  categorias: Categoria[]
  /** Para el panel de empresa: la empresa no se elige, es la suya. */
  empresaFija?: string
  /** Presente sólo al editar. */
  vacanteId?: string
  valoresIniciales?: Record<string, string>
  modoQA?: boolean
}) {
  const editando = Boolean(vacanteId)
  const [resultado, accion, pendiente] = useActionState(
    editando ? editarVacante : crearVacante,
    estadoInicial,
  )
  const forma = useRef<HTMLFormElement>(null)
  const fallas = resultado.ok ? [] : resultado.fallas
  const falla = (campo: string) => fallas.find((f) => f.campo === campo)?.mensaje

  /**
   * Qué se pinta en cada campo: lo que se acaba de capturar si la validación
   * rechazó, y si no, lo que ya tenía la vacante (al editar) o nada.
   */
  const valor = (campo: string) =>
    resultado.ok ? (valoresIniciales?.[campo] ?? '') : (resultado.valores[campo] ?? '')

  /** Llena todo de una pasada. Existe para no capturar catorce campos a mano
   *  cada vez que se prueba el flujo; no se muestra fuera de QA. */
  function llenarDeEjemplo() {
    const f = forma.current
    if (!f) return
    for (const [campo, v] of Object.entries(EJEMPLO)) {
      const control = f.elements.namedItem(campo)
      if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) control.value = v
      else if (control instanceof HTMLSelectElement) control.value = v
    }
    // La categoría se elige por id, que cambia en cada base.
    const cat = f.elements.namedItem('categoryId')
    if (cat instanceof HTMLSelectElement && categorias[0]) cat.value = categorias[0].id
  }

  /**
   * Remonta el formulario en cada intento fallido. Hace falta por los <select>:
   * los campos de texto conservan su valor en el DOM por si solos, pero un select
   * no vuelve a aplicar `defaultValue` en un re-render, y la categoria elegida se
   * perdia al rechazar. Con el remontaje todos los campos se repintan desde
   * `valores`, y eso cubre igual el camino sin JavaScript.
   */
  const llave = resultado.ok ? 0 : resultado.intento

  return (
    <form action={accion} key={llave} ref={forma} className="max-w-[70ch]">
      {vacanteId && <input type="hidden" name="id" value={vacanteId} />}

      {modoQA && (
        <button
          type="button"
          onClick={llenarDeEjemplo}
          className="btn-secundario mb-5 px-4 py-2 text-sm"
        >
          Llenar con datos de ejemplo
        </button>
      )}

      {falla('publicar') ? (
        <p role="alert" className="rounded-tarjeta border-px border-operaciones/40 bg-operaciones-tint p-4 text-sm">
          {falla('publicar')}
        </p>
      ) : (
        fallas.length > 0 && (
          <p role="alert" className="rounded-tarjeta border-px border-operaciones/40 bg-operaciones-tint p-4 text-sm">
            Faltan {fallas.length} {fallas.length === 1 ? 'dato' : 'datos'}. Están marcados abajo.
          </p>
        )
      )}

      <Bloque titulo="Quién y qué">
        {empresaFija ? (
          <p className="text-ink-2">
            Se publica a nombre de <strong className="text-ink">{empresaFija}</strong>.
          </p>
        ) : (
          <Campo etiqueta="Empresa" nombre="empresa" falla={falla('empresa')} requerido valor={valor('empresa')} />
        )}
        <Selector etiqueta="Categoría" nombre="categoryId" falla={falla('categoryId')} valor={valor('categoryId')}>
          <option value="">Elige una…</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </Selector>
        <Campo etiqueta="Puesto" nombre="puesto" falla={falla('puesto')} requerido  valor={valor('puesto')}/>
        <Campo etiqueta="Ubicación" nombre="ubicacion" falla={falla('ubicacion')} requerido  valor={valor('ubicacion')}/>
        <Selector etiqueta="Modalidad" nombre="modalidad" falla={falla('modalidad')} valor={valor('modalidad')}>
          <option value="PRESENCIAL">Presencial</option>
          <option value="HIBRIDO">Híbrido</option>
          <option value="REMOTO">Remoto</option>
        </Selector>
        <Area etiqueta="Descripción del puesto" nombre="descripcion" falla={falla('descripcion')}  valor={valor('descripcion')}/>
        <Area
          etiqueta="Qué tiene que lograr"
          nombre="resultadosEsperados"
          falla={falla('resultadosEsperados')}
          filas={3}
          ayuda="Los resultados que esperan de quien entre. Es lo que más ayuda a decidir si postularse."
          valor={valor('resultadosEsperados')}
        />
        <Area
          etiqueta="Requisitos indispensables"
          nombre="requisitos"
          falla={falla('requisitos')}
          filas={3}
          ayuda="Uno por renglón. Sólo lo que de verdad descarta a alguien."
          valor={valor('requisitos')}
        />
        <Area
          etiqueta="Instrucciones para postularse (opcional)"
          nombre="instrucciones"
          falla={falla('instrucciones')}
          filas={2}
          valor={valor('instrucciones')}
        />
      </Bloque>

      <Bloque
        titulo="Transparencia"
        nota="Esto es lo que diferencia a AIUTO. Sin estos datos la vacante no se guarda."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Sueldo mínimo" nombre="sueldoMin" tipo="number" falla={falla('sueldoMin')} requerido  valor={valor('sueldoMin')}/>
          <Campo
            etiqueta="Sueldo máximo"
            nombre="sueldoMax"
            tipo="number"
            falla={falla('sueldoMax')}
            requerido
            ayuda="Si el sueldo es fijo, repite el mínimo."
           valor={valor('sueldoMax')}/>
        </div>
        <label className="flex items-center gap-3">
          <input type="checkbox" name="sueldoNeto" value="si" defaultChecked={valor('sueldoNeto') === 'si'} className="h-5 w-5" />
          <span>El sueldo publicado es neto (lo que se recibe después de impuestos)</span>
        </label>
        <Selector etiqueta="Periodicidad" nombre="periodicidad" falla={falla('periodicidad')} valor={valor('periodicidad')}>
          <option value="MENSUAL">Mensual</option>
          <option value="QUINCENAL">Quincenal</option>
          <option value="SEMANAL">Semanal</option>
          <option value="POR_HORA">Por hora</option>
          <option value="ANUAL">Anual</option>
        </Selector>

        <div className="grid gap-4 sm:grid-cols-2">
          <Selector etiqueta="Seguro social" nombre="seguroSocial" falla={falla('seguroSocial')} valor={valor('seguroSocial')}>
            <option value="COMPLETO">Sobre el sueldo completo</option>
            <option value="MIXTO">Sobre una parte</option>
          </Selector>
          <Campo
            etiqueta="Porcentaje (si es mixto)"
            nombre="seguroSocialPct"
            tipo="number"
            falla={falla('seguroSocialPct')}
            ayuda="Entre 1 y 99. Se ignora si elegiste completo."
           valor={valor('seguroSocialPct')}/>
        </div>

        <Area etiqueta="Prestaciones" nombre="prestaciones" falla={falla('prestaciones')} filas={3}  valor={valor('prestaciones')}/>
        <Campo etiqueta="Horario" nombre="horario" falla={falla('horario')} requerido  valor={valor('horario')}/>
        <Campo
          etiqueta="Conocimientos requeridos"
          nombre="conocimientos"
          falla={falla('conocimientos')}
          ayuda="Separados por coma."
          requerido
         valor={valor('conocimientos')}/>

        <div className="grid gap-4 sm:grid-cols-2">
          <Campo
            etiqueta="Entrevistas del proceso"
            nombre="numEntrevistas"
            tipo="number"
            falla={falla('numEntrevistas')}
            requerido
           valor={valor('numEntrevistas')}/>
          <Campo
            etiqueta="Días esperados de cierre"
            nombre="diasCierreEsperado"
            tipo="number"
            falla={falla('diasCierreEsperado')}
            ayuda="Máximo 60. La vacante vive 30 días y sólo excepcionalmente se amplía a 60."
            requerido
           valor={valor('diasCierreEsperado')}/>
        </div>
      </Bloque>

      <div className="mt-6 flex flex-wrap gap-4 border-t-px border-line pt-5">
        {editando ? (
          <button type="submit" className="btn" disabled={pendiente}>
            {pendiente ? 'Guardando…' : 'Guardar cambios'}
          </button>
        ) : (
          <>
            <button type="submit" name="publicar" value="si" className="btn" disabled={pendiente}>
              {pendiente ? 'Guardando…' : 'Publicar ahora'}
            </button>
            <button
              type="submit"
              name="publicar"
              value="no"
              className="btn-secundario"
              disabled={pendiente}
            >
              Guardar como borrador
            </button>
          </>
        )}
      </div>
      <p className="mt-3 text-sm text-neutral">
        {editando
          ? 'Editar no reinicia el plazo: el reloj de la vigencia sigue corriendo desde que se publicó.'
          : 'Al publicar, la vacante vive 30 días y después se cierra sola.'}
      </p>
    </form>
  )
}

function Bloque({
  titulo,
  nota,
  children,
}: {
  titulo: string
  nota?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-6">
      <h2 className="label border-b-px border-line pb-2">{titulo}</h2>
      {nota && <p className="mt-3 text-sm text-ink-2">{nota}</p>}
      <div className="mt-4 grid gap-4">{children}</div>
    </section>
  )
}

function Etiqueta({
  etiqueta,
  falla,
  ayuda,
  nombre,
  children,
}: {
  etiqueta: string
  falla?: string
  ayuda?: string
  nombre: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="label block">{etiqueta}</span>
      {children}
      {ayuda && !falla && <span className="mt-1 block text-sm text-neutral">{ayuda}</span>}
      {falla && (
        <span id={`${nombre}-error`} role="alert" className="mt-1 block text-sm text-operaciones">
          {falla}
        </span>
      )}
    </label>
  )
}

function Campo({
  etiqueta,
  nombre,
  tipo = 'text',
  falla,
  ayuda,
  requerido,
  valor,
}: {
  etiqueta: string
  nombre: string
  tipo?: string
  falla?: string
  ayuda?: string
  requerido?: boolean
  valor?: string
}) {
  return (
    <Etiqueta etiqueta={etiqueta} falla={falla} ayuda={ayuda} nombre={nombre}>
      <input
        type={tipo}
        name={nombre}
        required={requerido}
        defaultValue={valor}
        aria-invalid={falla ? true : undefined}
        aria-describedby={falla ? `${nombre}-error` : undefined}
        className={`campo mt-2 ${falla ? 'campo-error' : ''}`}
      />
    </Etiqueta>
  )
}

function Area({
  etiqueta,
  nombre,
  falla,
  filas = 5,
  valor,
  ayuda,
}: {
  etiqueta: string
  nombre: string
  falla?: string
  filas?: number
  valor?: string
  ayuda?: string
}) {
  return (
    <Etiqueta etiqueta={etiqueta} falla={falla} ayuda={ayuda} nombre={nombre}>
      <textarea
        name={nombre}
        rows={filas}
        defaultValue={valor}
        aria-invalid={falla ? true : undefined}
        className={`campo mt-2 ${falla ? 'campo-error' : ''}`}
      />
    </Etiqueta>
  )
}

function Selector({
  etiqueta,
  nombre,
  falla,
  children,
  valor,
}: {
  etiqueta: string
  nombre: string
  falla?: string
  children: React.ReactNode
  valor?: string
}) {
  return (
    <Etiqueta etiqueta={etiqueta} falla={falla} nombre={nombre}>
      <select
        name={nombre}
        defaultValue={valor || undefined}
        className={`campo mt-2 ${falla ? 'campo-error' : ''}`}
      >
        {children}
      </select>
    </Etiqueta>
  )
}

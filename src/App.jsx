import React, { useMemo, useState } from 'react'

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzv6o6XYTmN9Zxz63Bc_jCWIIoNg2NbdOjFrP5Z24M6s6IWUMRmeS-hMw1uaVNMi40Bcg/exec'
const WHATSAPP_CTA_URL = 'https://wa.me/593992731916?text=Hola%2C%20quiero%20revisar%20mi%20resultado%20y%20ver%20c%C3%B3mo%20ordenar%20mi%20empresa'
const AGENDA_URL = '#'

const INDUSTRY_CONFIG = {
  servicios: {
    label: 'Servicios',
    areas: ['Comercial', 'Operación del servicio', 'Talento Humano', 'Administración y Finanzas'],
  },
  retail: {
    label: 'Retail',
    areas: ['Ventas', 'Operaciones', 'Bodega / Inventario', 'Administración y Finanzas'],
  },
  salud: {
    label: 'Salud',
    areas: ['Admisiones / Atención', 'Operación técnica', 'Talento Humano', 'Administración y Finanzas'],
  },
  manufactura: {
    label: 'Manufactura',
    areas: ['Producción', 'Compras / Bodega', 'Calidad', 'Administración y Finanzas'],
  },
  educacion: {
    label: 'Educación',
    areas: ['Admisiones / Comercial', 'Académico / Operación', 'Talento Humano', 'Administración y Finanzas'],
  },
}

const PROCESS_FLOW_BY_AREA = {
  'Comercial': ['Captación', 'Calificación', 'Diagnóstico', 'Propuesta', 'Seguimiento', 'Cierre'],
  'Ventas': ['Atracción', 'Contacto', 'Calificación', 'Oferta', 'Seguimiento', 'Cierre'],
  'Operación del servicio': ['Recepción', 'Planificación', 'Asignación', 'Ejecución', 'Control', 'Cierre'],
  'Operaciones': ['Recepción', 'Planificación', 'Asignación', 'Ejecución', 'Control', 'Cierre'],
  'Bodega / Inventario': ['Solicitud', 'Aprobación', 'Recepción', 'Registro', 'Despacho', 'Control'],
  'Talento Humano': ['Necesidad', 'Perfil', 'Reclutamiento', 'Selección', 'Ingreso', 'Seguimiento'],
  'Administración y Finanzas': ['Recepción', 'Validación', 'Registro', 'Aprobación', 'Pago / Cobro', 'Control'],
  'Admisiones / Atención': ['Recepción', 'Registro', 'Validación', 'Asignación', 'Atención', 'Cierre'],
  'Operación técnica': ['Caso', 'Clasificación', 'Asignación', 'Ejecución', 'Validación', 'Cierre'],
  'Producción': ['Planificación', 'Recursos', 'Ejecución', 'Control', 'Registro', 'Entrega'],
  'Compras / Bodega': ['Solicitud', 'Aprobación', 'Cotización', 'Compra', 'Recepción', 'Ingreso'],
  'Calidad': ['Estándar', 'Inspección', 'Registro', 'Corrección', 'Validación', 'Cierre'],
  'Admisiones / Comercial': ['Captación', 'Contacto', 'Diagnóstico', 'Propuesta', 'Seguimiento', 'Cierre'],
  'Académico / Operación': ['Planificación', 'Asignación', 'Ejecución', 'Seguimiento', 'Evaluación', 'Cierre'],
}

const PROBLEM_OPTIONS = [
  'Todo depende de mí',
  'Hay errores y reprocesos',
  'Nadie tiene claro qué hacer',
  'Hay desorden entre áreas',
  'Siento que se va dinero y no sé dónde',
]

function getOrgChartBySize(peopleRaw) {
  const people = Number(peopleRaw || 0)

  if (people <= 15) {
    return {
      title: 'Estructura sugerida para una empresa pequeña',
      levels: [['Gerencia General'], ['Responsables por área'], ['Ejecutores']],
    }
  }

  if (people <= 50) {
    return {
      title: 'Estructura sugerida para una empresa en crecimiento',
      levels: [['Gerencia General'], ['Coordinaciones por área'], ['Equipo operativo']],
    }
  }

  return {
    title: 'Estructura sugerida para una empresa con mayor complejidad',
    levels: [['Gerencia General'], ['Jefaturas'], ['Coordinaciones'], ['Equipos por área']],
  }
}

function getStrategicRead(problem, peopleRaw, industry) {
  const people = Number(peopleRaw || 0)
  const sizeHint = people <= 15
    ? 'Tu empresa ya necesita empezar a dejar de operar solo desde la urgencia.'
    : people <= 50
      ? 'Tu empresa ya está en una etapa donde crecer sin estructura empieza a costar caro.'
      : 'Tu empresa ya requiere una estructura más formal para sostener eficiencia y control.'

  const industryHint = industry
    ? `Esto es común en empresas del sector ${INDUSTRY_CONFIG[industry]?.label?.toLowerCase() || 'seleccionado'}.`
    : ''

  const map = {
    'Todo depende de mí': 'Tu prioridad parece estar en definir procesos, responsables y niveles de decisión para que la operación deje de depender de una sola persona.',
    'Hay errores y reprocesos': 'Tu principal foco debería estar en estandarizar procesos, definir controles y reducir variabilidad operativa.',
    'Nadie tiene claro qué hacer': 'Aquí suele faltar claridad en roles, funciones y relación entre áreas. La estructura organizacional se vuelve clave.',
    'Hay desorden entre áreas': 'El problema probablemente está en cómo se conectan las áreas entre sí. No basta con trabajar bien por separado; se necesita coordinación de procesos.',
    'Siento que se va dinero y no sé dónde': 'Es probable que existan fugas operativas invisibles ligadas a reprocesos, decisiones lentas, duplicidad y falta de control.',
  }

  return `${sizeHint} ${map[problem] || 'Tu empresa necesita más orden estructural para crecer con claridad.'} ${industryHint}`.trim()
}

function FlowCard({ title, steps }) {
  return (
    <div className="card">
      <h3 className="card-title">↗ {title}</h3>
      <div className="flow-wrap">
        {steps.map((step, index) => (
          <React.Fragment key={step}>
            <div className="flow-step">{step}</div>
            {index < steps.length - 1 && <div className="flow-arrow">→</div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

function OrgChart({ config }) {
  return (
    <div className="card">
      <h3 className="card-title">👥 {config.title}</h3>
      <div className="org-chart">
        {config.levels.map((level, levelIndex) => (
          <div key={levelIndex} className="org-level-block">
            <div className="org-level">
              {level.map((item) => (
                <div key={item} className="org-box">{item}</div>
              ))}
            </div>
            {levelIndex < config.levels.length - 1 && <div className="org-arrow">↓</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [form, setForm] = useState({
    nombre: '',
    empresa: '',
    industria: '',
    personas: '',
    problema: '',
    whatsapp: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const areas = useMemo(() => {
    if (!form.industria) return []
    return INDUSTRY_CONFIG[form.industria]?.areas || []
  }, [form.industria])

  const flows = useMemo(() => {
    return areas.map((area) => ({
      area,
      steps: PROCESS_FLOW_BY_AREA[area] || ['Inicio', 'Análisis', 'Ejecución', 'Control', 'Cierre'],
    }))
  }, [areas])

  const orgChart = useMemo(() => getOrgChartBySize(form.personas), [form.personas])
  const strategicRead = useMemo(
    () => getStrategicRead(form.problema, form.personas, form.industria),
    [form.problema, form.personas, form.industria],
  )

  const canSubmit = form.nombre && form.empresa && form.industria && form.personas && form.problema && form.whatsapp

  async function saveToGoogleSheets(payload) {
    if (!GOOGLE_SCRIPT_URL) return
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!canSubmit) {
      setError('Completa todos los campos antes de continuar.')
      return
    }

    try {
      setLoading(true)

      const payload = {
        fecha: new Date().toISOString(),
        nombre: form.nombre,
        empresa: form.empresa,
        industria: INDUSTRY_CONFIG[form.industria]?.label || form.industria,
        personas: form.personas,
        problema: form.problema,
        whatsapp: form.whatsapp,
        areas_sugeridas: areas.join(' | '),
        lectura: strategicRead,
      }

      await saveToGoogleSheets(payload)
      setSubmitted(true)

      setTimeout(() => {
        const resultSection = document.getElementById('resultado')
        if (resultSection) {
          resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 150)
    } catch {
      setError('No se pudo procesar el formulario en este momento.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="container">
        <section className="hero card soft">
          <div className="badge">✨ Muestra inicial Business Power</div>
          <h1>Mira cómo debería funcionar tu empresa por dentro</h1>
          <p className="hero-text">
            Completa tus datos y recibe una muestra visual de procesos y estructura según tu tipo de empresa.
          </p>
          <p className="hero-subtext">
            No es un diagnóstico final. Es una muestra inicial para ayudarte a visualizar por dónde empezar a ordenar tu empresa.
          </p>
        </section>

        <section className="grid-two">
          <div className="card">
            <h2 className="section-title">Completa tus datos</h2>
            <form onSubmit={handleSubmit} className="form-grid">
              <div>
                <label>Nombre</label>
                <input
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  placeholder="Ej. Carlos Pérez"
                />
              </div>

              <div>
                <label>Empresa</label>
                <input
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                  placeholder="Ej. Vital Gym"
                />
              </div>

              <div>
                <label>Industria</label>
                <select value={form.industria} onChange={(e) => setForm({ ...form, industria: e.target.value })}>
                  <option value="">Selecciona una industria</option>
                  {Object.entries(INDUSTRY_CONFIG).map(([key, value]) => (
                    <option key={key} value={key}>{value.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>Número de personas</label>
                <input
                  type="number"
                  value={form.personas}
                  onChange={(e) => setForm({ ...form, personas: e.target.value })}
                  placeholder="Ej. 25"
                />
              </div>

              <div>
                <label>Problema principal</label>
                <select value={form.problema} onChange={(e) => setForm({ ...form, problema: e.target.value })}>
                  <option value="">Selecciona el principal problema</option>
                  {PROBLEM_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>WhatsApp</label>
                <input
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  placeholder="Ej. 0991234567"
                />
                <p className="help-text">
                  Usaremos este número para enviarte seguimiento sobre tu resultado y ayudarte a revisar si tu empresa necesita más orden.
                </p>
              </div>

              {error && <div className="error-box">{error}</div>}

              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? 'Procesando...' : 'Ver muestra de mi empresa'}
              </button>
            </form>
          </div>

          <div className="card expectation soft">
            <h2 className="section-title">Lo que vas a recibir</h2>
            <div className="info-stack">
              <div className="mini-card">
                <strong>↗ Procesos ejemplo</strong>
                <p>Flujos visuales de 4 áreas clave según tu tipo de empresa.</p>
              </div>
              <div className="mini-card">
                <strong>▦ Organigrama base</strong>
                <p>Una estructura inicial según el tamaño de tu empresa.</p>
              </div>
              <div className="mini-card">
                <strong>🏢 Lectura rápida</strong>
                <p>Una interpretación breve de dónde puede estar el desorden hoy.</p>
              </div>
            </div>
          </div>
        </section>

        {submitted && (
          <section id="resultado" className="results">
            <div className="card">
              <h2 className="section-title">Así podría verse una estructura más ordenada para {form.empresa}</h2>
              <div className="badges">
                <span className="tag">{INDUSTRY_CONFIG[form.industria]?.label}</span>
                <span className="tag">{form.personas} personas</span>
                <span className="tag">{form.problema}</span>
              </div>
              <p className="result-text">{strategicRead}</p>
            </div>

            <div className="card">
              <h2 className="section-title">4 áreas sugeridas para empezar a ordenar</h2>
              <div className="areas-grid">
                {areas.map((area) => (
                  <div key={area} className="area-card">
                    <div className="area-title">{area}</div>
                    <p>Área clave para ordenar primero.</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flow-list">
              {flows.map((flow) => (
                <FlowCard key={flow.area} title={`Proceso ejemplo: ${flow.area}`} steps={flow.steps} />
              ))}
            </div>

            <OrgChart config={orgChart} />

            <div className="card soft">
              <p className="result-text">
                Esto es una muestra inicial. La estructura real de tu empresa debe definirse con un análisis técnico de procesos, roles, cargas y coordinación entre áreas.
              </p>
              <div className="cta-box">
                <p className="cta-title">Si quieres ver cómo se vería esto en tu empresa real, el siguiente paso es una revisión estratégica.</p>
                <div className="cta-actions">
                  <a className="primary-btn btn-link" href={AGENDA_URL}>Agendar revisión</a>
                  <a className="secondary-btn btn-link" href={WHATSAPP_CTA_URL} target="_blank" rel="noreferrer">
                    Escribir por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

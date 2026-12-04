import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Stethoscope, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal.jsx'
import DemoEnVivo from './DemoEnVivo.jsx'
import { APP_URL } from '../lib/appUrl.js'

const PLATFORMS = [
  {
    id: 'administrativo',
    icon: Building2,
    tag: 'Área administrativa',
    title: 'Gestión administrativa',
    description:
      'La vista de la clínica hacia su propio equipo: finanzas, operaciones y agenda general de todas las sedes.',
    features: [
      'Caja, ingresos, gastos y liquidaciones',
      'Cotizaciones, cobranza e inventario',
      'Resumen por sede y reportes',
      'Permisos para cada persona del equipo',
    ],
    demo: '/',
    accent: 'from-slate-900 to-slate-700',
    chip: 'bg-slate-900 text-white',
  },
  {
    id: 'operacional',
    icon: Stethoscope,
    tag: 'Área clínica',
    title: 'Gestión clínica',
    description:
      'La vista de la clínica hacia sus pacientes: agenda por odontólogo, fichas clínicas y tratamientos.',
    features: [
      'Agenda y horas por profesional',
      'Fichas, evoluciones y odontograma',
      'Presupuestos y planes de tratamiento',
      'Cartola de pagos, abonos y saldos',
    ],
    demo: '/agenda',
    accent: 'from-cyan-600 to-cyan-500',
    chip: 'bg-cyan-600 text-white',
  },
]

export default function PlatformsOverview() {
  // 04-12-2026: la tarjeta abre la demo interactiva (el sistema con datos
  // inventados) en vez de mandar al inicio de sesión; quien ya tiene cuenta
  // tiene su enlace.
  const [demo, setDemo] = useState(null)
  const cerrar = useCallback(() => setDemo(null), [])

  return (
    <section id="plataformas" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Un solo sistema para toda tu clínica
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            ForDentCloud reúne la administración y la atención clínica. Cada persona del equipo
            entra con su rol y ve solo lo que le corresponde.
          </p>
        </Reveal>

        <div className="relative mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 items-center justify-center lg:flex">
            <div className="h-px w-[calc(50%-4.5rem)] bg-gradient-to-r from-transparent to-slate-200" />
            <motion.div
              className="mx-3 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white shadow-md shadow-slate-200/70"
            >
              <ShieldCheck className="h-4 w-4 text-slate-400" />
            </motion.div>
            <div className="h-px w-[calc(50%-4.5rem)] bg-gradient-to-l from-transparent to-slate-200" />
          </div>

          {PLATFORMS.map((platform, i) => (
            <Reveal key={platform.id} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex h-full flex-col rounded-2xl border border-slate-200 p-8 transition-shadow hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.08 }}
                  className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${platform.accent} text-white`}
                >
                  <platform.icon className="h-6 w-6" />
                </motion.div>

                <span className={`mt-5 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold ${platform.chip}`}>
                  {platform.tag}
                </span>

                <h3 className="mt-3 text-2xl font-semibold text-slate-900">{platform.title}</h3>
                <p className="mt-2 text-slate-600">{platform.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {platform.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <button
                    type="button"
                    onClick={() => setDemo(platform)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition-all hover:gap-3"
                  >
                    Probar la demo
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    ¿Ya tienes cuenta? Entrar
                  </a>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
      <DemoEnVivo abierta={Boolean(demo)} titulo={demo?.title} ir={demo?.demo} onClose={cerrar} />
    </section>
  )
}

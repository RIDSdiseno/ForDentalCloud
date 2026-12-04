import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarDays, X } from 'lucide-react'
import DemoModal from './DemoModal.jsx'
import { APP_URL } from '../lib/appUrl.js'

// Demo interactiva de ForDentCloud dentro del landing (04-12-2026): el sistema
// real con una clínica de ejemplo y datos inventados, servido en /demo (lo
// genera fordentcloud/herramientas/publicar-demo.mjs). No se conecta a ningún
// servidor y no guarda nada. `ir` es la pantalla con la que abre.

export default function DemoEnVivo({ abierta, titulo, ir = '/', onClose }) {
  const [agendar, setAgendar] = useState(false)
  const cerrarAgendar = useCallback(() => setAgendar(false), [])

  useEffect(() => {
    if (!abierta || agendar) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [abierta, agendar, onClose])

  // En el body: dentro de la página quedaría bajo la barra de navegación.
  return createPortal(
    <>
      <AnimatePresence>
        {abierta && (
          <motion.div
            className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-950/75 p-0 backdrop-blur-sm sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-en-vivo-titulo"
              className="flex h-[100dvh] w-full max-w-[1500px] flex-col overflow-hidden bg-white shadow-2xl sm:h-[94vh] sm:rounded-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="hidden text-xs font-semibold uppercase tracking-wide text-cyan-700 sm:block">Pruébalo tú mismo</p>
                  <h3 id="demo-en-vivo-titulo" className="truncate text-base font-semibold text-slate-900 sm:text-lg">
                    {titulo} <span className="hidden font-normal text-slate-500 sm:inline">· clínica de ejemplo con datos inventados</span>
                  </h3>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 md:inline-flex"
                  >
                    ¿Ya tienes cuenta? Entrar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setAgendar(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
                  >
                    <CalendarDays className="h-4 w-4" />
                    Agendar demo
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar"
                    className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <iframe
                title={`Demo de ForDentCloud: ${titulo}`}
                src={`/demo/?ir=${encodeURIComponent(ir)}`}
                className="min-h-0 w-full flex-1 border-0 bg-slate-100"
              />
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 border-t border-slate-200 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 md:hidden"
              >
                ¿Ya tienes cuenta? Entrar a ForDentCloud
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <DemoModal open={agendar} onClose={cerrarAgendar} />
    </>,
    document.body
  )
}

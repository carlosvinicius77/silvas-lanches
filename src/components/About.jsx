import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 5,    suffix: '+', label: 'Anos de história' },
  { value: 20,   suffix: '+', label: 'Itens no cardápio' },
  { value: 4.9,  suffix: '',  label: '★ Avaliação média', decimals: 1 },
  { value: 1000, suffix: '+', label: 'Clientes felizes' },
]

function AnimatedNumber({ value, suffix, decimals = 0, inView }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = null
    const duration = 1600

    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(eased * value)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])

  return (
    <span>
      {decimals > 0 ? display.toFixed(decimals) : Math.floor(display)}
      {suffix}
    </span>
  )
}

const fadeLeft = {
  initial: { opacity: 0, x: -50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

const fadeRight = {
  initial: { opacity: 0, x: 50 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
}

export default function About() {
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-60px' })

  return (
    <section id="sobre" className="relative bg-brand-dark py-24 sm:py-32 overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-60 h-60 bg-brand-yellow/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Text */}
          <motion.div {...fadeLeft}>
            <p className="section-label">Quem somos</p>
            <h2 className="font-display text-5xl sm:text-7xl text-brand-cream leading-none mb-5">
              MAIS DO QUE<br />
              <span className="text-brand-yellow">UM LANCHE.</span>
            </h2>
            <div className="w-14 h-1 bg-brand-red rounded-full mb-6" />
            <p className="text-brand-cream/65 leading-relaxed mb-4">
              Na Silva's Lanches, cada hambúrguer é preparado com paixão, ingredientes frescos
              e aquele tempero especial que só a gente tem. Somos uma hamburgueria de bairro
              que virou referência na cidade.
            </p>
            <p className="text-brand-cream/65 leading-relaxed mb-8">
              Do pão brioche artesanal ao blend de carnes premium — cada detalhe é pensado
              para você ter a melhor experiência a cada mordida.
            </p>
            <motion.a
              href="#cardapio"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark
                         text-brand-yellow font-bold px-6 py-3 rounded-full transition-colors
                         shadow-lg shadow-brand-red/25"
            >
              VER CARDÁPIO COMPLETO
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Stats grid */}
          <motion.div {...fadeRight} ref={statsRef} className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.04, borderColor: '#F5C518' }}
                className={`rounded-2xl p-6 text-center border cursor-default transition-colors
                  ${i % 2 === 0
                    ? 'bg-brand-red/8  border-brand-red/20'
                    : 'bg-brand-yellow/8 border-brand-yellow/20'}`}
              >
                <p className="font-display text-4xl sm:text-5xl text-brand-yellow mb-1">
                  <AnimatedNumber
                    value={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals}
                    inView={statsInView}
                  />
                </p>
                <p className="text-brand-cream/55 text-sm">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}

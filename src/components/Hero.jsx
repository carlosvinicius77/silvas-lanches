import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 36 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Parallax: video moves up slower than scroll
  const videoY   = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  // Text fades out as user scrolls
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const textY       = useTransform(scrollYProgress, [0, 0.45], ['0%', '-12%'])

  return (
    <section id="hero" ref={ref}
             className="relative min-h-screen flex items-center justify-center overflow-hidden grain">

      {/* Video background with parallax */}
      <motion.div style={{ y: videoY }}
                  className="absolute inset-0 scale-110 origin-top">
        <video
          className="hero-video"
          autoPlay muted loop playsInline preload="auto"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Gradient overlay */}
      <div className="hero-overlay" />

      {/* Red brand tint */}
      <div className="absolute inset-0 z-[1] bg-brand-red/8 mix-blend-multiply pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20"
      >
        {/* Live badge */}
        <motion.div {...fadeUp(0.1)}
          className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/30
                     rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-brand-yellow rounded-full animate-pulse" />
          <span className="text-brand-yellow text-xs font-semibold tracking-widest uppercase">
            Delivery &amp; Retirada disponíveis
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="font-display text-[4.5rem] sm:text-[7rem] md:text-[9rem] lg:text-[10.5rem]
                       text-brand-cream leading-none tracking-wide drop-shadow-2xl"
          >
            SILVA'S
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-6">
          <motion.p
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl text-brand-yellow
                       tracking-[0.3em] drop-shadow-xl"
          >
            LANCHES
          </motion.p>
        </div>

        {/* Tagline */}
        <motion.p {...fadeUp(0.55)}
          className="text-brand-cream/75 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Sabor artesanal, preparo na hora e ingredientes frescos.<br className="hidden sm:block" />
          Uma mordida e você entende tudo.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.7)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-shimmer px-9 py-4 rounded-full shadow-xl shadow-brand-yellow/20
                       text-base tracking-wider w-full sm:w-auto text-center"
          >
            🍔 VER CARDÁPIO
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="bg-transparent border-2 border-brand-cream/45 hover:border-brand-yellow
                       text-brand-cream hover:text-brand-yellow font-bold text-base px-9 py-4
                       rounded-full transition-colors duration-300 w-full sm:w-auto text-center tracking-wider"
          >
            PEÇA AGORA →
          </motion.a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          {...fadeUp(1.0)}
          className="mt-16 flex flex-col items-center gap-2 opacity-50"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <svg className="w-6 h-6 text-brand-cream" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
          <span className="text-brand-cream text-[10px] tracking-[0.3em] uppercase">Role para ver</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

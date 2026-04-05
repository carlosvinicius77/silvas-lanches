import { motion } from 'framer-motion'

export default function CTABanner() {
  return (
    <section
      id="contato"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #8A1010 0%, #B31B1B 50%, #8A1010 100%)' }}
    >
      {/* Crosshatch pattern */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg,#F5C518 0,#F5C518 1px,transparent 0,transparent 50%)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Inner glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(245,197,24,0.12) 0%, transparent 65%)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
          className="text-5xl mb-6"
        >
          🔥
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-6xl sm:text-8xl text-brand-yellow leading-none mb-4"
        >
          BORA PEDIR?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-brand-cream/80 text-lg sm:text-xl mb-10 max-w-xl mx-auto"
        >
          Não deixa a fome ganhar. Clique abaixo e faça seu pedido agora mesmo.
          Rápido, fácil e delicioso!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="bg-brand-cream hover:bg-white text-brand-red font-extrabold text-lg
                       px-10 py-4 rounded-full shadow-2xl transition-colors w-full sm:w-auto
                       text-center tracking-wide"
          >
            🍔 PEÇA AGORA
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="bg-transparent border-2 border-brand-cream/50 hover:border-brand-cream
                       text-brand-cream font-bold text-lg px-10 py-4 rounded-full
                       transition-colors w-full sm:w-auto text-center tracking-wide"
          >
            VER CARDÁPIO
          </motion.a>
        </motion.div>

        {/* Info chips */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6
                     text-brand-cream/55 text-sm"
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Seg–Dom: 17h às 23h
          </div>
          <div className="hidden sm:block w-1 h-1 bg-brand-cream/30 rounded-full" />
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Delivery &amp; Retirada no local
          </div>
        </motion.div>
      </div>
    </section>
  )
}

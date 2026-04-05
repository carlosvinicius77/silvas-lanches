import { motion } from 'framer-motion'

const reviews = [
  {
    stars:  5,
    text:   '"Melhor hambúrguer que já comi na vida! O X-Bacon é simplesmente incrível. Sempre peço toda semana."',
    name:   'João M.',
    sub:    'Cliente fiel há 2 anos',
    initials: 'JM',
    color:  'red',
  },
  {
    stars:  5,
    text:   '"Chegou super rápido, embalagem caprichada e o sabor... não tem comparação. Silva\'s é o melhor delivery da cidade!"',
    name:   'Ana S.',
    sub:    'Pedido toda semana',
    initials: 'AS',
    color:  'yellow',
  },
  {
    stars:  5,
    text:   '"Pedi o Combo Silva pra toda a família. Todo mundo amou! As batatas são crocantes e o molho especial é demais."',
    name:   'Roberto C.',
    sub:    'Família de clientes',
    initials: 'RC',
    color:  'red',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const card = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function Testimonials() {
  return (
    <section
      className="py-24 sm:py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1A0606 0%, #2A0808 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="section-label">O que dizem nossos clientes</p>
          <h2 className="font-display text-4xl sm:text-6xl text-brand-cream leading-none">AVALIAÇÕES</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {reviews.map(r => (
            <motion.div
              key={r.name}
              variants={card}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className={`bg-brand-dark/60 rounded-2xl p-6 border cursor-default
                ${r.color === 'red'
                  ? 'border-brand-red/20 hover:border-brand-red/40'
                  : 'border-brand-yellow/20 hover:border-brand-yellow/35'}
                transition-colors duration-300`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {'★'.repeat(r.stars).split('').map((s, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i, type: 'spring', stiffness: 400 }}
                    className="text-brand-yellow"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>

              <p className="text-brand-cream/70 text-sm leading-relaxed mb-5 italic">{r.text}</p>

              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center
                                 font-bold text-brand-yellow text-xs
                  ${r.color === 'red' ? 'bg-brand-red/30' : 'bg-brand-yellow/20'}`}>
                  {r.initials}
                </div>
                <div>
                  <p className="text-brand-cream font-semibold text-sm">{r.name}</p>
                  <p className="text-brand-cream/40 text-xs">{r.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

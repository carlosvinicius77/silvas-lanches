import { motion } from 'framer-motion'

const features = [
  {
    icon:  '🥩',
    title: 'CARNE FRESCA',
    desc:  'Blend 100% bovino, fresquinho, moído no dia. Sem conservantes, sem congelado.',
    color: 'red',
  },
  {
    icon:  '🍞',
    title: 'PÃO ARTESANAL',
    desc:  'Pão brioche macio, levinho, feito por padeiros locais. Combina perfeito com cada hambúrguer.',
    color: 'yellow',
  },
  {
    icon:  '⚡',
    title: 'DELIVERY RÁPIDO',
    desc:  'Seu pedido na porta em até 40 minutos. Quentinho, crocante e do jeito que você pediu.',
    color: 'red',
  },
  {
    icon:  '❤️',
    title: 'FEITO COM AMOR',
    desc:  'Cada lanche é preparado com cuidado, atenção e o carinho de quem faz isso por paixão.',
    color: 'yellow',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Features() {
  return (
    <section id="diferenciais"
             className="relative bg-brand-dark py-24 sm:py-32 overflow-hidden">

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(179,27,27,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="section-label">Por que escolher a Silva's</p>
          <h2 className="font-display text-5xl sm:text-7xl text-brand-cream leading-none">
            NOSSO COMPROMISSO
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map(f => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
              className={`text-center p-7 rounded-2xl border cursor-default transition-colors duration-300
                ${f.color === 'red'
                  ? 'border-brand-red/15 hover:border-brand-red/35 hover:bg-brand-red/6'
                  : 'border-brand-yellow/15 hover:border-brand-yellow/30 hover:bg-brand-yellow/5'}`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl
                ${f.color === 'red' ? 'bg-brand-red/10' : 'bg-brand-yellow/10'}`}>
                {f.icon}
              </div>
              <h4 className="font-display text-xl text-brand-yellow mb-2 tracking-wider">{f.title}</h4>
              <p className="text-brand-cream/55 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

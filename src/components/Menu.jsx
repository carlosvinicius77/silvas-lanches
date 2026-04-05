import { motion } from 'framer-motion'

const items = [
  {
    emoji:  '🍔',
    name:   'X-SILVA',
    price:  'R$ 28,90',
    desc:   'Blend 180g, cheddar artesanal, alface, tomate, cebola caramelizada e molho especial da casa.',
    badge:  'Popular',
    accent: 'red',
    featured: false,
  },
  {
    emoji:  '🥓',
    name:   'X-BACON',
    price:  'R$ 33,90',
    desc:   'Blend 200g, bacon crocante, queijo prato duplo, picles artesanal, cebola crispy e maionese defumada.',
    badge:  'Destaque',
    accent: 'yellow',
    featured: true,
  },
  {
    emoji:  '🍗',
    name:   'X-FRANGO',
    price:  'R$ 26,90',
    desc:   'Filé de frango grelhado ou empanado, mussarela, alface, tomate e honey mustard.',
    badge:  null,
    accent: 'red',
    featured: false,
  },
  {
    emoji:  '🍟',
    name:   'BATATA FRITA',
    price:  'R$ 16,90',
    desc:   'Crocantes por fora, macias por dentro. Porção individual ou família. Acompanha molho à escolha.',
    badge:  null,
    accent: 'yellow',
    featured: false,
  },
  {
    emoji:  '🍺',
    name:   'COMBO SILVA',
    price:  'R$ 44,90',
    desc:   '1 X-Silva + Batata Frita Média + Refrigerante 350ml. O combo perfeito para matar a fome de verdade.',
    badge:  'Combo',
    accent: 'yellow',
    featured: false,
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function MenuCard({ item }) {
  const borderClass = item.accent === 'yellow'
    ? 'border-brand-yellow/20 hover:border-brand-yellow/45'
    : 'border-brand-red/20 hover:border-brand-red/40'

  const bgEmoji = item.accent === 'yellow'
    ? 'from-brand-yellow/12 to-brand-dark'
    : 'from-brand-red/15 to-brand-dark'

  return (
    <motion.div
      variants={cardVariant}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`menu-card bg-brand-dark border rounded-2xl overflow-hidden
                  shadow-xl shadow-black/40 flex flex-col ${borderClass}
                  transition-colors duration-300 cursor-pointer`}
    >
      {/* Emoji area */}
      <div className={`bg-gradient-to-br ${bgEmoji} relative overflow-hidden`}>
        <div className="card-emoji-wrap">{item.emoji}</div>
        {item.badge && (
          <span className="badge absolute top-3 right-3">{item.badge}</span>
        )}
        {item.featured && (
          <div className="absolute inset-0 ring-2 ring-inset ring-brand-yellow/20 rounded-t-2xl pointer-events-none" />
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display text-2xl text-brand-cream tracking-wide">{item.name}</h3>
          <p className="text-brand-yellow font-bold text-lg shrink-0 ml-2">{item.price}</p>
        </div>
        <p className="text-brand-cream/55 text-sm leading-relaxed mb-4 flex-1">{item.desc}</p>
        <motion.a
          href="#"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={`flex items-center justify-center gap-2 font-bold px-4 py-2.5 rounded-xl text-sm w-full
            ${item.featured
              ? 'btn-shimmer'
              : 'bg-brand-red hover:bg-brand-red-dark text-brand-yellow transition-colors'}`}
        >
          PEÇA AGORA
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function Menu() {
  return (
    <section
      id="cardapio"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1A0606 0%, #250808 50%, #1A0606 100%)' }}
    >
      {/* Glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-red/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="section-label">O que preparamos</p>
          <h2 className="font-display text-5xl sm:text-7xl text-brand-cream leading-none mb-4">
            NOSSO CARDÁPIO
          </h2>
          <p className="text-brand-cream/55 max-w-xl mx-auto text-sm sm:text-base">
            Escolha o seu favorito ou experimente um clássico Silva's. Todos preparados na hora, com amor e sem pressa.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map(item => (
            <MenuCard key={item.name} item={item} />
          ))}

          {/* CTA card */}
          <motion.div
            variants={cardVariant}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bg-brand-red/8 border-2 border-brand-red/30 rounded-2xl p-8
                       flex flex-col items-center justify-center text-center min-h-[260px]
                       hover:border-brand-red/55 transition-colors duration-300 cursor-pointer"
          >
            <div className="text-5xl mb-4">📋</div>
            <h3 className="font-display text-3xl text-brand-yellow tracking-wide mb-3">
              CARDÁPIO COMPLETO
            </h3>
            <p className="text-brand-cream/55 text-sm mb-6">
              Acesse todos os lanches, combos, sobremesas e bebidas.
            </p>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="bg-brand-yellow hover:bg-brand-yellow-dark text-brand-dark
                         font-bold px-6 py-3 rounded-full text-sm transition-colors w-full"
            >
              VER CARDÁPIO →
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-red/20 to-transparent" />
    </section>
  )
}

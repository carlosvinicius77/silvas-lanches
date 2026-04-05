import { motion } from 'framer-motion'

const navLinks = [
  { href: '#sobre',        label: 'Sobre' },
  { href: '#cardapio',     label: 'Cardápio' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#contato',      label: 'Contato' },
]

function IconInstagram() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function IconWhatsApp() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-red/15 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Brand */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center
                            border border-brand-yellow/30 group-hover:scale-105 transition-transform">
              <span className="font-display text-brand-yellow text-xl leading-none">S</span>
            </div>
            <div>
              <p className="font-display text-brand-yellow text-lg tracking-wider leading-none">SILVA'S LANCHES</p>
              <p className="text-brand-cream/35 text-[10px] tracking-[0.22em]">O sabor que você nunca esquece</p>
            </div>
          </a>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map(l => (
              <a key={l.href} href={l.href}
                 className="text-sm text-brand-cream/45 hover:text-brand-yellow transition-colors duration-200">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { label: 'Instagram', icon: <IconInstagram />, hoverClass: 'hover:bg-pink-900/30 hover:border-pink-700/40' },
              { label: 'WhatsApp',  icon: <IconWhatsApp />,  hoverClass: 'hover:bg-green-900/30 hover:border-green-700/40' },
            ].map(s => (
              <motion.a
                key={s.label}
                href="#"
                aria-label={s.label}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className={`w-9 h-9 bg-brand-red/8 border border-brand-red/20 rounded-full
                            flex items-center justify-center text-brand-cream/55
                            transition-all duration-300 ${s.hoverClass}`}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 pt-6 border-t border-brand-cream/5 text-center text-brand-cream/20 text-xs">
          &copy; {new Date().getFullYear()} Silva's Lanches. Todos os direitos reservados.
          Feito com ❤️ e muito sabor.
        </div>
      </div>
    </footer>
  )
}

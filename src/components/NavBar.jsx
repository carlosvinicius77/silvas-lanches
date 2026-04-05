import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#sobre',        label: 'Sobre' },
  { href: '#cardapio',     label: 'Cardápio' },
  { href: '#diferenciais', label: 'Por que nós' },
  { href: '#contato',      label: 'Contato' },
]

export default function NavBar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [lastY,    setLastY]      = useState(0)
  const [hidden,   setHidden]     = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 50)
      setHidden(y > lastY && y > 120)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.nav
      animate={{ y: hidden && !menuOpen ? -100 : 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
        scrolled ? 'nav-solid' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <a href="#hero" onClick={closeMenu} className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center
                            border-2 border-brand-yellow shadow-lg
                            group-hover:scale-110 transition-transform duration-300">
              <span className="font-display text-brand-yellow text-xl leading-none">S</span>
            </div>
            <div className="leading-tight">
              <p className="font-display text-brand-yellow text-lg tracking-wider leading-none">SILVA'S</p>
              <p className="text-brand-cream/70 text-[10px] tracking-[0.22em] uppercase">Lanches</p>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7 text-sm font-medium">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href}
                   className="text-brand-cream/75 hover:text-brand-yellow transition-colors duration-200 relative
                              after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px
                              after:bg-brand-yellow after:transition-all after:duration-300
                              hover:after:w-full">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a href="#"
             className="hidden md:inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark
                        text-brand-yellow font-bold px-5 py-2.5 rounded-full text-sm
                        transition-all duration-300 hover:scale-105 shadow-lg shadow-brand-red/30">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            PEÇA AGORA
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden p-2 focus:outline-none"
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-[5px]">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block h-0.5 bg-brand-cream rounded-full origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block h-0.5 bg-brand-cream rounded-full"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block h-0.5 bg-brand-cream rounded-full origin-center"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-brand-dark/97 border-t border-brand-red/20"
          >
            <ul className="flex flex-col px-4 py-4 gap-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <a href={l.href} onClick={closeMenu}
                     className="block py-3 px-3 rounded-xl text-brand-cream/80
                                hover:text-brand-yellow hover:bg-brand-red/10 transition-all">
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: links.length * 0.06 }}
                className="pt-2"
              >
                <a href="#" onClick={closeMenu}
                   className="flex items-center justify-center gap-2 bg-brand-red
                              text-brand-yellow font-bold px-5 py-3 rounded-full text-sm w-full">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  PEÇA AGORA
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

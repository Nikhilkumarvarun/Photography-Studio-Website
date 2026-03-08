import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const mainLinks = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/feed', label: 'The Feed' },
  { to: '/studio', label: 'The Studio' },
  { to: '/inquire', label: 'Inquire' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-serif text-xl tracking-[0.2em] uppercase text-warm-100 hover:text-accent transition-colors">
          Studio
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase">
          {mainLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`transition-colors hover:text-accent ${
                  location.pathname === to ? 'text-accent' : 'text-warm-100/90'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 text-warm-100"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-4 h-px bg-current" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-stone-800/50"
          >
            <ul className="px-6 py-6 space-y-4">
              {mainLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="block text-sm tracking-widest uppercase text-warm-100/90 hover:text-accent"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

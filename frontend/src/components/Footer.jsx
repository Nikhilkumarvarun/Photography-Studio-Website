import { Link } from 'react-router-dom'

const mainLinks = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/feed', label: 'The Feed' },
  { to: '/studio', label: 'The Studio' },
  { to: '/inquire', label: 'Inquire' },
]

const b2bLinks = [
  { to: '/industry-partners', label: 'Industry Partners' },
  { to: '/join-the-roster', label: 'Join the Roster' },
  { to: '/client-login', label: 'Client Login' },
]

export default function Footer() {
  return (
    <footer className="border-t border-stone-800/50 bg-stone-950">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-serif text-lg tracking-widest uppercase text-warm-100/70 mb-4">Studio</p>
            <p className="text-sm text-warm-100/60 leading-relaxed max-w-xs">
              Crafting visual narratives for luxury events. Photography, cinematography, and album design.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-warm-100/50 mb-4">Main</p>
            <ul className="space-y-2">
              {mainLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-warm-100/80 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-warm-100/50 mb-4">Industry</p>
            <ul className="space-y-2">
              {b2bLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-warm-100/80 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-stone-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-warm-100/40">© {new Date().getFullYear()} Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

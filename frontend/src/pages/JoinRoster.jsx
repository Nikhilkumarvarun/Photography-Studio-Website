import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function JoinRoster() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    portfolio: '',
    experience: '',
    availability: '',
  })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/roster-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) setSubmitted(true)
      else {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.message || res.statusText || 'Submit failed')
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-[60vh] flex items-center justify-center px-6 pt-32"
      >
        <div className="max-w-lg text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-warm-100 font-light mb-4">
            Application received
          </h1>
          <p className="text-warm-100/70">
            We review roster applications regularly. If there’s a fit, we’ll reach out with next steps.
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto px-6"
      >
        <Link
          to="/"
          className="text-xs tracking-widest uppercase text-warm-100/50 hover:text-accent mb-8 inline-block"
        >
          ← Back
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl text-warm-100 font-light mb-4">
          Join the Roster
        </h1>
        <p className="text-warm-100/70 mb-12">
          Freelance photographers, editors, and designers: we keep a roster for overflow and associate work. Submit your details and we’ll get in touch when opportunities align.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
              Full name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
              placeholder="Your name"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
                placeholder="+91"
              />
            </div>
          </div>
          <div>
            <label htmlFor="role" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
              Primary role *
            </label>
            <select
              id="role"
              name="role"
              required
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 focus:border-accent/50 focus:outline-none rounded-sm"
            >
              <option value="">Select...</option>
              <option value="photographer">Photographer / Second shooter</option>
              <option value="cinematographer">Cinematographer / Videographer</option>
              <option value="editor">Editor / Colorist</option>
              <option value="album-designer">Album designer</option>
            </select>
          </div>
          <div>
            <label htmlFor="portfolio" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
              Portfolio or website
            </label>
            <input
              id="portfolio"
              name="portfolio"
              type="url"
              value={formData.portfolio}
              onChange={handleChange}
              className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
              placeholder="https://"
            />
          </div>
          <div>
            <label htmlFor="experience" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
              Brief experience / background
            </label>
            <textarea
              id="experience"
              name="experience"
              rows={3}
              value={formData.experience}
              onChange={handleChange}
              className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm resize-none"
              placeholder="Years in the industry, types of events, etc."
            />
          </div>
          <div>
            <label htmlFor="availability" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
              Availability
            </label>
            <input
              id="availability"
              name="availability"
              type="text"
              value={formData.availability}
              onChange={handleChange}
              className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
              placeholder="e.g. Weekends, North India, flexible"
            />
          </div>
          {error && (
            <p className="text-sm text-amber-400/90 bg-amber-400/10 border border-amber-400/30 px-4 py-3 rounded-sm">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full font-serif text-lg tracking-widest uppercase border border-warm-100/30 px-6 py-4 text-warm-100 hover:bg-warm-100 hover:text-stone-950 transition-colors duration-300 disabled:opacity-50"
          >
            {loading ? 'Submitting…' : 'Submit application'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

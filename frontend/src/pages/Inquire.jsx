import { useState } from 'react'
import { motion } from 'framer-motion'

const INQUIRY_TRACK = {
  CLIENT: 'client',
  INDUSTRY: 'industry',
}

export default function Inquire() {
  const [track, setTrack] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    track: '',
    // B2C
    coupleNames: '',
    eventDate: '',
    venue: '',
    weddingPlanner: '',
    vision: '',
    email: '',
    phone: '',
    // B2B
    serviceNeeded: '',
    eventDetails: '',
    companyName: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const payload = {
        ...formData,
        track: track,
      }
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) setSubmitted(true)
      else {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.message || res.statusText || 'Submit failed')
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again or email us directly.')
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
            Thank you
          </h1>
          <p className="text-warm-100/70">
            We’ve received your inquiry and will be in touch shortly.
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto px-6 text-center mb-16"
      >
        <h1 className="font-serif text-4xl md:text-5xl text-warm-100 font-light mb-4">
          Inquire
        </h1>
        <p className="text-warm-100/70">
          Tell us about your event or collaboration. We’ll respond within 24–48 hours.
        </p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-xl mx-auto px-6"
      >
        {track === null ? (
          <div className="space-y-4">
            <p className="text-sm tracking-widest uppercase text-warm-100/60 mb-6">
              I am inquiring as
            </p>
            <button
              type="button"
              onClick={() => setTrack(INQUIRY_TRACK.CLIENT)}
              className="block w-full text-left px-6 py-5 border border-stone-700 hover:border-accent/50 bg-stone-900/50 transition-colors rounded-sm"
            >
              <span className="font-serif text-lg text-warm-100">Luxury client</span>
              <p className="text-sm text-warm-100/60 mt-1">
                Wedding or event photography, cinematography, album design
              </p>
            </button>
            <button
              type="button"
              onClick={() => setTrack(INQUIRY_TRACK.INDUSTRY)}
              className="block w-full text-left px-6 py-5 border border-stone-700 hover:border-accent/50 bg-stone-900/50 transition-colors rounded-sm"
            >
              <span className="font-serif text-lg text-warm-100">Industry professional</span>
              <p className="text-sm text-warm-100/60 mt-1">
                Outsourced editing, cinematography team, second-shooting, album design
              </p>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <button
              type="button"
              onClick={() => setTrack(null)}
              className="text-xs tracking-widest uppercase text-warm-100/50 hover:text-accent"
            >
              ← Change selection
            </button>

            {track === INQUIRY_TRACK.CLIENT && (
              <>
                <div>
                  <label htmlFor="coupleNames" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Couple names *
                  </label>
                  <input
                    id="coupleNames"
                    name="coupleNames"
                    type="text"
                    required
                    value={formData.coupleNames}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
                    placeholder="Names"
                  />
                </div>
                <div>
                  <label htmlFor="eventDate" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Event date *
                  </label>
                  <input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 focus:border-accent/50 focus:outline-none rounded-sm"
                  />
                </div>
                <div>
                  <label htmlFor="venue" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Venue(s)
                  </label>
                  <input
                    id="venue"
                    name="venue"
                    type="text"
                    value={formData.venue}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
                    placeholder="Venue name and city"
                  />
                </div>
                <div>
                  <label htmlFor="weddingPlanner" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Wedding planner / coordinator
                  </label>
                  <input
                    id="weddingPlanner"
                    name="weddingPlanner"
                    type="text"
                    value={formData.weddingPlanner}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
                    placeholder="Name (if applicable)"
                  />
                </div>
                <div>
                  <label htmlFor="vision" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Describe your vision *
                  </label>
                  <textarea
                    id="vision"
                    name="vision"
                    required
                    rows={5}
                    value={formData.vision}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm resize-none"
                    placeholder="Tell us about your day and what you’re looking for."
                  />
                </div>
              </>
            )}

            {track === INQUIRY_TRACK.INDUSTRY && (
              <>
                <div>
                  <label htmlFor="serviceNeeded" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Service needed *
                  </label>
                  <select
                    id="serviceNeeded"
                    name="serviceNeeded"
                    required
                    value={formData.serviceNeeded}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 focus:border-accent/50 focus:outline-none rounded-sm"
                  >
                    <option value="">Select...</option>
                    <option value="cinematic-video-team">Cinematic video team (e.g. Delhi wedding)</option>
                    <option value="editing">Editing / post-production</option>
                    <option value="album-design">Album design (e.g. 50 pages)</option>
                    <option value="second-shooting">Second shooter / associate</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="eventDetails" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Event / project details *
                  </label>
                  <textarea
                    id="eventDetails"
                    name="eventDetails"
                    required
                    rows={4}
                    value={formData.eventDetails}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm resize-none"
                    placeholder="Dates, location, scope, deliverables."
                  />
                </div>
                <div>
                  <label htmlFor="companyName" className="block text-xs tracking-widest uppercase text-warm-100/60 mb-2">
                    Studio / company name
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full bg-stone-900/50 border border-stone-700 px-4 py-3 text-warm-100 placeholder-warm-100/40 focus:border-accent/50 focus:outline-none rounded-sm"
                    placeholder="Your studio or brand"
                  />
                </div>
              </>
            )}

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
              {loading ? 'Sending…' : 'Send inquiry'}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  )
}

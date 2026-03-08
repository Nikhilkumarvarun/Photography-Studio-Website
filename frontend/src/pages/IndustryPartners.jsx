import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function IndustryPartners() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto px-6"
      >
        <Link
          to="/"
          className="text-xs tracking-widest uppercase text-warm-100/50 hover:text-accent mb-8 inline-block"
        >
          ← Back
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl text-warm-100 font-light mb-6">
          Industry Partners
        </h1>
        <p className="text-warm-100/70 text-lg leading-relaxed mb-12">
          Other photographers and studios: we’re here to support your projects. Hire our team for
          outsourced editing, a dedicated cinematography unit, second-shooting, or album design—so you
          can scale without compromising quality.
        </p>

        <ul className="space-y-8 mb-16">
          <li>
            <h2 className="font-serif text-xl text-warm-100 mb-2">Cinematic video team</h2>
            <p className="text-warm-100/70">
              Need a film crew for a wedding or event? We provide a full cinematic team—DP, second camera, editing—so you can offer films under your brand.
            </p>
          </li>
          <li>
            <h2 className="font-serif text-xl text-warm-100 mb-2">Editing & post-production</h2>
            <p className="text-warm-100/70">
              Overflow editing, color grading, and delivery. Our lead editor works to your style guide and turnaround expectations.
            </p>
          </li>
          <li>
            <h2 className="font-serif text-xl text-warm-100 mb-2">Album design</h2>
            <p className="text-warm-100/70">
              From 20-page albums to 80-page heirlooms. We design to your specs and work with your preferred labs.
            </p>
          </li>
          <li>
            <h2 className="font-serif text-xl text-warm-100 mb-2">Second shooting & associates</h2>
            <p className="text-warm-100/70">
              Experienced second shooters and associates for large or multi-day events. Seamless coverage that matches your look.
            </p>
          </li>
        </ul>

        <Link
          to="/inquire"
          className="inline-block font-serif text-lg tracking-widest uppercase border border-warm-100/30 px-8 py-4 text-warm-100 hover:bg-warm-100 hover:text-stone-950 transition-colors duration-300"
        >
          Request a quote
        </Link>
      </motion.div>
    </div>
  )
}

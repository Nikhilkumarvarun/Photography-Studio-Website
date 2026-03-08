import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroVideo from '../components/HeroVideo'
import { useFeed } from '../hooks/useFeed'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export default function Home() {
  const { curated, loading } = useFeed('all')
  const topWork = curated.slice(0, 6)

  return (
    <>
      <HeroVideo
        src="/hero-cinematic.mp4"
        poster="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
      />

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto px-6 py-24 md:py-32 text-center"
      >
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-warm-100 font-light leading-tight mb-6">
          We don’t just capture moments.
          <br />
          We craft the story you’ll relive forever.
        </h2>
        <p className="text-warm-100/70 text-lg leading-relaxed">
          A collective of photographers, cinematographers, and designers dedicated to luxury events.
          Every frame is intentional. Every album, an heirloom.
        </p>
      </motion.section>

      <section className="border-t border-stone-800/50">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <h2 className="font-serif text-2xl md:text-3xl text-warm-100 tracking-wide">
              Selected Work
            </h2>
            <Link
              to="/portfolio"
              className="text-sm tracking-widest uppercase text-warm-100/70 hover:text-accent transition-colors"
            >
              View all
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px] items-center justify-center">
              <div className="col-span-full flex justify-center py-12">
                <div className="w-8 h-8 border-2 border-warm-100/30 border-t-warm-100 rounded-full animate-spin" />
              </div>
            </div>
          ) : (
            <motion.ul
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {topWork.map((piece) => (
                <motion.li key={piece.id} variants={item}>
                  <Link to={`/feed?highlight=${piece.id}`} className="group block">
                    <div className="aspect-[4/5] overflow-hidden bg-stone-800/50 mb-3">
                      <img
                        src={piece.thumbnail}
                        alt={piece.caption || ''}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-xs tracking-widest uppercase text-warm-100/50">{piece.medium}</p>
                    <p className="font-serif text-warm-100/90 group-hover:text-accent transition-colors">
                      {piece.caption || 'Untitled'}
                    </p>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-6 py-24 text-center"
      >
        <Link
          to="/inquire"
          className="inline-block font-serif text-xl tracking-widest uppercase border border-warm-100/30 px-10 py-4 text-warm-100 hover:bg-warm-100 hover:text-stone-950 transition-colors duration-300"
        >
          Begin the conversation
        </Link>
      </motion.section>
    </>
  )
}

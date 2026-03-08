import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Lightbox from '../components/Lightbox'
import { useFeed } from '../hooks/useFeed'

const categoryTitles = {
  cinematography: 'Cinematography & Films',
  'fine-art': 'Fine Art Photography',
  'album-design': 'Album Architecture & Design',
}

export default function PortfolioCategory() {
  const { category } = useParams()
  const title = categoryTitles[category] || category
  const { items: filtered, loading } = useFeed(category)
  const [lightboxItem, setLightboxItem] = useState(null)

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-6 text-center mb-16"
      >
        <Link
          to="/portfolio"
          className="text-xs tracking-widest uppercase text-warm-100/50 hover:text-accent mb-6 inline-block"
        >
          ← Portfolio
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl text-warm-100 font-light">
          {title}
        </h1>
      </motion.header>

      {loading ? (
        <div className="max-w-6xl mx-auto px-6 flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-warm-100/30 border-t-warm-100 rounded-full animate-spin" />
        </div>
      ) : (
        <motion.ul
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filtered.map((item) => (
            <motion.li
              key={item.id}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="text-left w-full group"
              >
                <div className="aspect-[4/5] overflow-hidden bg-stone-800/50 mb-3">
                  <img
                    src={item.thumbnail}
                    alt={item.caption || ''}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="font-serif text-warm-100/90 group-hover:text-accent transition-colors">
                  {item.caption || 'Untitled'}
                </p>
                {item.credits?.length > 0 && (
                  <p className="text-xs text-warm-100/50 mt-1">
                    {item.credits.map((c) => c.name).join(', ')}
                  </p>
                )}
              </button>
            </motion.li>
          ))}
        </motion.ul>
      )}

      <Lightbox
        isOpen={!!lightboxItem}
        onClose={() => setLightboxItem(null)}
        media={lightboxItem}
        credits={lightboxItem?.credits}
      />
    </div>
  )
}

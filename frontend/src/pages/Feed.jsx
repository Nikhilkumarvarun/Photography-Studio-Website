import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from '../components/Lightbox'
import { useFeed } from '../hooks/useFeed'

export default function Feed() {
  const [searchParams] = useSearchParams()
  const highlightId = searchParams.get('highlight')
  const [filter, setFilter] = useState('all')
  const { items, mediaTypes, loading, fromApi } = useFeed(filter)
  const [lightboxItem, setLightboxItem] = useState(null)

  const filtered = useMemo(() => items, [items])

  useEffect(() => {
    if (!highlightId || filtered.length === 0) return
    const item = filtered.find((i) => String(i.id) === String(highlightId))
    if (item) setLightboxItem(item)
  }, [highlightId, filtered])

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-6 text-center mb-12"
      >
        <h1 className="font-serif text-4xl md:text-5xl text-warm-100 font-light mb-4">
          The Feed
        </h1>
        <p className="text-warm-100/70">
          Behind the scenes, team credits, and work across all mediums.
        </p>
      </motion.header>

      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap justify-center gap-2">
          {mediaTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setFilter(type.id)}
              className={`px-5 py-2.5 text-sm tracking-widest uppercase transition-colors ${
                filter === type.id
                  ? 'bg-warm-100/10 text-accent border border-accent/50'
                  : 'text-warm-100/70 hover:text-warm-100 border border-transparent'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="max-w-6xl mx-auto px-6 flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-warm-100/30 border-t-warm-100 rounded-full animate-spin" />
        </div>
      ) : (
        <motion.ul
          layout
          className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="aspect-square"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="w-full h-full block group relative overflow-hidden bg-stone-800/50"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.caption || ''}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/40 transition-colors flex items-end p-4">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="font-serif text-warm-100 text-sm">{item.caption}</p>
                      {item.credits?.length > 0 && (
                        <p className="text-xs text-warm-100/70 mt-0.5">
                          {item.credits.map((c) => c.role).join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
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

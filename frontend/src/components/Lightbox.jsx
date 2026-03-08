import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Lightbox({ isOpen, onClose, media, credits }) {
  useEffect(() => {
    if (!isOpen) return
    const handleEscape = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] lightbox-backdrop flex flex-col items-center justify-center"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center text-warm-100/80 hover:text-warm-100 transition-colors"
            aria-label="Close"
          >
            <span className="text-3xl leading-none">&times;</span>
          </button>

          <div
            className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {media?.type === 'video' ? (
              <video
                src={media.src}
                controls
                autoPlay
                className="max-w-full max-h-[85vh] object-contain"
              />
            ) : (
              <motion.img
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                src={media?.fullSize || media?.thumbnail}
                alt={media?.caption || ''}
                className="max-w-full max-h-[85vh] object-contain"
              />
            )}
          </div>

          {(credits?.length > 0 || media?.caption) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-8 left-0 right-0 text-center px-6"
            >
              {media?.caption && (
                <p className="font-serif text-warm-100/90 text-lg mb-2">{media.caption}</p>
              )}
              {credits?.length > 0 && (
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-warm-100/60">
                  {credits.map((c, i) => (
                    <span key={i}>
                      <span className="text-warm-100/40">{c.role}</span> — {c.name}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

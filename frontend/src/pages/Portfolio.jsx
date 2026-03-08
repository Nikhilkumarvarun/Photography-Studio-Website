import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const categories = [
  {
    slug: 'cinematography',
    title: 'Cinematography & Films',
    description: 'Motion and emotion. Wedding films and teasers that feel like cinema.',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80',
  },
  {
    slug: 'fine-art',
    title: 'Fine Art Photography',
    description: 'Timeless imagery. Portraits and moments crafted with intention.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  },
  {
    slug: 'album-design',
    title: 'Album Architecture & Design',
    description: 'Heirloom books. Every spread designed to tell your story.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
  },
]

export default function Portfolio() {
  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-6 text-center mb-20"
      >
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-100 font-light mb-4">
          Portfolio
        </h1>
        <p className="text-warm-100/70 text-lg">
          Work categorized by medium. Explore films, fine art, and album design.
        </p>
      </motion.header>

      <div className="max-w-6xl mx-auto px-6 space-y-24">
        {categories.map((cat, i) => (
          <motion.article
            key={cat.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <Link to={`/portfolio/${cat.slug}`} className="group block order-2 md:order-1">
              <div className="aspect-[4/5] overflow-hidden bg-stone-800/50">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
            <div className="order-1 md:order-2">
              <h2 className="font-serif text-3xl md:text-4xl text-warm-100 font-light mb-4">
                {cat.title}
              </h2>
              <p className="text-warm-100/70 leading-relaxed mb-8">{cat.description}</p>
              <Link
                to={`/portfolio/${cat.slug}`}
                className="inline-block text-sm tracking-widest uppercase text-warm-100/80 hover:text-accent transition-colors border-b border-warm-100/30 hover:border-accent pb-1"
              >
                View collection
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

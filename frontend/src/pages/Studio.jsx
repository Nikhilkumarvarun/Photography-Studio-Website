import { motion } from 'framer-motion'
import { useTeam } from '../hooks/useTeam'

export default function Studio() {
  const { members, loading } = useTeam()

  return (
    <div className="pt-24 md:pt-32 pb-24">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-6 text-center mb-20"
      >
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-100 font-light mb-4">
          The Studio
        </h1>
        <p className="text-warm-100/70 text-lg">
          A collective of specialists. You’re not hiring a vendor—you’re partnering with people who care about every frame.
        </p>
      </motion.header>

      {loading ? (
        <div className="max-w-5xl mx-auto px-6 flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-warm-100/30 border-t-warm-100 rounded-full animate-spin" />
        </div>
      ) : (
      <div className="max-w-5xl mx-auto px-6 space-y-24">
        {members.map((member, i) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
          >
            <div className={i % 2 === 1 ? 'md:col-start-2' : ''}>
              <div className="aspect-[3/4] overflow-hidden bg-stone-800/50">
                <img
                  src={member.image || member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className={i % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}>
              <p className="text-xs tracking-[0.2em] uppercase text-accent mb-2">{member.role}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-warm-100 font-light mb-4">
                {member.name}
              </h2>
              <p className="text-warm-100/70 leading-relaxed">{member.bio}</p>
            </div>
          </motion.article>
        ))}
      </div>
      )}
    </div>
  )
}

import { motion } from 'framer-motion'

export default function ClientLogin() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md text-center"
      >
        <h1 className="font-serif text-3xl md:text-4xl text-warm-100 font-light mb-4">
          Client Login
        </h1>
        <p className="text-warm-100/70 mb-8">
          Portal for final gallery delivery. Coming soon.
        </p>
        <div className="border border-stone-700 rounded-sm p-8 bg-stone-900/30">
          <p className="text-sm text-warm-100/50">
            If you have login details from your photographer, they will be shared separately. This area will host your private gallery when ready.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

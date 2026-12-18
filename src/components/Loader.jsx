import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="text-center">
        <motion.p
          className="font-display text-5xl text-saffron"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          B.D.
        </motion.p>
        <motion.div
          className="mt-4 h-px bg-saffron mx-auto"
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/**
 * Choreographed load curtain — under 1.4s, then lifts away.
 * Skipped entirely for reduced-motion viewers.
 */
export default function Loader() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(reduce)

  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setDone(true), 1350)
    return () => clearTimeout(t)
  }, [reduce])

  if (reduce) return null

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="loader__inner"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="loader__name">SORREL ASHTON</span>
            <span className="loader__role">Travel Counsellor</span>
            <motion.span
              className="loader__bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

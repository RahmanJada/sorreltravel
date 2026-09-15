import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/**
 * Signature interaction: an airport-style split-flap departures board.
 * Cycles through `words`, flipping each character cell like a Solari board.
 * The board hugs the current word (no fixed width / empty cells) and animates
 * its size smoothly as words change length.
 */

function Cell({ char, index }) {
  const reduce = useReducedMotion()

  // Spaces render as an invisible gap — never an empty flap tile.
  if (char === ' ') {
    return <span className="flap-cell flap-cell--blank" aria-hidden="true" />
  }

  if (reduce) {
    return (
      <span className="flap-cell">
        <span className="flap-face">{char}</span>
      </span>
    )
  }

  return (
    <span className="flap-cell">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={char + index}
          className="flap-face"
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{
            duration: 0.42,
            delay: index * 0.045,
            ease: [0.2, 0.8, 0.2, 1],
          }}
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function SplitFlap({
  words = [],
  interval = 2600,
  label = 'Departures',
}) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (words.length <= 1) return
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words, interval])

  const current = words[i] || ''

  return (
    <div className="splitflap" aria-label={`${label}: ${current}`}>
      <span className="splitflap__label">
        <span className="splitflap__dot" />
        {label}
      </span>
      <motion.span
        className="splitflap__board"
        layout={!reduce}
        transition={{ layout: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } }}
      >
        {current.split('').map((c, idx) => (
          <Cell key={idx} char={c} index={idx} />
        ))}
      </motion.span>
    </div>
  )
}

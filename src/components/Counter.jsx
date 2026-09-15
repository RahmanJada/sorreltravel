import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/**
 * Counts from 0 to `to` when scrolled into view.
 * `prefix`/`suffix` wrap the value; `suffix` renders in the accent colour.
 * With reduced motion, the final value is shown immediately.
 */
export default function Counter({ to, duration = 1.8, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (reduce) {
      setVal(to)
      return
    }
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, duration, reduce])

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix && <span className="u">{suffix}</span>}
    </span>
  )
}

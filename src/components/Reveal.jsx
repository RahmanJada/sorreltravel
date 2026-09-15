import { motion, useReducedMotion } from 'framer-motion'

/**
 * Scroll-triggered reveal. Fades + rises into view once.
 * `delay` staggers siblings; `y` controls travel distance.
 * Respects prefers-reduced-motion — content renders immediately, never
 * left hidden behind an animation that a viewer has opted out of.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  as = 'div',
  className,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <MotionTag className={className} {...rest}>
        {children}
      </MotionTag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

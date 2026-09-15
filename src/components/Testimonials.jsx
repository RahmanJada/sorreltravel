import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'

/**
 * NOTE: these are clearly marked SAMPLE testimonials for layout only.
 * Replace with Sorrel's real, attributable client quotes before launch —
 * never publish fabricated reviews as genuine.
 *
 * Design: a fanned row of tilted quote cards on tablet + desktop. On mobile
 * the cards become a single auto-looping carousel (2s per card). Falls back
 * to a static stack for reduced-motion viewers.
 */
const SAMPLES = [
  {
    quote:
      'Our travel just happens now, one person, any hour, and never a call centre in sight.',
    who: 'Operations Director',
    org: 'SME professional services',
    tint: '#efe7d6',
  },
  {
    quote:
      'A last minute reroute across three time zones, sorted before we’d even landed.',
    who: 'Managing Director',
    org: 'Manufacturing group',
    tint: '#dce8e1',
  },
  {
    quote:
      'Impartial, honest, and on our side. If it’s not worth booking, Sorrel says so.',
    who: 'Founder',
    org: 'Creative agency',
    tint: '#dfe8ef',
  },
]

function initials(s) {
  return s
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function Card({ t, i }) {
  return (
    <figure className={`loud-card loud-card--${i}`} style={{ background: t.tint }}>
      <span className="loud-mark">&ldquo;</span>
      <p className="loud-quote">{t.quote}</p>
      <figcaption className="loud-attr">
        <span className="loud-avatar">{initials(t.who)}</span>
        <span className="loud-meta">
          <span className="loud-who">{t.who}</span>
          <span className="loud-org">{t.org}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function useIsMobile() {
  const query = '(max-width: 760px)'
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return isMobile
}

function Head() {
  return (
    <div className="loud-head">
      <Reveal>
        <span className="pill-label">In their words</span>
        <h2 className="h2">
          The same person,{' '}
          <span className="serif-accent">every single time.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="lead" style={{ maxWidth: '38ch' }}>
          Honest words from people who stopped booking travel themselves, and
          never looked back.
        </p>
      </Reveal>
    </div>
  )
}

const NOTE =
  'Sample quotes shown for layout, to be replaced with Sorrel’s real client testimonials before launch.'

/* Mobile: one card at a time, auto-looping every 2 seconds. */
function MobileCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(
      () => setActive((a) => (a + 1) % SAMPLES.length),
      2000,
    )
    return () => clearInterval(id)
  }, [paused])

  return (
    <div
      className="loud-mobile"
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="loud-mobile-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Card t={SAMPLES[active]} i={active} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="loud-dots">
        {SAMPLES.map((_, i) => (
          <button
            key={i}
            className={`loud-dot ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`Show testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function Testimonials() {
  const reduce = useReducedMotion()
  const isMobile = useIsMobile()

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <Head />

        {isMobile && !reduce ? (
          <MobileCarousel />
        ) : (
          <div className="loud-cards">
            {SAMPLES.map((t, i) => (
              <motion.div
                className="loud-card-wrap"
                key={i}
                initial={reduce ? false : { opacity: 0, y: 44 }}
                whileInView={reduce ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                <Card t={t} i={i} />
              </motion.div>
            ))}
          </div>
        )}

        <p className="tmnl-note">{NOTE}</p>
      </div>
    </section>
  )
}

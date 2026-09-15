import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'

const ITEMS = [
  {
    q: 'What does it cost to work with you?',
    a: 'You deal with the same Travel Counsellor throughout, with no expensive out of hours charges and no call centre fees. We agree how I work with your organisation up front, so there are no surprises, just impartial advice and travel handled properly.',
  },
  {
    q: 'Are you really available 24/7?',
    a: 'Yes, genuinely, every day of the year, including evenings, weekends and holidays. When a flight is cancelled at 2am on the other side of the world, you reach me, not a queue.',
  },
  {
    q: 'Do you only handle corporate travel?',
    a: 'Corporate and business travel is the core of what I do, but I look after holiday and luxury leisure travel too. Multi centre, long haul and complex trips are exactly where I come into my own, the more challenging the brief, the better.',
  },
  {
    q: 'How is this different from booking online myself?',
    a: 'A booking engine sells you what is easiest to sell. I offer impartial advice and work for you, not the suppliers, across air, rail, hotels, car hire, currency, and everything in between, with one accountable point of contact when plans change.',
  },
  {
    q: 'Is my travel financially protected?',
    a: 'You have the security of dealing with Travel Counsellors, a highly reputable, global, award winning company, with the appropriate protection in place for your arrangements. I can talk you through exactly what applies to your trips.',
  },
]

function Row({ item, open, onToggle, index }) {
  return (
    <div className={`faq-row ${open ? 'is-open' : ''}`}>
      <button className="faq-q" onClick={onToggle} aria-expanded={open}>
        <span className="faq-idx">0{index + 1}</span>
        <span className="faq-q-text">{item.q}</span>
        <span className="faq-plus" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-a-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <p className="faq-a">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq" id="faq">
      <div className="container faq__grid">
        <Reveal className="faq__intro">
          <span className="pill-label">Good to know</span>
          <h2 className="h2" style={{ marginTop: 20 }}>
            Questions, <span className="serif-accent">answered.</span>
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            Straight answers, the same honest advice you&rsquo;d get on the phone.
          </p>
        </Reveal>

        <Reveal className="faq__list" delay={0.1}>
          {ITEMS.map((item, i) => (
            <Row
              key={i}
              item={item}
              index={i}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

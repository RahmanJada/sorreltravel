import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from './icons.jsx'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Corporate services', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Leisure', href: '#leisure' },
  { label: 'Questions', href: '#faq' },
  { label: 'Enquire', href: '#contact' },
]

function Wordmark() {
  return (
    <a href="#top" className="wordmark" aria-label="Sorrel Ashton — Travel Counsellor">
      <span className="name">SORREL ASHTON</span>
      <span className="role">Travel Counsellor</span>
    </a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  return (
    <>
      <header
        className={`nav nav--on-hero ${scrolled ? 'nav--scrolled' : ''}`}
      >
        <Wordmark />
        <div className="nav-actions">
          <button className="nav-menu-btn" onClick={() => setOpen(true)}>
            <span className="lbl">Menu</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <a href="#contact" className="btn btn--primary">
            Get in touch <ArrowUpRight />
          </a>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="menu-top">
              <Wordmark />
              <button className="menu-close" onClick={() => setOpen(false)}>
                Close ✕
              </button>
            </div>

            <nav className="menu-links">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                >
                  <span className="num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>

            <div className="menu-foot">
              <span>sorrel.ashton@travelcounsellors.com</span>
              <span>0151 223 0085</span>
              <span>Wirral, England, UK</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

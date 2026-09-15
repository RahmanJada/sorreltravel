import { useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import Nav from './components/Nav.jsx'
import Reveal from './components/Reveal.jsx'
import Counter from './components/Counter.jsx'
import Loader from './components/Loader.jsx'
import SplitFlap from './components/SplitFlap.jsx'
import Experiences from './components/Experiences.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import {
  ArrowUpRight,
  Plane,
  Car,
  Train,
  Hotel,
  Calendar,
  Globe,
} from './components/icons.jsx'

/* ---------------- data ---------------- */

const SERVICES = [
  { icon: Plane, title: 'Air travel', body: 'From low cost to full schedule fares, routed, priced and ticketed around how your teams actually travel.' },
  { icon: Hotel, title: 'Accommodation', body: 'Vetted hotels worldwide, booked to your policy and to preference, with the rates and rooms that suit each trip.' },
  { icon: Car, title: 'Global car rental', body: 'Car hire arranged in any market, so the right vehicle is waiting whenever and wherever it is needed.' },
  { icon: Train, title: 'Rail travel', body: 'Domestic and international rail, ticketed and managed end to end, the simplest route handled as carefully as the complex one.' },
  { icon: Calendar, title: 'Conference & exhibition', body: 'Group logistics, venues and delegate travel coordinated as one seamless whole, from first booking to final return.' },
  { icon: Globe, title: 'Foreign exchange', body: 'Currency sorted before departure, so nobody is caught short on arrival, one less thing for your travellers to think about.' },
]

const FACTS = [
  { n: 15, suffix: '+', t: 'Years of experience in corporate & leisure travel' },
  { raw: '24/7', t: 'Genuinely available, every day of the year' },
  { n: 100, suffix: '%', t: 'Impartial, I work for you, not the suppliers' },
]

const STEPS = [
  { num: '01', title: 'Understand your travel', body: 'We start with how your organisation actually moves, policies, preferences, the people and the patterns behind every trip.' },
  { num: '02', title: 'Book & manage', body: 'I handle it end to end, air, rail, hotels, cars and currency, booked to policy, to budget, and to the way you like to work.' },
  { num: '03', title: 'Support, around the clock', body: 'Plans change. I am reachable 24/7 to reroute, rebook and reassure, wherever in the world your people happen to be.' },
]

const DESTINATIONS = ['Philippines', 'Maldives', 'Vietnam', 'Australia & New Zealand', 'Safari', 'South America']

const BOARD = ['LONDON', 'NEW YORK', 'SINGAPORE', 'MALDIVES', 'VIETNAM', 'DUBAI', 'SYDNEY', 'CAPE TOWN']

/* ---------------- hero ---------------- */

function MaskedLine({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <span className={`mask ${className}`}><span>{children}</span></span>
  return (
    <span className={`mask ${className}`}>
      <motion.span
        initial={{ y: '115%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 900], [0, 90])

  return (
    <section className="hero" id="top">
      <div className="hero__bg">
        <motion.img
          src="/hero-city.png"
          alt="Aerial view of a global city at dusk"
          style={reduce ? undefined : { y: imgY }}
        />
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <span className="pill-label on-dark">Independent Travel Counsellor · Wirral, UK</span>
        </motion.div>

        <h1 className="display">
          <MaskedLine delay={0.6}>
            Business travel,
          </MaskedLine>
          <MaskedLine delay={0.74} className="l2">
            <span className="serif-accent">made effortless.</span>
          </MaskedLine>
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          One dedicated person for every trip, impartial advice, one point
          of contact, and support around the clock.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.08 }}
        >
          <a href="#contact" className="btn btn--light">Get in touch <ArrowUpRight /></a>
          <a href="#services" className="btn btn--ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>Explore services</a>
        </motion.div>

        <motion.div
          className="hero__board"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25 }}
        >
          <SplitFlap words={BOARD} label="Departures" interval={2600} />
        </motion.div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <span className="line" />
      </div>
    </section>
  )
}

function TrustBar() {
  const items = ['Backed by Travel Counsellors', 'Global · Award winning', 'Available 24/7', 'Impartial, independent advice']
  return (
    <div className="trustbar">
      <div className="container trustbar__inner">
        {items.map((t) => (
          <span key={t}><span className="dot" />{t}</span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <Reveal className="about__copy">
          <span className="pill-label">About Sorrel</span>
          <h2 className="h2">
            Looking after you isn&rsquo;t a department.{' '}
            <span className="serif-accent">It&rsquo;s the whole business.</span>
          </h2>
          <p className="body">
            I&rsquo;ve spent the last 15 years building a real depth of knowledge in
            travel and looking after SMEs and large corporate organisations. The
            lesson that has stuck: look after the client properly, and the business
            grows itself. You get dedicated support, genuine availability, and
            someone who actually listens, for a booking and travel experience that
            feels smooth and effortless.
          </p>
          <p className="body">
            You&rsquo;ll have the security of a highly reputable, global,
            award winning company behind me, with the added bonus of always dealing
            with the same professional, friendly Travel Counsellor. No call centres,
            no expensive out of hours charges. Just stress free travel arrangements,
            whenever you need them.
          </p>
          <div style={{ marginTop: 32 }}>
            <a href="#contact" className="btn btn--primary">Start a conversation <ArrowUpRight /></a>
          </div>
        </Reveal>

        <Reveal className="about__media" delay={0.15} y={40}>
          <div className="about__photo">
            <img src="/sorrel-portrait.jpg" alt="Sorrel Ashton, Travel Counsellor" />
          </div>
          <div className="about__badge">
            <div className="n">15+</div>
            <div className="t">years looking after corporate &amp; leisure travellers</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__text">
            <span className="pill-label">Corporate services</span>
            <h2 className="h2">
              Everything your company travel needs.{' '}
              <span className="serif-accent">One point of contact.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ maxWidth: '34ch' }}>
              Impartial advice across every part of a trip, because I work for you,
              not the suppliers.
            </p>
          </Reveal>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal className="svc-card" key={s.title} delay={(i % 3) * 0.08}>
                <div className="svc-card__icon"><Icon /></div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Facts() {
  return (
    <section className="section facts">
      <div className="container">
        <Reveal className="facts__head">
          <span className="eyebrow" style={{ color: 'var(--green-glow)' }}>By the numbers</span>
          <h2 className="h2" style={{ marginTop: 18 }}>A different way to travel for work.</h2>
        </Reveal>

        <div className="facts__grid">
          {FACTS.map((f, i) => (
            <Reveal className="fact" key={f.t} delay={i * 0.1}>
              <div className="fact__n">
                {f.raw ? (<>24<span className="u">/7</span></>) : (<Counter to={f.n} suffix={f.suffix} />)}
              </div>
              <div className="fact__t">{f.t}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="section quote">
      <div className="container">
        <Reveal className="quote__inner">
          <div className="quote__mark">&ldquo;</div>
          <blockquote>
            Offering impartial advice, I work for you, <em>not the suppliers.</em>{' '}
            Whatever your company travel needs, you can always rest assured it&rsquo;s
            in safe hands.
          </blockquote>
          <div className="quote__attr">Sorrel Ashton · Travel Counsellor</div>
        </Reveal>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <Reveal style={{ maxWidth: '52ch' }}>
          <span className="pill-label">How it works</span>
          <h2 className="h2" style={{ marginTop: 20 }}>
            Simple to work with.{' '}
            <span className="serif-accent">Impossible to catch off guard.</span>
          </h2>
        </Reveal>

        <div className="process__grid">
          {STEPS.map((s, i) => (
            <Reveal className="step" key={s.num} delay={i * 0.12} y={34}>
              <div className="step__num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Leisure() {
  return (
    <section className="section leisure" id="leisure">
      <div className="container leisure__grid">
        <Reveal className="leisure__copy">
          <span className="pill-label">Beyond the boardroom</span>
          <h2 className="h2">
            And when it&rsquo;s time to <span className="serif-accent">switch off.</span>
          </h2>
          <p className="body">
            I look after holiday and luxury leisure travel too. Wherever you want to
            go and whatever you want to experience, I can help make it happen, in
            fact, the more challenging and obscure the brief, the better. Complex,
            multi centre and long haul trips are exactly where I come into my own.
          </p>
          <div className="chips">
            {DESTINATIONS.map((d) => (<span className="chip" key={d}>{d}</span>))}
          </div>
        </Reveal>

        <Reveal className="leisure__visual" delay={0.15} y={40}>
          <img
            src="/leisure-view.png"
            alt="The Crystal Serenity at anchor, framed through a sea cave"
          />
          <p className="big-serif">
            &ldquo;The more challenging and obscure the trip, the more I like it.&rdquo;
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [email, setEmail] = useState('')
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('Travel enquiry, Website')
    const body = encodeURIComponent(
      `Please get in touch about my travel.\n\nMy email: ${email}`,
    )
    window.location.href = `mailto:sorrel.ashton@travelcounsellors.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="contact-wrap">
          <div className="contact-card">
            <div className="contact-card__left">
              <div className="contact-card__top">
                <svg
                  className="contact-squiggle"
                  width="120"
                  height="40"
                  viewBox="0 0 120 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 24C10 10 26 4 32 16c5 10-6 17-12 10C12 17 30 8 52 14c22 6 40 0 64-8"
                    stroke="var(--green-glow)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
                <h2 className="h2">Let&rsquo;s talk about your travel.</h2>
                <p className="contact-card__lead">
                  Corporate account, a single complex trip, or a holiday you
                  can&rsquo;t face booking yourself, leave your email and
                  I&rsquo;ll be in touch.
                </p>
              </div>

              <div className="contact-card__bottom">
                <form className="contact-book" onSubmit={onSubmit}>
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Your email address"
                  />
                  <button type="submit" aria-label="Send enquiry">
                    <ArrowUpRight />
                  </button>
                </form>
                <p className="contact-card__alt">
                  Prefer to talk? <a href="tel:01512230085">0151 223 0085</a>{' '}
                  <span className="sep">·</span> Available 24/7, Wirral, UK
                </p>
              </div>
            </div>

            <div className="contact-card__media">
              <img src="/contact-ship.jpg" alt="A luxury cruise ship at sea at dusk" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FooterTexture() {
  return (
    <svg
      className="footer__texture"
      viewBox="0 0 1200 640"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M-40 90 C 240 30 420 150 660 96 S 1040 26 1260 104" />
        <path d="M-40 150 C 260 96 430 210 680 150 S 1050 84 1260 160" />
        <path d="M-40 220 C 220 160 470 280 700 214 S 1060 150 1260 226" />
        <path d="M-40 300 C 280 230 440 350 720 288 S 1080 214 1260 300" />
        <path d="M-40 380 C 240 320 480 430 700 372 S 1080 300 1260 384" />
        <path d="M-40 460 C 260 400 460 510 720 452 S 1080 384 1260 470" />
        <path d="M-40 540 C 240 486 470 580 700 536 S 1080 470 1260 556" />
      </g>
    </svg>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__panel">
        <FooterTexture />
        <div className="footer__content">
          <Reveal className="footer__brand">
            <svg
              className="footer__mark"
              width="52"
              height="52"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="24" cy="24" r="22.5" stroke="var(--green-glow)" strokeOpacity="0.45" />
              <path d="M24 5 L27.5 24 L24 43 L20.5 24 Z" fill="var(--green-glow)" />
              <path d="M5 24 L24 20.5 L43 24 L24 27.5 Z" fill="var(--green-soft)" />
            </svg>
            <h2 className="footer__word">
              Sorrel <span className="serif-accent">Ashton</span>
            </h2>
            <p className="footer__tag">
              Corporate &amp; luxury travel, handled personally.
            </p>
            <div className="footer__cta">
              <a href="#contact" className="btn btn--primary">
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </Reveal>

          <div className="footer__cols">
            <div className="footer__col footer__contact">
              <h3 className="footer__h">Contact</h3>
              <p>Wirral, England, United Kingdom</p>
              <p>
                <a href="tel:01512230085">0151 223 0085</a>
              </p>
              <p>
                <a href="mailto:sorrel.ashton@travelcounsellors.com">
                  sorrel.ashton@travelcounsellors.com
                </a>
              </p>
            </div>

            <div className="footer__col">
              <h3 className="footer__h">Connect</h3>
              <a
                className="footer__link"
                href="https://www.linkedin.com/in/sorrelashton/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span className="a">↗</span>
              </a>
              <a
                className="footer__link"
                href="https://business.travelcounsellors.com/gb/sorrel.ashton"
                target="_blank"
                rel="noreferrer"
              >
                Travel Counsellors <span className="a">↗</span>
              </a>
            </div>

            <div className="footer__col footer__explore">
              <h3 className="footer__h">Explore</h3>
              <div className="footer__explore-grid">
                <a href="#about">About</a>
                <a href="#leisure">Leisure</a>
                <a href="#services">Corporate services</a>
                <a href="#experiences">Experiences</a>
                <a href="#process">How it works</a>
                <a href="#faq">Questions</a>
                <a href="#contact">Enquire</a>
              </div>
            </div>
          </div>

          <div className="footer__bar">
            <div className="footer__badges">
              <img src="/tc-logo-iceland.svg" alt="Travel Counsellors for Business" />
              <img className="bta" src="/bta-logo.png" alt="Accreditation" />
            </div>
            <span className="footer__copy">
              © {year} Sorrel Ashton · Travel Counsellor
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
}

export default function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Facts />
        <Quote />
        <Process />
        <Leisure />
        <Experiences />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

import { useState } from 'react'
import Reveal from './Reveal.jsx'

/**
 * Editorial showcase built around Sorrel's own ultra luxury travel photography.
 * Asymmetric 12-col grid with treated imagery + caption reveal on hover.
 * Each tile degrades to a labelled placeholder if its image is swapped out.
 */

const TILES = [
  {
    src: '/exp-crystal-serenity.jpg',
    kicker: 'Ultra luxury cruising',
    title: 'Crystal Serenity',
    line: 'Suites, a near 1:1 crew ratio, a butler as standard. Cruising done properly.',
    area: 'a',
  },
  {
    src: '/exp-pool-deck.jpg',
    kicker: 'Onboard',
    title: 'The pool deck, blue hour',
    line: 'Space you can feel, nobody hunting for a sunbed.',
    area: 'b',
  },
  {
    src: '/exp-dining.jpg',
    kicker: 'At sea',
    title: 'Michelin level dining',
    line: 'Rotated across the ship’s restaurants, every night.',
    area: 'c',
  },
]

function Tile({ tile }) {
  const [broken, setBroken] = useState(false)
  return (
    <figure className={`exp-tile exp-${tile.area}`}>
      {!broken ? (
        <img
          src={tile.src}
          alt={`${tile.title}, ${tile.kicker}`}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <div className="exp-placeholder">
          <span>{tile.title}</span>
          <small>Add image · {tile.src}</small>
        </div>
      )}
      <div className="exp-grain" aria-hidden="true" />
      <figcaption>
        <span className="exp-kicker">{tile.kicker}</span>
        <span className="exp-title">{tile.title}</span>
        <span className="exp-line">{tile.line}</span>
      </figcaption>
    </figure>
  )
}

export default function Experiences() {
  return (
    <section className="section experiences" id="experiences">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__text">
            <span className="pill-label">Experiences</span>
            <h2 className="h2">
              Not a brochure.{' '}
              <span className="serif-accent">Somewhere I&rsquo;ve actually been.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ maxWidth: '32ch' }}>
              The depth is real, not generic, built on relationships and firsthand
              knowledge, from the boardroom to the far side of the world.
            </p>
          </Reveal>
        </div>

        <Reveal className="exp-grid" y={40}>
          {TILES.map((t) => (
            <Tile key={t.area} tile={t} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

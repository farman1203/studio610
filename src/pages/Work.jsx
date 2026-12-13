// PROJECTS PAGE — headline, "Our projects" logo wall (category chips + one row per category), "Trusted by", CTA
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, reduceMotion } from '../lib/scroll'
import { useReveals } from '../lib/reveal'
import Split from '../components/Split'
import Arrow from '../components/Arrow'
import Magnetic from '../components/Magnetic'
import Logo from '../components/Logo'
import { items, cats, marqueeItems, marqueeRows, LIGHT_LOGOS } from '../data/logoItems'
import { trustedBy } from '../data/clients'
import { site } from '../data/site'
import '../styles/project.css'

const heading = [{ words: ['Helping', 'brands'] }, { words: ['stand', 'out.'], italic: true }]

const MARQUEE = 'marquee' // value of the default chip

function ProjectsWall() {
  const [filter, setFilter] = useState(MARQUEE)
  const list = useRef(null)

  // "Marquee projects" → every category as its own row; a category chip → just that category, with all its logos
  const rows = filter === MARQUEE
    ? marqueeRows
    : [{ cat: filter, logos: items.filter(i => i.cat === filter) }]

  // logos fade up one after another whenever the wall appears or the filter changes
  useLayoutEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: list.current, start: 'top 92%', once: true }
      gsap.from('.lg-label', { opacity: 0, x: -14, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity', scrollTrigger: st })
      gsap.from('.lg-logo', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', stagger: 0.03, clearProps: 'transform,opacity', scrollTrigger: st })
    }, list)
    return () => ctx.revert()
  }, [filter])

  return (
    <section className="pr-sec wrap">
      <div className={`lg ${LIGHT_LOGOS ? 'lg-light' : ''}`}>
        <Split text="Our Projects" className="lg-h" />
        <div className="lg-chips rv" role="tablist" aria-label="Filter projects">
          <button role="tab" aria-selected={filter === MARQUEE} className={filter === MARQUEE ? 'on' : ''} onClick={() => setFilter(MARQUEE)}>
            Marquee projects
          </button>
          {cats.map(c => (
            <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="lg-list" ref={list}>
          {rows.map(r => (
            <div className="lg-row" key={r.cat}>
              <h3 className="lg-label">{r.cat}</h3>
              <div className="lg-logos">
                {r.logos.map(item => <Logo item={item} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Work() {
  const root = useReveals()
  useEffect(() => { document.title = `Projects — ${site.name}` }, [])
  return (
    <div ref={root} className="page pr">
      <section className="pg-head wrap">
        <h1 className="mk pr-h" aria-label="Helping brands stand out.">
          {heading.map((l, li) => (
            <span className="line" key={li} aria-hidden="true">
              {l.words.map(w => (
                <Fragment key={w}>
                  <span className="w"><span className={`wi ${l.italic ? 'serif' : ''}`}>{w}</span></span>{' '}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>
      </section>

      <ProjectsWall />

      {trustedBy.length > 0 && (
        <section className="pr-sec pr-trust wrap">
          <h2 className="pr-sec-h rv">Trusted by</h2>
          <p className="lead rv">Beyond the projects above: more of the brands that trust us with their content.</p>
          {trustedBy.map(g => (
            <div className="pr-group" key={g.cat}>
              <h3 className="pr-cat rv">{g.cat}</h3>
              <ul className="pr-names rv">{g.names.map(n => <li key={n}>{n}</li>)}</ul>
            </div>
          ))}
        </section>
      )}

      <section className="pr-cta wrap">
        <span className="lbl rv">Have a project in mind?</span>
        <Split text="Let’s work together" className="pr-cta-h" />
        <div className="rv">
          <Magnetic strength={0.4}><Link className="cta-btn" to="/contact" data-cursor="Go">Get in touch <Arrow size={22} /></Link></Magnetic>
        </div>
      </section>
    </div>
  )
}

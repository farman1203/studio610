// PROJECTS PAGE — headline, "Our projects" logo wall (category chips + one row per category), "Trusted by", CTA
// styles: ../styles/projects.css
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, reduceMotion } from '../lib/scroll'
import { useReveals } from '../lib/reveal'
import { imgUrl } from '../lib/images'
import Split from '../components/Split'
import Arrow from '../components/Arrow'
import Magnetic from '../components/Magnetic'
import { projects } from '../data/projects'
import { trustedBy, moreLogos } from '../data/clients'
import { site } from '../data/site'
import '../styles/project.css'

// true → the logo wall sits on a light "paper" panel (like the reference). Use it if your logos are dark / black.
const LIGHT_LOGOS = false

const heading = [{ words: ['Helping', 'brands'] }, { words: ['stand', 'out.'], italic: true }]

/* Every logo on the wall.
   Picture, in order of preference:
     1. public/stickers/<slug>.webp  (.png / .svg)   — or the exact file name set as  sticker: 'x.webp'  in data/projects.js
     2. the small `logo` of the project
     3. the name as plain text — never a dummy logo.                                                          */
const stickerSources = p => (p.sticker
  ? [{ src: `/stickers/${p.sticker}`, mode: 'is-sticker' }]
  : ['webp', 'png','jpg', 'svg'].map(ext => ({ src: `/stickers/${p.slug}.${ext}`, mode: 'is-sticker' })))

const items = [
  ...projects.map(p => ({
    key: p.slug, cat: p.cat, name: p.title, to: `/project/${p.slug}`, marquee: p.marquee !== false,
    sources: [...stickerSources(p), ...(p.logo ? [{ src: imgUrl(p.logo), mode: 'is-logo' }] : [])],
  })),
  ...moreLogos.map(l => ({
    key: l.file, cat: l.cat, name: l.name, to: null, marquee: l.marquee !== false,
    sources: [{ src: `/stickers/${l.file}`, mode: 'is-sticker' }],
  })),
]
const cats = [...new Set(items.map(i => i.cat))]
const MARQUEE = 'marquee'
const marqueeItems = items.filter(i => i.marquee)

function Logo({ item }) {
  const [n, setN] = useState(0)
  const cur = item.sources[n] // undefined once every picture failed → name as text
  const inner = cur
    ? <img key={cur.src} className={cur.mode} src={cur.src} alt={item.name} loading="lazy" decoding="async" onError={() => setN(n + 1)} />
    : <span className="lg-t">{item.name}</span>
  return item.to
    ? <Link className="lg-logo" to={item.to} title={item.name} data-cursor="View">{inner}</Link>
    : <span className="lg-logo" title={item.name}>{inner}</span>
}

function ProjectsWall() {
  const [filter, setFilter] = useState(MARQUEE)
  const list = useRef(null)

  // "Marquee projects" → every category as its own row; a category chip → just that category, with all its logos
  const rows = filter === MARQUEE
    ? cats.map(c => ({ cat: c, logos: marqueeItems.filter(i => i.cat === c) })).filter(r => r.logos.length)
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
            Marquee projects <sup>{marqueeItems.length}</sup>
          </button>
          {cats.map(c => (
            <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)}>
              {c} <sup>{items.filter(i => i.cat === c).length}</sup>
            </button>
          ))}
        </div>
        <div className="lg-list" ref={list}>
          {rows.map(r => (
            <div className="lg-row" key={r.cat}>
              <h3 className="lg-label">{r.cat}</h3>
              <div className="lg-logos">
                {r.logos.map(item => <Logo key={item.key} item={item} />)}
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

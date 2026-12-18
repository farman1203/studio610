import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger, getLenis, reduceMotion } from '../lib/scroll'
import { useReveals } from '../lib/reveal'
import { pic } from '../lib/images'
import Scene3D from '../components/Scene3D'
import Split, { ScrubText } from '../components/Split'
import Img from '../components/Img'
import Arrow from '../components/Arrow'
import Counter from '../components/Counter'
import Magnetic from '../components/Magnetic'
import Logo from '../components/Logo'
import { marqueeRows, LIGHT_LOGOS } from '../data/logoItems'
import { site } from '../data/site'
import '../styles/home.css'
import '../styles/hero-mark.css'

const pad = n => String(n).padStart(2, '0')
// Flip to true to bring the Three.js scenes back (CTA).
const SHOW_3D = false

/* ═════════ 1. HERO — the sun in the logo grows until it fills the screen ═════════ */
// The mark is "61" with a sun in place of the zero. Scrolling pins the hero: the logo dims, the sun grows until it fills
// the screen, then melts into the page colour. Scrolling back up plays it in reverse. Styles: ../styles/hero-sun.css
//
// Want your logo PICTURE instead of the typed "610"? Put its key here, e.g. 'other-studiologo', and move the sun with MARK_SUN.
const MARK_IMAGE = 'other-studiologo'
const MARK_SUN = { x: 0.60, y: 0.65, d: 0.20 } // sun position on the logo picture: x, y = fraction of its width / height, d = size
let introPlayed = false // first load starts straight away; coming back to Home later waits for the page wipe

function Hero() {
  const ref = useRef(null)
  const glow = useRef(null)

  useLayoutEffect(() => {
    if (reduceMotion()) return // no animation: the static logo, button and hint are shown
    const root = ref.current
    const stage = root.querySelector('.h2-stage')
    const zero = root.querySelector('.h2-zero') // the slot of the sun inside the logo
    const disc = zero.querySelector('i')        // the visible disc inside that slot
    const sun = root.querySelector('.h2-sun')   // full-size sand layer, clipped to a circle

    // where the sun is, measured on the stage (px). Transforms of the disc do not change the slot, so this stays exact.
    const geo = () => {
      const s = stage.getBoundingClientRect(), z = zero.getBoundingClientRect()
      return { W: s.width, H: s.height, d: z.width, cx: z.left - s.left + z.width / 2, cy: z.top - s.top + z.height / 2 }
    }
    const rest = () => { const g = geo(); return `circle(${g.d / 2}px at ${g.cx}px ${g.cy}px)` }
    const full = () => { const g = geo(); return `circle(${Math.hypot(g.W / 2, g.H / 2) * 1.03}px at ${g.W / 2}px ${g.H / 2}px)` }

    let off = false
    const ctx = gsap.context(() => {
      gsap.set(sun, { clipPath: rest })

      // intro: letters rise, the sun pops in, the wordmark and button fade up
      const letters = root.querySelectorAll('.h2-mark .h2-ch')
      const intro = gsap.timeline({ delay: introPlayed ? 0.3 : 0.25, defaults: { ease: 'power4.out' } })
      introPlayed = true
      if (letters.length) intro.from(letters, { yPercent: 45, opacity: 0, duration: 1.2, stagger: 0.1 }, 0)
      else intro.from('.h2-logo', { opacity: 0, y: 30, duration: 1.2 }, 0)
      intro
        .from(disc, { scale: 0, duration: 1.1, ease: 'back.out(1.8)' }, 0.35)
        .from('.h2-name > *', { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 0.7)
        .from('.h2-btn', { y: 24, opacity: 0, duration: 1 }, 1)
        .from('.h2-scroll > span', { opacity: 0, duration: 1 }, 1.4)

      // scroll: pinned. Logo dims → the sun grows from its place in the logo to the whole screen → sand melts into the page colour
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top top', end: '+=120%', pin: true, anticipatePin: 1, scrub: 0.6, invalidateOnRefresh: true },
      })
        .to('.h2-content', { opacity: 0.14, duration: 0.3 }, 0)
        .to('.h2-scroll', { opacity: 0, duration: 0.1 }, 0)
        .set(disc, { opacity: 0 }, 0.001)  // swap the small disc for the growing layer (same place, same size)
        .set(sun, { opacity: 1 }, 0.001)
        .fromTo(sun, { clipPath: rest }, { clipPath: full, ease: 'power2.in', duration: 0.72 }, 0.001)
        .to('.h2-wash', { opacity: 1, ease: 'power1.inOut', duration: 0.26 }, 0.74)
    }, root)

    // fonts change the size of the mark → measure again once they are loaded
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!off) ScrollTrigger.refresh() })
    return () => { off = true; ctx.revert() }
  }, [])

  return (
    <section className="h2" ref={ref}>
      <div className="h2-stage">
        <div className="h2-glow" ref={glow} aria-hidden="true" />
        <div className="h2-content">
          <h1 className="h2-mark" aria-label={`${site.name} Company`}>
            {MARK_IMAGE ? (
              <span className="h2-logo" aria-hidden="true">
                <Img {...pic(MARK_IMAGE, '')} eager style={{ position: 'static', width: '100%', height: 'auto', objectFit: 'contain' }} />
                <span className="h2-zero h2-zero-pos" style={{ left: `${MARK_SUN.x * 100}%`, top: `${MARK_SUN.y * 100}%`, width: `${MARK_SUN.d * 75}%` }}><i /></span>
              </span>
            ) : (
              <>
                <span className="h2-ch" aria-hidden="true">6</span>
                <span className="h2-ch" aria-hidden="true">1</span>
                <span className="h2-zero" aria-hidden="true"><i /></span>
              </>
            )}
          </h1>
          <p className="h2-sr">{site.description}</p>
          <p className="h2-name" aria-hidden="true"><span>{site.name}</span></p>
          <Link className="h2-btn" to="/contact" data-cursor="Go"><span>We’re ready when you are</span><i><Arrow size={14} /></i></Link>
        </div>
        <div className="h2-scroll" aria-hidden="true"><span>Scroll</span><i /></div>
        <div className="h2-sun" aria-hidden="true" />
        <div className="h2-wash" aria-hidden="true" />
      </div>
    </section>
  )
}

/* ═════════ 2. STATEMENT ═════════ */
const statement = [
  'We craft smart marketing solutions:',
  { img: 'aeriq-hero' }, 'brands people remember,',
  { img: 'aeriq-material' }, 'content people share, and campaigns that create measurable success.',
]

function Statement() {
  return (
    <section className="stmt wrap">
      <ScrubText as="h2" parts={statement} className="stmt-t" />
      <p className="rv"><Link className="ul-link" to="/studio">About the studio <Arrow /></Link></p>
    </section>
  )
}

/* ═════════ 3. SERVICES ═════════ */
const groups = [
  {
    label: 'Services', items: [
      { t: 'Digital marketing', d: 'Strategic campaigns that drive traffic, engagement and growth.', img: 'other-digital' },
      { t: 'Performance marketing', d: 'Data-driven advertising that delivers real results.', img: 'other-performace' },
      { t: 'Influencer marketing', d: 'The right creators and partnerships to put your brand in front of the right audience.', img: 'other-influencer' },
      { t: 'Website & SEO', d: 'Optimised websites and SEO strategies that increase visibility and leads.', img: 'other-website' },
      { t: 'Social media marketing', d: 'Content and community management that builds an engaged audience across social platforms.', img: 'other-social_media' },
    ]
  },
]
function Group({ label, items }) {
  const [a, setA] = useState(0)
  const root = useRef(null)
  const st = useRef(null)
  const N = items.length

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    const make = (start, perStep) => {
      st.current = ScrollTrigger.create({
        trigger: root.current,
        start,
        end: () => '+=' + Math.round(N * window.innerHeight * perStep),
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: self => setA(Math.min(N - 1, Math.floor(self.progress * N))),
      })
      return () => { st.current = null }
    }
    // desktop
    mm.add('(min-width: 901px)', () => make('top 72px', 0.55))
    // tablet + mobile: same scroll-stepping, shorter distance per step
    mm.add('(max-width: 900px)', () => make('top 16px', 0.4))
    return () => mm.revert()
  }, [N])

  const pick = k => {
    const s = st.current
    if (!s) return setA(k)
    const y = s.start + ((k + 0.5) / N) * (s.end - s.start)
    const L = getLenis()
    if (L) L.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y })
  }

  return (
    <div className="sg" ref={root}>
      <div className="sg-list rv">
        <h3 className="sg-label">{label}</h3>
        {items.map((it, i) => (
          <div key={it.t} className={`sg-item ${a === i ? 'on' : ''}`}>
            <button className="sg-btn" aria-expanded={a === i} onClick={() => pick(i)}>
              <span>{pad(i + 1)}</span><h4>{it.t}</h4>
            </button>
            <div className="sg-desc"><p>{it.d}</p></div>
          </div>
        ))}
      </div>
      <div className="sg-media rv">
        {items.map((it, i) => <div key={it.t} className={`sg-img ${a === i ? 'on' : ''}`}><Img {...pic(it.img, '')} /></div>)}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section className="svc wrap">
      <div className="svc-head">
        <Split text="Everything under one roof" />
        <p className="rv lead">From brand identity to performance campaigns, one team plans, creates and grows your brand — so nothing is lost between idea and result.</p>
      </div>
      {groups.map(g => <Group key={g.label} {...g} />)}
    </section>
  )
}

/* ═════════ 4. MARQUEE PROJECTS  ═════════ */
function Marquee() {
  const root = useRef(null)
  const glow = useRef(null)


  // category labels and logos fade up one after another when the section scrolls into view
  useLayoutEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top 70%', once: true }
      gsap.from('.mq-label', { opacity: 0, x: -14, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: st })
      gsap.from('.lg-logo', { opacity: 0, y: 22, duration: 0.8, ease: 'power3.out', stagger: 0.035, clearProps: 'transform,opacity', scrollTrigger: st })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className={`mq ${LIGHT_LOGOS ? 'mq-light' : ''}`} id="work" ref={root}>
      <div className="mq-glow" ref={glow} aria-hidden="true" />
      <div className="mq-in wrap">
        <div className="mq-head">
          <Split text="Marquee Projects" className="mq-h" />
          <Link className="mq-btn rv" to="/project" data-cursor="Go">View all projects</Link>
        </div>
        <div className="mq-list">
          {marqueeRows.map(r => (
            <div className="mq-row" key={r.cat}>
              <h3 className="mq-label">{r.cat}</h3>
              <div className="mq-logos">
                {r.logos.map(item => <Logo key={item.key} item={item} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═════════ 5. PROCESS ═════════ */
const processText = ['A brief is a promise. We keep it in the details: the first frame of a reel, the line a customer remembers, and the hour the first order arrives.']

function Process() {
  return (
    <section className="proc wrap">
      <span className="lbl rv">Process</span>
      <ScrubText as="h2" parts={processText} className="proc-t" />
      <div className="proc-grid">
        <figure className="pf pf-a" data-speed="0.5">
          <div className="pf-img wipe" data-zoom><Img {...pic('other-studio')} /></div>
          <figcaption className="rv"><h3>Ideas that inspire, planned with care.</h3><p>Every project starts with the brand: its audience, its goals and its tone. We plan the content, the shoot and the channels together, so what goes live is exactly what was agreed.</p></figcaption>
        </figure>
        <figure className="pf pf-b" data-speed="-0.35">
          <div className="pf-img wipe" data-zoom><Img {...pic('other-library')} pos="50% 30%" /></div>
          <figcaption className="rv"><h3>Shot, edited and posted with the same care.</h3></figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ═════════ 6. STATS — "Since 2026" ═════════ */
const stats = [[26, '', 'Brands we have worked with'], [5, '', 'Services under one roof'], [25, '', 'Content formats we produce']]

function Stats() {
  return (
    <section className="stats">
      <div className="stats-bg" data-zoom><Img {...pic('aeriq-desert', '')} /></div>
      <div className="stats-in wrap">
        <Split text={`Since ${site.year}`} className="stats-h" />
        <p className="rv lead">A young, founder-led studio in {site.city}, building brands one campaign at a time.</p>
        <dl className="stat-grid">
          {stats.map(([n, s, l]) => (
            <div className="rv" key={l}><dt>{l}</dt><dd><Counter to={n} suffix={s} /></dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ═════════ 7. LIFE — pinned horizontal gallery ═════════ */
// const life = ['other-1', 'aeriq-collab', 'other-3', 'other-4', 'other-5', 'other-6', 'other-7']

// function Life() {
//   const root = useRef(null)
//   const track = useRef(null)
//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia()
//     mm.add('(min-width: 801px)', () => {
//       const dist = () => track.current.scrollWidth - window.innerWidth + 40
//       const slide = gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } })
//       // each photo drifts inside its frame while it travels across the screen
//       gsap.utils.toArray('.life-i').forEach(el => {
//         const im = el.querySelector('img')
//         if (!im) return
//         gsap.fromTo(im, { xPercent: -8, scale: 1.3 }, { xPercent: 8, scale: 1.3, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } })
//       })
//     })
//     return () => mm.revert()
//   }, [])
//   return (
//     <section className="life" ref={root}>
//       <div className="life-head wrap">
//         <Split text="Made for the feed, built for results" />
//         <div className="life-side">
//           <p className="rv lead">Reels, posts, stories and shoots — a look at what we create for the brands we work with.</p>
//           <Link className="ul-link rv" to="/studio">How we work <Arrow /></Link>
//         </div>
//       </div>
//       <div className="life-track" ref={track} data-lenis-prevent-touch>
//         {life.map((key, k) => <div className={`life-i li${k % 3}`} key={key}><Img {...pic(key)} /></div>)}
//       </div>
//     </section>
//   )
// }

/* ═════════ 8. CTA ═════════ */
function CTA() {
  return (
    <section className="cta">
      <div className="cta-bg" data-zoom><Img {...pic('thicc-burger', '')} /></div>
      <div className="cta-ov" />
      {SHOW_3D && <Scene3D variant="orbs" />}
      <div className="cta-in wrap">
        <Split text="Have a brief? Let’s talk." className="cta-h" />
        <div className="cta-row rv">
          <Magnetic strength={0.4}><Link className="cta-btn" to="/contact" data-cursor="Go">Start a project <Arrow size={22} /></Link></Magnetic>
          <div className="cta-links"><a className="ul-link" href={`mailto:${site.email}`}>{site.email}</a><span>{site.phone}</span></div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const ref = useReveals()
  useEffect(() => { document.title = `${site.name} — Creative marketing agency, ${site.city}` }, [])
  return (
    <div ref={ref}>
      <Hero />
      <Statement />
      <Services />
      <Marquee />
      <Process />
      <Stats />
      {/* <Life /> */}
      <CTA />
    </div>
  )
}

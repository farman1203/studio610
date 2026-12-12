// // PROJECTS PAGE — headline, client "stickers" grouped by category, "Trusted by" names, CTA (styles: ../styles/projects.css)
// import { Fragment, useEffect, useLayoutEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { gsap, reduceMotion } from '../lib/scroll'
// import { useReveals } from '../lib/reveal'
// import { imgUrl } from '../lib/images'
// import Split from '../components/Split'
// import Arrow from '../components/Arrow'
// import Magnetic from '../components/Magnetic'
// import { projects } from '../data/projects'
// import { trustedBy } from '../data/clients'
// import { site } from '../data/site'
// import '../styles/project.css'

// // headline: words of an italic line use the serif italic
// const heading = [{ words: ['Helping', 'brands'] }, { words: ['stand', 'out.'], italic: true }]

// // projects grouped by their `cat` (order of first appearance in data/projects.js)
// const groups = []
// projects.forEach(p => {
//   let g = groups.find(x => x.cat === p.cat)
//   if (!g) groups.push((g = { cat: p.cat, items: [] }))
//   g.items.push(p)
// })

// const ROT = [-3, 2.5, -1.5, 3.5, -2.5, 1.5, -3.5, 2] // resting tilt of each sticker, in degrees

// /* One client sticker. Picture, in order of preference:
//    1. public/stickers/<slug>.webp   (or .png)  — your sticker-style logo (transparent background looks best)
//    2. the small `logo` of the project (data/projects.js)
//    3. the project name as text — never a dummy logo.                                                   */
// function Sticker({ p }) {
//   const i = projects.findIndex(x => x.slug === p.slug)
//   const sources = [
//     { src: `/stickers/${p.slug}.webp`, mode: 'is-sticker' },
//     { src: `/stickers/${p.slug}.png`, mode: 'is-sticker' },
//     ...(p.logo ? [{ src: imgUrl(p.logo), mode: 'is-logo' }] : []),
//   ]
//   const [n, setN] = useState(0)
//   const cur = sources[n] // undefined once every picture failed → text sticker
//   return (
//     <Link
//       to={`/project/${p.slug}`}
//       className={`sticker ${cur ? cur.mode : 'is-text'}`}
//       style={{ '--r': `${ROT[i % ROT.length]}deg` }}
//       title={p.title}
//       aria-label={p.title}
//       data-cursor="View"
//     >
//       {cur
//         ? <img key={cur.src} src={cur.src} alt="" loading="lazy" decoding="async" onError={() => setN(n + 1)} />
//         : <span className="sticker-t">{p.title}</span>}
//       {cur && <span className="sticker-cap" aria-hidden="true">{p.title}</span>}
//     </Link>
//   )
// }

// export default function Work() {
//   const root = useReveals()
//   useEffect(() => { document.title = `Projects — ${site.name}` }, [])
//   // stickers pop in one after another when their row scrolls into view
//   useLayoutEffect(() => {
//     if (reduceMotion()) return
//     const ctx = gsap.context(() => {
//       gsap.utils.toArray('.pr-row').forEach(row => {
//         gsap.from(row.querySelectorAll('.pr-item'), {
//           y: 46, scale: 0.6, opacity: 0, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.07,
//           clearProps: 'transform,opacity',
//           scrollTrigger: { trigger: row, start: 'top 90%', once: true },
//         })
//       })
//     }, root)
//     return () => ctx.revert()
//   }, [root])

//   return (
//     <div ref={root} className="page pr">
//       <section className="pg-head wrap">
//         <h1 className="mk pr-h" aria-label="Helping brands stand out.">
//           {heading.map((l, li) => (
//             <span className="line" key={li} aria-hidden="true">
//               {l.words.map(w => (
//                 <Fragment key={w}>
//                   <span className="w"><span className={`wi ${l.italic ? 'serif' : ''}`}>{w}</span></span>{' '}
//                 </Fragment>
//               ))}
//             </span>
//           ))}
//         </h1>
//       </section>

//       <section className="pr-sec wrap">
//         <h2 className="pr-sec-h rv">Our projects</h2>
//         {groups.map(g => (
//           <div className="pr-group" key={g.cat}>
//             <h3 className="pr-cat rv">{g.cat}</h3>
//             <ul className="pr-row">
//               {g.items.map(p => <li className="pr-item" key={p.slug}><Sticker p={p} /></li>)}
//             </ul>
//           </div>
//         ))}
//       </section>

//       {trustedBy.length > 0 && (
//         <section className="pr-sec pr-trust wrap">
//           <h2 className="pr-sec-h rv">Trusted by</h2>
//           <p className="lead rv">Beyond the projects above: more of the brands that trust us with their content.</p>
//           {trustedBy.map(g => (
//             <div className="pr-group" key={g.cat}>
//               <h3 className="pr-cat rv">{g.cat}</h3>
//               <ul className="pr-names rv">{g.names.map(n => <li key={n}>{n}</li>)}</ul>
//             </div>
//           ))}
//         </section>
//       )}

//       <section className="pr-cta wrap">
//         <span className="lbl rv">Have a project in mind?</span>
//         <Split text="Let’s work together" className="pr-cta-h" />
//         <div className="rv">
//           <Magnetic strength={0.4}><Link className="cta-btn" to="/contact" data-cursor="Go">Get in touch <Arrow size={22} /></Link></Magnetic>
//         </div>
//       </section>
//     </div>
//   )
// }

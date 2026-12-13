// The logo wall used by BOTH the Home "Marquee Projects" section and the Projects page.
// Logos come from your projects (data/projects.js) plus the extra ones in data/clients.js.
import { imgUrl } from '../lib/images'
import { projects } from './projects'
import { moreLogos } from './clients'

// true → the logo walls sit on a light "paper" background (like the reference). Use it if your logos are dark / black.
export const LIGHT_LOGOS = false

/* Picture for each logo, in order of preference:
     1. public/stickers/<slug>.webp  (.png / .svg)   — or the exact file name set as  sticker: 'x.webp'  in data/projects.js
     2. the small `logo` of the project
     3. the name as plain text — never a dummy logo.                                                          */
const stickerSources = p => (p.sticker
  ? [{ src: `/stickers/${p.sticker}`, mode: 'is-sticker' }]
  : ['webp', 'png', 'svg'].map(ext => ({ src: `/stickers/${p.slug}.${ext}`, mode: 'is-sticker' })))

export const items = [
  ...projects.map(p => ({
    key: p.slug, cat: p.cat, name: p.title, to: `/project/${p.slug}`, marquee: p.marquee !== false,
    sources: [...stickerSources(p), ...(p.logo ? [{ src: imgUrl(p.logo), mode: 'is-logo' }] : [])],
  })),
  ...moreLogos.map(l => ({
    key: l.file, cat: l.cat, name: l.name, to: null, marquee: l.marquee !== false,
    sources: [{ src: `/stickers/${l.file}`, mode: 'is-sticker' }],
  })),
]

export const cats = [...new Set(items.map(i => i.cat))]
export const marqueeItems = items.filter(i => i.marquee)
// one row per category, only the marquee logos (Home page + the "Marquee projects" tab)
export const marqueeRows = cats
  .map(c => ({ cat: c, logos: marqueeItems.filter(i => i.cat === c) }))
  .filter(r => r.logos.length)

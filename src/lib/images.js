// ONE place for every picture on the site. All files live in /public/images/<client>/.
// To swap a photo: replace the file (same name) or change the path below.
// key → [file path inside /public/images, alt text]
export const files = {
  // AeriQ (fragrance)
  'aeriq-clay': ['aeriq/clay.webp', 'AeriQ perfume bottle resting on cracked, sun-baked earth'],
  'aeriq-car': ['aeriq/car.webp', 'AeriQ perfume bottle on the centre console of a car'],
  'aeriq-desert': ['aeriq/desert.webp', 'AeriQ perfume bottle held in an eagle’s claw above a desert'],
  'aeriq-collab': ['aeriq/collab.webp', 'Studio610 and AeriQ collaboration graphic'],
  'aeriq-logo': ['aeriq/logo.webp', 'AeriQ logo'],
  // Labanista (Egyptian desserts)
  'labanista-reel': ['labanista/reel.webp', 'Labanista dessert reel: “Best dessert in Ahmedabad”'],
  'labanista-shop': ['labanista/shop.webp', 'The Labanista shop front on opening day'],
  'labanista-collab': ['labanista/collab.webp', 'Labanista and Studio610 collaboration graphic'],
  'labanista-logo': ['labanista/logo.webp', 'Labanista logo'],
  // Thicc Burgers
  'thicc-burger': ['thicc-burger/burger.webp', 'A Thicc Burgers burger against a bright blue backdrop'],
  'thicc-creative': ['thicc-burger/creative.webp', 'Thicc Burgers social creative: a man eating, with a chat-bubble joke'],
  'thicc-collab': ['thicc-burger/collab.webp', 'Thicc Burgers and Studio610 collaboration graphic'],
  'thicc-logo': ['thicc-burger/logo.webp', 'Thicc Burgers logo'],
  //hero section
  'aeriq-hero': ['aeriq/hero.webp'],
  'aeriq-material': ['/aeriq/material.webp', 'Brick laid in a projecting pattern, catching low sun'],
  // Kulcha Lal Parantha Das — cover is a placeholder card; replace public/images/klpd/cover.webp with a real photo (same name)
  'klpd-cover': ['klpd/cover.webp', 'Kulcha Lal Parantha Das project'],
  // slots for real photos: add the file, then list the key in `gallery` / `logo` in data/projects.js
  'klpd-1':    ['klpd/1.jpg', 'Kulcha Lal Parantha Das — project photo'],
  'klpd-2':    ['klpd/2.jpg', 'Kulcha Lal Parantha Das — project photo'],
  'klpd-3':    ['klpd/3.jpg', 'Kulcha Lal Parantha Das — project photo'],
  'klpd-logo': ['klpd/logo.jpg', 'Kulcha Lal Parantha Das logo'],
  // Nando’s India — cover is a placeholder card; replace public/images/nandos/cover.webp with a real photo (same name)
  'nandos-logo': ['nandos/logo.jpg', 'Nando’s India project'],
  'nandos-1':    ['nandos/1.jpg', 'Nando’s India — project photo'],
  'nandos-2':    ['nandos/2.jpg', 'Nando’s India — project photo'],
  'nandos-3':    ['nandos/3.jpg', 'Nando’s India — project photo'],

  //other
  'other-studio': ['other/studio.webp', 'White card model of a small pavilion on a plinth'],
  'other-library': ['other/library.webp', 'A brick wall crossed by a dark steel handrail'],
  'other-1': ['other/1.jpg'],
  'other-2': ['other/2.jpg'],
  'other-3': ['other/3.jpg'],
  'other-4': ['other/4.jpg'],
  'other-5': ['other/5.jpg'],
  'other-6': ['other/6.jpg'],
  'other-7': ['other/7.jpg'],
  'other-studiologo': ['other/studio610_logo.jpg'],
  'other-digital': ['other/digital.jpg'],
  'other-website': ['other/website.jpg'],
  'other-performace': ['other/performance.jpg'],
  'other-social_media': ['other/social_media.jpg'],
  'other-influencer': ['other/influnecer.jpg'],

  // project logo
  'other-522': ['other/522.jpg'],
  'other-barnyard': ['other/barnyard.jpg'],

}

export const imgUrl = key => {
  if (!files[key]) { console.warn(`[images] unknown key "${key}"`); return '' }
  return `/images/${files[key][0]}`
}

// <Img {...pic('aeriq-clay')} />   or   <Img {...pic('aeriq-clay', '')} />  (empty alt = decorative)
export const pic = (key, alt) => ({ src: imgUrl(key), alt: alt ?? (files[key] ? files[key][1] : '') })

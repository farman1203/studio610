import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/project.css'

// One logo of the wall: tries each picture in item.sources, then falls back to the name as text.
// With a project page (item.to) it is a link, otherwise a plain logo.
export default function Logo({ item }) {
  const [n, setN] = useState(0)
  const cur = item.sources[n] // undefined once every picture failed → name as text
  const inner = cur
    ? <img key={cur.src} className={cur.mode} src={cur.src} alt={item.name} loading="lazy" decoding="async" onError={() => setN(n + 1)} />
    : <span className="lg-t">{item.name}</span>
  return item.to
    ? <Link className="lg-logo" to={item.to} title={item.name} data-cursor="View">{inner}</Link>
    : <span className="lg-logo" title={item.name}>{inner}</span>
}

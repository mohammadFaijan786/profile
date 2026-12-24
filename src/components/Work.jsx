import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { projects } from '../data'

const tabs = [['all', 'All'], ['web', 'Websites'], ['video', 'Videos'], ['design', 'Design'], ['marketing', 'Marketing']]
const hues = { web: ['#7b5cff', '#2b1d6e'], video: ['#ff5d8f', '#5a1634'], design: ['#38d6c4', '#0f4a47'], marketing: ['#ffb84d', '#5a3a0a'] }

export default function Work() {
  const [cat, setCat] = useState('all')
  const grid = useRef(null)
  const list = cat === 'all' ? projects : projects.filter((p) => p.cat === cat)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.card', { y: 40, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
    }, grid)
    return () => ctx.revert()
  }, [cat])

  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(e.currentTarget, { rotateY: x * 10, rotateX: -y * 10, duration: 0.4, transformPerspective: 800 })
  }
  const reset = (e) => gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.6 })

  return (
    <section id="work" className="section">
      <h2>Selected work</h2>
      <div className="tabs" role="tablist">
        {tabs.map(([id, t]) => (
          <button key={id} role="tab" aria-selected={cat === id} className={cat === id ? 'on' : ''} onClick={() => setCat(id)}>{t}</button>
        ))}
      </div>
      <div className="grid" ref={grid}>
<<<<<<< HEAD
        {list.map((p) => {
          const Card = p.link && p.link !== '#' ? 'a' : 'div'
          const linkProps = Card === 'a' ? { href: p.link, target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
          <Card key={p.id} {...linkProps} className="card" onMouseMove={tilt} onMouseLeave={reset}>
            <div className="thumb" style={p.img ? { backgroundImage: `url(${p.img})` } : { background: `linear-gradient(135deg, ${hues[p.cat][0]}, ${hues[p.cat][1]})` }}>
              {p.cat === 'video' && <span className="play" />}
              {p.illustrative && <span className="image-note">Reference image</span>}
            </div>
            <div className="meta"><h3>{p.title}</h3><p>{p.desc}</p></div>
          </Card>
        )})}
=======
        {list.map((p) => (
          <a key={p.id} href={p.link} target="_blank" rel="noreferrer" className="card" onMouseMove={tilt} onMouseLeave={reset}>
            <div className="thumb" style={p.img ? { backgroundImage: `url(${p.img})` } : { background: `linear-gradient(135deg, ${hues[p.cat][0]}, ${hues[p.cat][1]})` }}>
              {p.cat === 'video' && <span className="play" />}
            </div>
            <div className="meta"><h3>{p.title}</h3><p>{p.desc}</p></div>
          </a>
        ))}
>>>>>>> cf4fd724edfe2d6b6208ef3831afed81668c37fa
      </div>
    </section>
  )
}

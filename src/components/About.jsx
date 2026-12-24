import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { profile, stats, testimonials } from '../data'

export default function About() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.num').forEach((el) => {
        const o = { v: 0 }
        gsap.to(o, { v: +el.dataset.to, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = Math.round(o.v)) })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="about" className="section" ref={root}>
      <div className="about">
        <div className="photo" style={{ backgroundImage: `url(${profile.photo})` }} data-reveal />
        <div data-reveal>
          <h2>About me</h2>
          {profile.about.map((t) => <p key={t} className="lead">{t}</p>)}
          <div className="socials">{profile.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}</div>
        </div>
      </div>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.label}><strong><span className="num" data-to={s.value}>0</span>{s.suffix}</strong><span>{s.label}</span></div>
        ))}
      </div>
      <div className="quotes">
        {testimonials.map((t, i) => (
          <blockquote key={i} data-reveal><p>{t.text}</p><footer>{t.name}, {t.role}</footer></blockquote>
        ))}
      </div>
    </section>
  )
}

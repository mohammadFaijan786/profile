import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Hero3D from './Hero3D'
import { profile, heroProof, marquee } from '../data'

export default function Hero() {
  const root = useRef(null)
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero3d', { opacity: 0, scale: 0.8, duration: 1.8 }, 0)
        .from('.badge', { y: 20, opacity: 0, duration: 0.8 }, 0.1)
        .from('.line > span', { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.15 }, 0.25)
        .from('.hero-sub, .hero-cta, .trust li', { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, '-=0.7')
        .from('.proof', { x: 80, opacity: 0, duration: 1, stagger: 0.18 }, '-=0.9')
        .from('.ticker', { opacity: 0, y: 30, duration: 0.9 }, '-=0.6')
      if (!still) gsap.to('.proof', { y: '+=14', duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.5 })
    }, root)
    return () => ctx.revert()
  }, [])

  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hi, I saw your portfolio and want a quote for my project.')}`
  return (
    <section id="top" className="hero" ref={root}>
      <Hero3D />
      <div className="hero-copy">
        <div className="badge"><i className="pulse" />{profile.badge}</div>
        <h1>{profile.headline.map((l) => <span className="line" key={l}><span>{l}</span></span>)}</h1>
        <p className="hero-sub">{profile.sub}</p>
        <div className="hero-cta">
          <a className="btn" href="#contact">Get a free quote</a>
          <a className="btn btn-wa" href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          <a className="btn btn-ghost" href="#work">See my work</a>
        </div>
        <ul className="trust">{profile.trust.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="proofs">
        {heroProof.map((p) => (
          <div className="proof" key={p.label}><strong style={{ color: p.color }}>{p.value}</strong><span>{p.label}</span></div>
        ))}
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">{[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}</div>
      </div>
    </section>
  )
}

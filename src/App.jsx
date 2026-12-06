import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import { profile } from './data'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) =>
        gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      )
    })
    return () => ctx.revert()
  }, [])
  return (
    <>
      <Navbar />
      <main><Hero /><Work /><Services /><About /><Contact /></main>
      <footer className="foot">© {new Date().getFullYear()} {profile.name}. Built with React, GSAP and Three.js.</footer>
      <a className="wa" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">Chat on WhatsApp</a>
    </>
  )
}

import { useState } from 'react'
import { profile, services } from '../data'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(e.target) })
      setStatus(res.ok ? 'sent' : 'error')
      if (res.ok) e.target.reset()
    } catch { setStatus('error') }
  }
  return (
    <section id="contact" className="section contact">
      <div>
        <h2>Let's talk about your project</h2>
        <p className="lead">Reply 24 ghante ke andar. Free quote, no pressure.</p>
        <ul className="info">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp me directly</a></li>
          <li>{profile.location}</li>
        </ul>
      </div>
      <form onSubmit={submit}>
        <input type="hidden" name="_subject" value="New portfolio enquiry" />
        <input type="text" name="_honey" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
        <label>Name<input name="name" required /></label>
        <label>Email or phone<input name="contact" required /></label>
        <label>Service
          <select name="service">{services.map((s) => <option key={s.id}>{s.title}</option>)}<option>Not sure yet</option></select>
        </label>
        <label>Budget
          <select name="budget"><option>Under ₹5,000</option><option>₹5,000 to ₹20,000</option><option>₹20,000+</option></select>
        </label>
        <label>Tell me about your project<textarea name="message" rows="4" required /></label>
        <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send enquiry'}</button>
        {status === 'sent' && <p className="ok">Enquiry sent. I'll reply within 24 hours.</p>}
        {status === 'error' && <p className="err">Message not sent. Please email or WhatsApp me directly.</p>}
      </form>
    </section>
  )
}

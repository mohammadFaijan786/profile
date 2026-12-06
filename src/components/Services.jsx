import { services, process } from '../data'
export default function Services() {
  return (
    <section id="services" className="section">
      <h2>What I can do for your business</h2>
      <div className="svc-grid">
        {services.map((s) => (
          <article className="svc" key={s.id} data-reveal>
            <h3>{s.title}</h3>
            <p className="price">{s.price}</p>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <a href={`#contact`} data-service={s.title} className="btn btn-ghost btn-sm">Ask for a quote</a>
          </article>
        ))}
      </div>
      <h2 className="sub-h">How we work together</h2>
      <ol className="steps">
        {process.map((p, i) => (
          <li key={p.title} data-reveal><span className="dot">{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></li>
        ))}
      </ol>
    </section>
  )
}

import { profile } from '../data'
const links = [['work', 'Work'], ['services', 'Services'], ['about', 'About'], ['contact', 'Contact']]
export default function Navbar() {
  return (
    <header className="nav">
      <a href="#top" className="logo">{profile.name}</a>
      <nav>{links.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
      <a className="btn btn-sm" href="#contact">Hire me</a>
    </header>
  )
}

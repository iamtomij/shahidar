import { useState } from 'react'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'
import { nav, site } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const cv = (
    <a href={site.cvUrl} download target="_blank" rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-denim px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-charcoal hover:-translate-y-0.5">
      <FiDownload aria-hidden /> Hire Me / Download CV
    </a>
  )
  return (
    <header className="sticky top-0 z-40 border-b border-denim/10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="font-display text-xl font-extrabold tracking-[0.18em] text-denim">shahidar</a>
        <ul className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} className="text-sm font-medium text-charcoal/80 hover:text-denim">{n.label}</a></li>
          ))}
        </ul>
        <div className="hidden md:block">{cv}</div>
        <button className="md:hidden p-2 text-denim" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-denim/10 bg-white px-5 pb-5">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3 font-medium text-charcoal border-b border-denim/10">{n.label}</a>
              </li>
            ))}
          </ul>
          <div className="mt-4">{cv}</div>
        </div>
      )}
    </header>
  )
}

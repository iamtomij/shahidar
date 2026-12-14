import { FaFacebookF, FaPinterestP } from 'react-icons/fa'
import { site } from '../data/content'

export default function Footer() {
  const link = 'grid h-10 w-10 place-items-center rounded-full border border-soft/40 text-soft transition hover:bg-soft hover:text-denim'
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-xl font-extrabold tracking-[0.18em]">{site.name}</p>
          <p className="mt-1 text-sm text-white/70">{site.tagline}</p>
        </div>
        <div className="flex gap-3">
          <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={link}><FaFacebookF /></a>
          <a href={site.pinterest} target="_blank" rel="noreferrer" aria-label="Pinterest" className={link}><FaPinterestP /></a>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  )
}

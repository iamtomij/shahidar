import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Section from './Section'
import Img from './Img'
import { gallery, galleryCategories } from '../data/content'

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [idx, setIdx] = useState(null)
  const items = cat === 'All' ? gallery : gallery.filter((g) => g.category === cat)
  const close = useCallback(() => setIdx(null), [])
  const step = useCallback((d) => setIdx((i) => (i + d + items.length) % items.length), [items.length])

  useEffect(() => {
    if (idx === null) return
    const onKey = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [idx, close, step])

  return (
    <Section id="gallery" title="Expo and professional experience" intro="Events, buyer meetings, factory visits and daily work on the laser floor.">
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {galleryCategories.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? 'bg-denim text-white' : 'bg-soft/30 text-denim hover:bg-soft/60'}`}>{c}</button>
        ))}
      </div>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((g, i) => (
          <motion.figure layout key={g.src} className="mb-4 break-inside-avoid overflow-hidden rounded-xl bg-white ring-1 ring-denim/10">
            <button onClick={() => setIdx(i)} className="block w-full overflow-hidden text-left" aria-label={`Enlarge: ${g.caption}`}>
              <Img src={g.src} alt={g.caption} className="w-full object-cover transition duration-500 hover:scale-105" />
            </button>
            <figcaption className="p-3 text-sm"><span className="font-semibold text-denim">{g.category}</span><br /></figcaption>
          </motion.figure>
        ))}
      </div>
      <AnimatePresence>
        {idx !== null && items[idx] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Image viewer"
            className="fixed inset-0 z-50 grid place-items-center bg-charcoal/95 p-4" onClick={close}>
            <button onClick={close} aria-label="Close" className="absolute right-4 top-4 text-white"><FiX size={28} /></button>
            <button onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous image" className="absolute left-3 text-white"><FiChevronLeft size={36} /></button>
            <button onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next image" className="absolute right-3 text-white"><FiChevronRight size={36} /></button>
            <motion.figure key={items[idx].src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <Img eager src={items[idx].src} alt={items[idx].caption} className="max-h-[75vh] w-full rounded-lg object-contain" />
              {/* <figcaption className="mt-3 text-center text-white">{items[idx].caption}</figcaption> */}
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}

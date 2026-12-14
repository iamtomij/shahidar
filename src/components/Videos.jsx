import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlay, FiX } from 'react-icons/fi'
import Section from './Section'
import Img from './Img'
import { videos } from '../data/content'

function Modal({ video, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={video.title}
      className="fixed inset-0 z-50 grid place-items-center bg-charcoal/90 p-4" onClick={onClose}>
      <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close video" className="mb-2 ml-auto flex items-center gap-1 text-white"><FiX size={24} /> Close</button>
        <div className="aspect-video overflow-hidden rounded-lg bg-black">
          {video.youtube ? (
            <iframe className="h-full w-full" title={video.title} allowFullScreen
              src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture" />
          ) : video.file ? (
            <video className="h-full w-full" src={video.file} controls autoPlay />
          ) : (
            <p className="grid h-full place-items-center p-6 text-center text-white/80">
              No video linked yet. Add a YouTube ID or a video file path in src/data/content.js.
            </p>
          )}
        </div>
        <p className="mt-3 text-white">{video.title}</p>
      </div>
    </motion.div>
  )
}

export default function Videos() {
  const [active, setActive] = useState(null)
  return (
    <Section id="videos" tone="tint" title="Direct laser printing videos" intro="Watch the laser printing process on real denim.">
      <div className="grid gap-6 md:grid-cols-3">
        {videos.map((v) => {
          const thumb = v.thumbnail || (v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg` : '')
          return (
            <motion.article key={v.title} whileHover={{ y: -4 }} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-denim/10">
              <button onClick={() => setActive(v)} className="group relative block w-full text-left" aria-label={`Play ${v.title}`}>
                <Img src={thumb} alt={`${v.title} thumbnail`} className="aspect-video w-full object-cover" />
                <span className="absolute inset-0 grid place-items-center bg-charcoal/30 transition group-hover:bg-charcoal/50">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-denim shadow-lg"><FiPlay size={22} className="ml-1" /></span>
                </span>
              </button>
              <div className="p-5">
                <h3 className="font-bold text-denim">{v.title}</h3>
                <p className="mt-1 text-sm text-charcoal/70">{v.description}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
      <AnimatePresence>{active && <Modal video={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </Section>
  )
}

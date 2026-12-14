import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Section from './Section'
import Img from './Img'
import { designs } from '../data/content'

function Card({ d }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
      whileHover={{ y: -6 }} transition={{ duration: 0.35 }} className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-denim/10">
      <div className="overflow-hidden">
        <Img src={d.image} alt={`${d.title} denim design`} className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105" />
      </div>
      <div className="p-5">
        <span className="rounded-full bg-soft/40 px-3 py-1 text-xs font-semibold text-denim">{d.category}</span>
        <h3 className="mt-3 text-lg font-bold text-denim">{d.title}</h3>
        <p className="mt-1 text-sm text-charcoal/70">{d.description}</p>
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? designs : designs.slice(0, 3)
  const canToggle = designs.length > 3
  return (
    <Section id="portfolio" title="Photoshop design portfolio" intro="Denim artwork prepared in Photoshop for laser engraving and washing.">
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {visible.map((d) => <Card key={d.title} d={d} />)}
        </AnimatePresence>
      </motion.div>
      {canToggle && (
        <div className="mt-10 text-center">
          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => setExpanded(!expanded)} aria-expanded={expanded}
            className="rounded-full bg-denim px-8 py-3 font-semibold text-white hover:bg-charcoal">
            {expanded ? 'SEE LESS' : 'SEE MORE'}
          </motion.button>
        </div>
      )}
    </Section>
  )
}

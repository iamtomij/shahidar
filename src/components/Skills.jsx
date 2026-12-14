import { motion } from 'framer-motion'
import { FiZap, FiPenTool, FiLayers, FiPrinter, FiDroplet, FiUsers, FiStar, FiImage } from 'react-icons/fi'
import Section from './Section'
import { skills } from '../data/content'

const icons = { laser: FiZap, pen: FiPenTool, ps: FiImage, layers: FiLayers, print: FiPrinter, drop: FiDroplet, manage: FiUsers, spark: FiStar }

export default function Skills() {
  return (
    <Section id="skills" tone="tint" title="Skills and expertise" intro="Design and machine skills used together, from artwork to finished garment.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => {
          const Icon = icons[s.icon] || FiStar
          return (
            <motion.article key={s.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06 }} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-denim/10">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-denim text-soft"><Icon size={20} aria-hidden /></span>
              <h3 className="mt-4 font-bold text-denim">{s.title}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{s.text}</p>
              {typeof s.level === 'number' && (
                <div className="mt-4" role="progressbar" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.title} level`}>
                  <div className="h-1.5 rounded bg-soft/40"><div className="h-1.5 rounded bg-denim" style={{ width: `${s.level}%` }} /></div>
                </div>
              )}
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}

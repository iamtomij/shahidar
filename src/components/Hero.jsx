import { motion } from 'framer-motion'
import Img from './Img'
import { hero } from '../data/content'

const fade = (d) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d } })

export default function Hero() {
  return (
    <section id="top" className="twill relative overflow-hidden text-white">
      <div className="laser-line pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-soft" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <motion.h1 {...fade(0)} className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{hero.title}</motion.h1>
          <motion.p {...fade(0.1)} className="mt-5 text-lg font-medium text-soft">{hero.subtitle}</motion.p>
          <motion.p {...fade(0.2)} className="mt-5 max-w-xl text-white/80">{hero.intro}</motion.p>
          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap gap-3">
            <motion.a whileHover={{ y: -2 }} href="#portfolio" className="rounded-full bg-white px-6 py-3 font-semibold text-denim">Explore My Portfolio</motion.a>
            <motion.a whileHover={{ y: -2 }} href="#contact" className="rounded-full border border-soft px-6 py-3 font-semibold text-white hover:bg-white/10">Hire Me</motion.a>
          </motion.div>
          <motion.ul {...fade(0.4)} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {hero.highlights.map((h) => (
              <li key={h} className="border-l-2 border-soft pl-3 text-white/90">{h}</li>
            ))}
          </motion.ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <Img eager src={hero.image} alt="Shahidar working with a Jeanologia denim laser machine" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
        </motion.div>
      </div>
    </section>
  )
}

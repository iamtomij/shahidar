import Section from './Section'
import Reveal from './Reveal'
import Img from './Img'
import { about } from '../data/content'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-start gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <Img src={about.image} alt="Portrait of Shahidar" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-3">
          <div className="space-y-4 text-charcoal/80 leading-relaxed">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <dl className="mt-8 divide-y divide-denim/10 border-y border-denim/10">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-denim">{f.label}</dt>
                <dd className="sm:col-span-2 text-charcoal/80">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

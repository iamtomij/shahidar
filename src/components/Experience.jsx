import Section from './Section'
import Reveal from './Reveal'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section id="experience" title="Work experience" intro="Offices I have worked with, my role in each, and how long.">
      <ol className="relative space-y-6 border-l-2 border-soft pl-6">
        {experience.map((job, i) => (
          <Reveal key={i}>
            <li className="relative rounded-xl bg-white p-6 shadow-sm ring-1 ring-denim/10">
              <span
                className={`absolute -left-[33px] top-7 h-3 w-3 rounded-full ring-4 ${job.current ? 'bg-green-500 ring-green-200' : 'bg-denim ring-soft/50'}`}
                aria-hidden
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-sm font-semibold text-denim/70">
                  {job.period}{job.duration ? ` · ${job.duration}` : ''}
                </p>
                {job.current && (
                  <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">Present</span>
                )}
              </div>
              <h3 className="mt-1 text-xl font-bold text-denim">{job.company}</h3>
              <p className="font-medium text-charcoal/80">{job.designation}</p>
              {job.description && <p className="mt-3 text-sm text-charcoal/70">{job.description}</p>}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
import { FiAward } from 'react-icons/fi'
import Section from './Section'
import Reveal from './Reveal'
import { education, trainings } from '../data/content'

export default function Education() {
  return (
    <Section id="education" tone="tint" title="Educational background">
      <ol className="relative space-y-6 border-l-2 border-soft pl-6">
        {education.map((e, i) => (
          <Reveal key={i}>
            <li className="relative rounded-xl bg-white p-6 shadow-sm ring-1 ring-denim/10">
              <span className="absolute -left-[33px] top-7 h-3 w-3 rounded-full bg-denim ring-4 ring-soft/50" aria-hidden />
              <p className="text-sm font-semibold text-denim/70">{e.year}</p>
              <h3 className="mt-1 text-xl font-bold text-denim">{e.degree}</h3>
              <p className="text-charcoal/80">{e.institution} · {e.department}</p>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                {/* <div><dt className="font-semibold text-denim">Professional Training</dt><dd className="text-charcoal/70">{e.training}</dd></div> */}
                {/* <div><dt className="font-semibold text-denim">Certifications</dt><dd className="text-charcoal/70">{e.certifications}</dd></div> */}
              </dl>
            </li>
          </Reveal>
        ))}
      </ol>

      {trainings.length > 0 && (
        <div className="mt-14">
          <Reveal>
            <h3 className="text-2xl font-bold text-denim">Professional Training</h3>
            <p className="mt-2 text-charcoal/70">Additional Courses Completed Beyond My Formal Education.</p>
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trainings.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 0.06}>
                <li className="flex h-full gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-denim/10">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-denim text-soft">
                    <FiAward aria-hidden />
                  </span>
                  <div>
                    <p className="font-bold text-denim">{t.title}</p>
                    {t.institution && <p className="text-sm text-charcoal/80">{t.institution}</p>}
                    {t.year && <p className="text-sm text-charcoal/60">{t.year}</p>}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
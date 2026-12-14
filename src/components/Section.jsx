import Reveal from './Reveal'
export default function Section({ id, title, intro, children, tone = 'white' }) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${tone === 'tint' ? 'bg-[#F3F7FB]' : 'bg-white'}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-12 max-w-2xl">
          <h2 id={`${id}-title`} className="text-3xl sm:text-4xl font-bold text-denim tracking-tight">{title}</h2>
          {intro && <p className="mt-3 text-charcoal/70">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

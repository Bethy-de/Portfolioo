import { ExternalLink, Award } from 'lucide-react'
import { Section, SectionHeading, Reveal } from './ui'
import { timeline, certificates } from '../data/content'

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="04 — Education" title="Learning, in order.">
        University study, plus focused programs in web development, data and machine learning.
      </SectionHeading>

      <ol className="relative ml-2 border-l border-line">
        {timeline.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.05}>
            <li className={`relative pl-8 ${i === timeline.length - 1 ? '' : 'pb-10'}`}>
              <span className={`absolute -left-[5px] top-2 size-[9px] rounded-full ${t.current ? 'bg-saffron ring-4 ring-saffron/20' : 'bg-line border border-mute'}`} />
              <p className="font-mono text-xs text-saffron">{t.period}</p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl">{t.title}</h3>
              <a href={t.url} target="_blank" rel="noreferrer" className="focus-ring text-sm text-mute hover:text-saffron transition-colors">{t.org}</a>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">{t.note}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-24">
        <Reveal><h3 className="font-display text-3xl mb-8">Certificates</h3></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05}>
              <a href={c.url} target="_blank" rel="noreferrer" className="focus-ring group flex h-full items-start gap-4 rounded-xl border border-line bg-panel p-5 transition hover:border-saffron/50 hover:-translate-y-1">
                <Award className="mt-0.5 shrink-0 text-saffron" size={22} strokeWidth={1.5} />
                <div className="flex-1">
                  <p className="font-medium leading-snug">{c.name}</p>
                  <p className="mt-1 text-sm text-mute">{c.issuer || 'Hackathon certificate'}</p>
                </div>
                <ExternalLink size={15} className="mt-1 text-mute transition-colors group-hover:text-saffron" aria-label="Opens certificate" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

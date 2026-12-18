import { Trophy, Medal } from 'lucide-react'
import { Section, SectionHeading, Reveal } from './ui'
import { achievements } from '../data/content'

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading eyebrow="05 — Achievements" title="Hackathons." />
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08} className={a.highlight ? 'lg:row-span-2' : ''}>
            <div className={`h-full rounded-2xl border p-8 ${a.highlight ? 'border-saffron/40 bg-gradient-to-br from-saffron/10 to-transparent' : 'border-line bg-panel'}`}>
              {a.highlight ? <Trophy className="text-saffron mb-6" size={34} strokeWidth={1.4} /> : <Medal className="text-sage mb-4" size={24} strokeWidth={1.5} />}
              <h3 className={`font-display ${a.highlight ? 'text-4xl' : 'text-xl'}`}>{a.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/80">{a.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

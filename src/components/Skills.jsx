import { Code2, LayoutTemplate, Server, Database, BrainCircuit, Wrench } from 'lucide-react'
import { Section, SectionHeading, Reveal } from './ui'
import { skillGroups } from '../data/content'

const Icons = { Code2, LayoutTemplate, Server, Database, BrainCircuit, Wrench }

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="02 — Skills" title="The tools I work with.">
        Grouped by what I use them for, and all drawn from my coursework and projects.
      </SectionHeading>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = Icons[g.icon] || Code2
          return (
            <Reveal key={g.title} delay={i * 0.05} className="bg-ink">
              <div className="group h-full bg-ink p-7 transition-colors hover:bg-panel">
                <Icon className="mb-5 text-saffron transition-transform duration-300 group-hover:-translate-y-0.5" size={24} strokeWidth={1.5} />
                <h3 className="font-display text-xl mb-4">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-paper/80">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

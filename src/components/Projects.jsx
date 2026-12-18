import { motion } from 'framer-motion'
import { ArrowUpRight, Trophy } from 'lucide-react'
import { Section, SectionHeading, Reveal, GithubIcon } from './ui'
import { projects } from '../data/content'

function Visual({ kind }) {
  const common = 'absolute inset-0 w-full h-full'
  return (
    <svg viewBox="0 0 400 220" className={common} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="220" fill="#1c1d21" />
      {kind === 'catering' && (
        <g>
          <circle cx="200" cy="115" r="62" fill="none" stroke="#f0b44c" strokeWidth="1.5" />
          <circle cx="200" cy="115" r="42" fill="none" stroke="#f0b44c" strokeOpacity=".5" />
          <circle cx="200" cy="115" r="16" fill="#f0b44c" fillOpacity=".85" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={200 + 82 * Math.cos((i * Math.PI) / 3)} cy={115 + 82 * Math.sin((i * Math.PI) / 3)} r="4" fill="#8fb996" />
          ))}
        </g>
      )}
      {kind === 'nest' && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={60 + i * 74} y={50 + (i % 2) * 18} width="56" height="84" rx="4" fill="none" stroke="#f3efe7" strokeOpacity={0.55 - i * 0.08} />
          ))}
          <rect x="60" y="160" width="280" height="8" rx="4" fill="#f0b44c" fillOpacity=".8" />
          <rect x="60" y="176" width="170" height="6" rx="3" fill="#f3efe7" fillOpacity=".2" />
        </g>
      )}
      {kind === 'db' && (
        <g fill="none" stroke="#8fb996" strokeWidth="1.5">
          <ellipse cx="200" cy="64" rx="64" ry="16" />
          <path d="M136 64v92c0 9 28 16 64 16s64-7 64-16V64" />
          <path d="M136 110c0 9 28 16 64 16s64-7 64-16" strokeOpacity=".5" />
          <circle cx="320" cy="64" r="6" fill="#f0b44c" stroke="none" />
          <circle cx="80" cy="156" r="6" fill="#f0b44c" stroke="none" />
        </g>
      )}
    </svg>
  )
}

function LinkSlot({ href, label, icon }) {
  const base = 'inline-flex items-center gap-1.5 text-sm'
  if (!href) {
    return (
      <span className={`${base} text-mute/60`} title="Link to be added">
        {icon} {label} <span className="font-mono text-[10px] uppercase tracking-wide">· coming soon</span>
      </span>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${base} focus-ring rounded hover:text-saffron transition-colors`}>
      {icon} {label}
    </a>
  )
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading eyebrow="03 — Projects" title="Selected work.">
        Three projects, from a 24-hour hackathon sprint to a secure database-driven app.
      </SectionHeading>
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="h-full">
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-saffron/50"
            >
              <div className="relative aspect-[20/11] overflow-hidden border-b border-line">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <Visual kind={p.visual} />
                </div>
                {p.badge && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-saffron px-3 py-1 text-xs font-medium text-ink">
                    <Trophy size={12} /> {p.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow mb-2 text-mute">{p.kind}</p>
                <h3 className="font-display text-2xl">{p.name}</h3>
                {p.date && <p className="mt-1 font-mono text-xs text-mute">{p.date}</p>}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/80">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-md bg-ink px-2.5 py-1 font-mono text-xs text-sage">{t}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
                  <LinkSlot href={p.demo} label="Live demo" icon={<ArrowUpRight size={15} />} />
                  <LinkSlot href={p.github} label="GitHub" icon={<GithubIcon className="size-4" />} />
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

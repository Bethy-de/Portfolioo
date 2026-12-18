import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui'

function Glow() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const move = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - r.left}px`)
      el.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{ '--x': '70%', '--y': '30%' }}>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(243,239,231,.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(360px circle at var(--x) var(--y), black, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(360px circle at var(--x) var(--y), black, transparent 70%)',
        }}
      />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(500px circle at var(--x) var(--y), rgba(240,180,76,.07), transparent 60%)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />
    </div>
  )
}

const fade = (i) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="top" className="relative min-h-svh flex items-center">
      <Glow />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pt-28 pb-20">
        <motion.p {...fade(0)} className="eyebrow mb-6">Software Engineering student · Bahir Dar, Ethiopia</motion.p>
        <motion.h1 {...fade(1)} className="font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.98] tracking-tight max-w-4xl">
          Building useful software,<br />
          <span className="text-saffron italic">learning to make it smarter.</span>
        </motion.h1>
        <motion.p {...fade(2)} className="mt-8 max-w-xl text-lg text-mute leading-relaxed">
          I'm <span className="text-paper">{profile.name}</span>, a web developer and aspiring machine learning engineer. I build responsive web apps with React and PHP, and I'm exploring how data and AI can solve real problems.
        </motion.p>
        <motion.div {...fade(3)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#projects" className="focus-ring group inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-medium text-ink transition hover:bg-paper">
            View my projects
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a href={profile.resume} download className="focus-ring inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-saffron hover:text-saffron">
            <Download size={16} /> Download my resume
          </a>
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="focus-ring grid size-11 place-items-center rounded-full border border-line text-mute transition hover:border-saffron hover:text-saffron">
            <GithubIcon className="size-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="focus-ring grid size-11 place-items-center rounded-full border border-line text-mute transition hover:border-saffron hover:text-saffron">
            <LinkedinIcon className="size-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

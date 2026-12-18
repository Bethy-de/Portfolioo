import { nav, profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui'

const YEAR = 2026

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl">{profile.name}<span className="text-saffron">.</span></p>
          <p className="mt-2 max-w-sm text-sm text-mute">Always learning, always building. Thanks for stopping by.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-mute">
          {nav.map((n) => <a key={n.id} href={`#${n.id}`} className="focus-ring hover:text-saffron transition-colors">{n.label}</a>)}
        </nav>
        <div className="flex gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="focus-ring text-mute hover:text-saffron transition-colors"><GithubIcon className="size-5" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="focus-ring text-mute hover:text-saffron transition-colors"><LinkedinIcon className="size-5" /></a>
        </div>
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-mute">© {YEAR} {profile.name}. All rights reserved.</p>
    </footer>
  )
}

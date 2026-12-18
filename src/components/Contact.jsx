import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { Section, SectionHeading, Reveal, GithubIcon, LinkedinIcon } from './ui'
import { profile } from '../data/content'

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!emailOk(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

function Field({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-mute">{label}</label>
      {children}
      {error && <p id={`${name}-err`} role="alert" className="mt-1.5 text-sm text-[#ff8a7a]">{error}</p>}
    </div>
  )
}

const input = 'focus-ring w-full rounded-lg border border-line bg-panel px-4 py-3 text-paper placeholder:text-mute/50 transition-colors focus:border-saffron'

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(false)

  const set = (k) => (e) => {
    setV((s) => ({ ...s, [k]: e.target.value }))
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) return
    // No backend is configured, so we hand the message to the visitor's email app.
    const body = `${v.message}\n\n— ${v.name} (${v.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const a = (k) => ({ id: k, name: k, value: v[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <Section id="contact">
      <SectionHeading eyebrow="06 — Contact" title="Let's talk.">
        I'm open to internships, collaborations and conversations about web development and machine learning.
      </SectionHeading>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <ul className="space-y-5">
            <li><a className="focus-ring group flex items-center gap-4 hover:text-saffron transition-colors" href={`mailto:${profile.email}`}><Mail className="text-saffron" size={20} />{profile.email}</a></li>
            <li><a className="focus-ring flex items-center gap-4 hover:text-saffron transition-colors" href={`tel:${profile.phone.replace(/\s/g, '')}`}><Phone className="text-saffron" size={20} />{profile.phone}</a></li>
            <li className="flex items-center gap-4"><MapPin className="text-saffron" size={20} />{profile.location}</li>
            <li><a className="focus-ring flex items-center gap-4 hover:text-saffron transition-colors" href={profile.github} target="_blank" rel="noreferrer"><GithubIcon className="size-5 text-saffron" />github.com/Bethy-de</a></li>
            <li><a className="focus-ring flex items-center gap-4 hover:text-saffron transition-colors" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="size-5 text-saffron" />LinkedIn profile</a></li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-5" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" error={errors.name}><input {...a('name')} autoComplete="name" className={input} placeholder="Your name" /></Field>
              <Field label="Email" name="email" error={errors.email}><input {...a('email')} type="email" autoComplete="email" className={input} placeholder="you@example.com" /></Field>
            </div>
            <Field label="Subject" name="subject" error={errors.subject}><input {...a('subject')} className={input} placeholder="What is this about?" /></Field>
            <Field label="Message" name="message" error={errors.message}><textarea {...a('message')} rows={5} className={input} placeholder="Tell me a little about your idea or opportunity…" /></Field>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="focus-ring inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-medium text-ink transition hover:bg-paper">
                <Send size={16} /> Compose email
              </button>
              <p className="text-xs text-mute max-w-xs" aria-live="polite">
                {opened
                  ? 'Your email app should have opened with the message ready. Nothing is sent until you press send there.'
                  : 'This opens your email app with the message filled in. It is not sent from this site.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

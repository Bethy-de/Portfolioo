import { Section, SectionHeading, Reveal } from './ui'

const facts = [
  ['Studying', 'BSc Software Engineering, Bahir Dar University (since 2023)'],
  ['Focus', 'Web development, data analysis, machine learning'],
  ['Based in', 'Bahir Dar, Ethiopia'],
  ['Currently', 'Open to internships and collaboration'],
]

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="01 — About" title="A developer who likes understanding how things work." />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-paper/85">
          <p>
            I'm a Software Engineering student at Bahir Dar University. I enjoy building interfaces that are clear, responsive and easy to use. That interest grew through the ALX Frontend Website Development program, where I built interactive, accessible web projects.
          </p>
          <p>
            Alongside the web, I work with Python and data. I completed Udacity's Data Analysis Fundamentals and, more recently, 10 Academy's Machine Learning Engineering and Data Engineering program, where I've been learning data preprocessing, exploratory analysis and model development.
          </p>
          <p>
            I like projects where software meets a real need: a catering app built in 24 hours with a team, a movie manager with secure database operations. I'm looking for opportunities to keep learning, contribute to a team and build things people actually use.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                <dt className="eyebrow pt-0.5 text-mute">{k}</dt>
                <dd className="text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

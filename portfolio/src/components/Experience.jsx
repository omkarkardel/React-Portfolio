import React from 'react'

const roles = [
  {
    company: 'Data-Software Analysis',
    title: 'Web Development Intern',
    period: 'Jan 2026 — Present',
    bullets: ['Built UI components in React', 'Improved page performance']
  },
  {
    company: 'Cognifyz Technologies',
    title: 'Web Developer Intern',
    period: ' Feb 2025 — Mar 2025 ',
    bullets: ['Implemented responsive layouts', 'Collaborated with designers']
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-20 md:py-24 scroll-mt-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Experience</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <div className="mt-10 space-y-6">
          {roles.map((r) => (
            <div key={r.company} className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{r.title} · {r.company}</h3>
                <span className="text-sm text-slate-500">{r.period}</span>
              </div>
              <ul className="mt-3 list-disc list-inside text-sm text-slate-700 space-y-1">
                {r.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience;

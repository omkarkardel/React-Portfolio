import React from 'react'

const schools = [
  { college: 'SPPU', degree: 'B.E in Information Technology', year: '2023 — 2027' },
]

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-24 bg-slate-50 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Education</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <div className="mt-10 space-y-4">
          {schools.map((s) => (
            <div key={s.college} className="rounded-lg border border-slate-200 p-5 bg-white">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{s.degree}</h3>
                <span className="text-sm text-slate-500">{s.year}</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">{s.college}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education;

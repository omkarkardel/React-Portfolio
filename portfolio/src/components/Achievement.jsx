import React from 'react'

const items = [
  '2nd Rank In IT Department(during FE & SE)',
  'IET Scholar',
]

const Achievement = () => {
  return (
    <section id="achievements" className="py-20 md:py-24 scroll-mt-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Achievements</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <ul className="mt-10 list-disc list-inside text-slate-700 space-y-2">
          {items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Achievement;

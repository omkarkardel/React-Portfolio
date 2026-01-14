import React from 'react'

const profiles = [
  { name: 'GitHub', url: 'https://github.com/omkarkardel' },
  { name: 'LeetCode', url: 'https://leetcode.com/your-username' },
  { name: 'HackerRank', url: 'https://hackerrank.com/your-username' },
]

const CodingProfiles = () => {
  return (
    <section id="profiles" className="py-20 md:py-24 bg-slate-50 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Coding Profiles</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          {profiles.map((p) => (
            <a key={p.name} href={p.url} className="px-4 py-2 rounded-md border border-slate-200 bg-white text-sm hover:shadow-sm hover:border-primary text-slate-800" target="_blank" rel="noreferrer">
              {p.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CodingProfiles;

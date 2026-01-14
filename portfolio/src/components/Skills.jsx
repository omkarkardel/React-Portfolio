import React from 'react'

const skills = [
   'React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'C++', 'Github'
]

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-24 scroll-mt-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Skills</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          {skills.map((s) => (
            <span key={s} className="px-3 py-1 rounded-full text-sm bg-white border border-slate-200 shadow-sm">{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills;

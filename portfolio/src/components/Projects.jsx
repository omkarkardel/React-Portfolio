import React from 'react'

const projects = [
  {
    title: 'DevDetective',
    desc: 'DevDetective is a web app where you enter a GitHub username and instantly get complete profile details including links, followers, repositories, join date, and location. Built with a clean UI and powered by the GitHub API.',
    link: '#',
    tech: ['HTML5', 'CSS3', 'Javascript', 'Github API']
  },
  {
    title: 'Razorpay Clone',
    desc: 'Razorpay Website Clone is a frontend project that replicates the UI and layout of the official Razorpay website with a responsive and modern design. Built to practice real-world web design, component structuring, and UI consistency.',
    link: '#',
    tech: ['HTML5', 'Tailwind CSS', 'Javascript']
  },
  {
    title: 'Random Password Generator',
    desc: 'A Password Generator is simple and secure symbol password generator that allows users to create strong passwords based on their preferences.Supports uppercase letters, lowercase letters, numbers, and symbols.',
    link: '#',
    tech: ['HTML5', 'CSS3', 'Javascript']
  }
]

const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-24 bg-slate-50 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Projects</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="rounded-lg border border-slate-200 bg-white p-5 hover:shadow-md hover:border-primary transition-all">
                <h3 className="font-semibold text-lg text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-md text-xs bg-slate-50 border border-slate-200">{t}</span>
                ))}
              </div>
              <a href={p.link} className="mt-4 inline-block text-sm text-primary hover:underline">View</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects;

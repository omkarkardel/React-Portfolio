import React, { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#profiles', label: 'Profiles' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => {
  const [active, setActive] = useState('#about')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = links.map(l => l.href.replace('#', ''))
    const targets = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean)

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const linkClass = (href) =>
    `transition-colors ${active === href ? 'text-primary' : 'text-slate-600 hover:text-primary'}`

  return (
    <header className={`fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200 ${scrolled ? 'shadow-sm' : ''}`}>
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#about" className="text-lg font-semibold text-slate-900">
          <span className="text-primary"></span> My Portfolio
        </a>

        <ul className="flex items-center gap-4 md:gap-6 overflow-x-auto whitespace-nowrap flex-nowrap flex-1 min-w-0">
          {links.map((l) => (
            <li key={l.href} className="flex-shrink-0">
              <a href={l.href} className={`${linkClass(l.href)} flex-shrink-0`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="px-3 py-2 rounded-md bg-primary hover:bg-primary-dark text-white text-sm transition-colors flex-shrink-0">
          Hire Me
        </a>
      </nav>
    </header>
  )
}

export default Navbar;

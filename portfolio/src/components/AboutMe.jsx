import React from 'react'
import profileImg from '../assets/myprofile.png'

const AboutMe = () => {
	return (
		<section id="about" className="py-20 bg-gradient-to-b from-primary/5 to-transparent scroll-mt-24">
			<div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
				<div>
					<p className="text-sm uppercase tracking-wider text-slate-500">𝘏𝘦𝘭𝘭𝘰, 𝘐 𝘢𝘮</p>
					<h1 className="mt-2 text-3xl sm:text-4xl font-bold">𝓞𝓶𝓴𝓪𝓻 𝓚𝓪𝓻𝓭𝓮𝓵</h1>
					<p className="mt-3 text-slate-700">
						Frontend developer who enjoys building clean, accessible interfaces
						with React and Tailwind. I focus on performance, and simple UX.
					</p>
					<div className="mt-6 flex gap-3">
						<a href="#projects" className="px-4 py-2 rounded-md bg-primary hover:bg-primary-dark text-white text-sm transition-colors">View Projects</a>
						<a href="#contact" className="px-4 py-2 rounded-md border border-primary text-primary text-sm hover:bg-primary/10 transition-colors">Contact Me</a>
					</div>
				</div>
				<div className="md:justify-self-end">
					 <div className="h-48 w-48 sm:h-56 sm:w-56 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center overflow-hidden">
						<img
							src={profileImg}
							alt="Omkar Kardel"
							className="h-full w-full object-cover rounded-full"
						/>
					 </div>
        </div>
			</div>
		</section>
	)
}

export default AboutMe;

import React from 'react'

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-24 scroll-mt-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center tracking-tight">Contact</h2>
        <div className="mt-3 h-1 w-12 bg-primary rounded mx-auto"></div>
        <p className="mt-4 text-center text-slate-600">Feel free to reach out for opportunities or collaboration.</p>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <form className="space-y-3">
            <input className="w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Your name" />
            <input className="w-full border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Your email" />
            <textarea className="w-full border border-slate-300 rounded-md px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Message" />
            <button type="button" className="px-4 py-2 rounded-md bg-primary hover:bg-primary-dark text-white text-sm transition-colors">Send</button>
          </form>
          <div className="space-y-2 text-sm text-slate-700">
            <p><span className="font-medium">Email:</span> omkar.dev897@gmail.com</p>
            <p><span className="font-medium">Location:</span> Nashik, India</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact;

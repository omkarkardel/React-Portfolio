import './App.css';
import Achievement from './components/Achievement';
import CodingProfiles from './components/CodingProfiles';
import Experience from './components/Experience';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import AboutMe from './components/AboutMe';
import Contact from './components/Contact';
import Education from './components/Education';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <main className="pt-20">
        <AboutMe />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievement />
        <CodingProfiles />
        <Contact />
      </main>
      <footer className="py-8 border-t border-slate-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-500">
          © {new Date().getFullYear()} 𝘔𝘢𝘥𝘦 𝘸𝘪𝘵𝘩 ❤️ 𝘢𝘯𝘥 ☕ 𝘧𝘳𝘰𝘮 🇮🇳
        </div>
      </footer>
    </div>
  );
}

export default App;

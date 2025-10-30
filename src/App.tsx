import { NavBar } from './components/NavBar'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { UpcomingInterestsSection } from './sections/UpcomingInterestsSection'

function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <UpcomingInterestsSection />
      </main>
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-300 mb-3">
            Prefer email? 
            <a href="mailto:eoudyk@gmail.com" className="text-emerald-400 hover:text-emerald-300 underline ml-1">
              eoudyk@gmail.com
            </a>
          </p>
          <p className="text-gray-400">
            © {new Date().getFullYear()} Emily Oudyk. Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

import { NavBar } from './components/NavBar'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { UpcomingInterestsSection } from './sections/UpcomingInterestsSection'
import { Footer } from './components/Footer'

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
      <Footer />
    </div>
  )
}

export default App

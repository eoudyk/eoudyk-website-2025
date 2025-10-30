
import './App.css'
import { NavBar } from './components/NavBar'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import { UpcomingInterestsSection } from './sections/UpcomingInterestsSection'
import { ContactSection } from './sections/ContactSection'

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <UpcomingInterestsSection />
      <ContactSection />
    </>
  )
}

export default App

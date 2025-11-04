import { NavBar } from './components/NavBar'
import { HeroSection } from './sections/HeroSection'
import { Suspense } from 'react'
import { lazyNamed } from './utils/lazyLoad'

// Lazy load components
const AboutSection = lazyNamed(() => import('./sections/AboutSection'), 'AboutSection')
const ProjectsSection = lazyNamed(() => import('./sections/ProjectsSection'), 'ProjectsSection')
const SkillsSection = lazyNamed(() => import('./sections/SkillsSection'), 'SkillsSection')
const UpcomingInterestsSection = lazyNamed(() => import('./sections/UpcomingInterestsSection'), 'UpcomingInterestsSection')
const Footer = lazyNamed(() => import('./components/Footer'), 'Footer')

function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <HeroSection />
        <Suspense fallback={<div>Loading...</div>}>
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <UpcomingInterestsSection />
        </Suspense>
      </main>
      <Suspense fallback={<div>Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  )
}

export default App

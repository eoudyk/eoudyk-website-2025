import templateScreenshot from '../assets/template-screenshot.webp'
import planHabourScreenshot from '../assets/planharbour-screenshot.webp'
import mindfulWaitScreenshot from '../assets/mindfulwait-screenshot.webp'
// import reactNativeScreenshot from '../assets/react.svg'
import carbonCutSearch from '../assets/carbon-cut-search.webp'
import { MobileProjectsGrid } from '../components/MobileProjectsGrid'
import { DesktopProjectsCarousel } from '../components/DesktopProjectsCarousel'

export function ProjectsSection() {
  const projects = [
    // {
    //   title: "TrueDoku (Coming Soon)",
    //   description: "... A geniunely free sudoku app (sans ads) with a focus on accessibility and user experience.",
    //   tech: ["React-Native", "Expo", "XCode"],
    //   image: reactNativeScreenshot,
    // },
          {
      title: "Carbon Cut Search",
      description: "A lightweight chrome extension that automatically prevents AI-generated summaries on Google Search, reducing carbon emissions from energy-intensive AI processing. Works silently in the background - no setup needed.",
      tech: ["Chrome Webstore","CSS", "TypeScript", "JavaScript", "HTML"],
      image: carbonCutSearch,
      link: "https://chromewebstore.google.com/detail/carbon-cut-search/pphchnicnhdhalpikgjefbnkgachanlj"
    },
    {
      title: "Email templates tracker",
      description: `A super lightweight, web-based, template previewer with Git version control for Mandrill, Ory, Auth0 or other HTML email templates. Perfect for teams on a budget where Mandrill's "everyone is an admin" model makes it hard to track changes with a better search (not just scanning template-slug titles!).`,
      tech: ["Javascript", "HTML", "CSS", "Git"],
      link: "https://github.com/eoudyk/mandrill-previewer",
      image: templateScreenshot,
    },
    {
      title: "MindfulWait",
      description: "A patient-focused healthcare waiting room app that reduces anxiety through real-time wait time updates and *integrated* calming tools like box breathing exercises. This app was initially prototyped and sketched in Lovable.dev before being iterated into a frontend-based demo application.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/eoudyk/mindful-wait-hackathon-demo-2025",
      image: mindfulWaitScreenshot,
    },
    {
      title: "PlanHarbour",
      description: "A full stack application that was put together in under 2 weeks (while sick with COVID) pre-Cursor. Fancy ChatGPT wrapper for planning emergency teaching lessons.",
      tech: ["Vite", "mySQL", "Sass", "Express", "Node.js", "ChatGPT API", "knex.js"],
      image: planHabourScreenshot,
    }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          My Projects
        </h2>
        <MobileProjectsGrid projects={projects} />
        <DesktopProjectsCarousel projects={projects} />
      </div>
    </section>
  )
}
import templateScreenshot from '../assets/template-screenshot.webp'
import planHabourScreenshot from '../assets/planharbour-screenshot.webp'
import mindfulWaitScreenshot from '../assets/mindfulwait-screenshot.webp'
import reactNativeScreenshot from '../assets/react.svg'

export function ProjectsSection() {
  const projects = [
    {
        title: "Better Sudoku (Coming Soon)",
        description: "A geniunely free sudoku app (sans ads) with a focus on accessibility and user experience.",
        tech: ["React-Native", "Expo", "XCode"],
        image: reactNativeScreenshot,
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="h-48 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <img src={project.image} loading="lazy" alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} className="text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center">
                    View Project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export function ProjectsSection() {
  const projects = [
    {
      title: "Project One",
      description: "A full-stack web application built with React and Node.js, featuring real-time collaboration and user authentication.",
      tech: ["React", "Node.js", "MongoDB", "Socket.io"],
      link: "#"
    },
    {
      title: "Project Two",
      description: "An e-commerce platform with advanced search functionality, payment integration, and inventory management.",
      tech: ["TypeScript", "Next.js", "PostgreSQL", "Stripe"],
      link: "#"
    },
    {
      title: "Project Three",
      description: "A mobile-responsive dashboard for data visualization with interactive charts and real-time updates.",
      tech: ["React", "D3.js", "Firebase", "Tailwind"],
      link: "#"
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
                <span className="text-6xl">🚀</span>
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
                <a href={project.link} className="text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
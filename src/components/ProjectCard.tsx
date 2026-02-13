export interface Project {
  title: string
  description: string
  tech: string[]
  link?: string
  image: string
}

export interface ProjectsListProps {
  projects: Project[]
}

interface ProjectCardProps {
  project: Project
  className?: string
  style?: React.CSSProperties
}

export function ProjectCard({ project, className = '', style }: ProjectCardProps) {
  return (
    <div 
      className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 ${className}`}
      style={style}
    >
      <div className="h-48 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
        <img src={project.image} loading="lazy" alt={project.title} className="w-full h-full object-contain" />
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
          <a href={project.link} target="_blank" className="text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center">
            View Project →
          </a>
        )}
      </div>
    </div>
  )
}


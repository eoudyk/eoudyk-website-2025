import { ProjectCard, type ProjectsListProps } from './ProjectCard'

export function MobileProjectsGrid({ projects }: ProjectsListProps) {
  return (
    <div className="grid md:hidden grid-cols-1 gap-8">
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </div>
  )
}


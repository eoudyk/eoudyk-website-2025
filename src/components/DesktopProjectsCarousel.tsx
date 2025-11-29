import { useRef } from 'react'
import { ProjectCard, type ProjectsListProps } from './ProjectCard'

export function DesktopProjectsCarousel({ projects }: ProjectsListProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      // Scroll by one card width (container shows 3 cards, so scroll by 1/3 of visible width)
      const scrollAmount = container.clientWidth / 3
      container.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      // Scroll by one card width (container shows 3 cards, so scroll by 1/3 of visible width)
      const scrollAmount = container.clientWidth / 3
      container.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="hidden md:block relative">
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow duration-300 hover:bg-gray-50"
        aria-label="Scroll left"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <div 
        ref={scrollContainerRef}
        className="overflow-x-auto scrollbar-hide pb-4" 
        style={{ scrollBehavior: 'smooth' }}
      >
        <div className="flex gap-8" style={{ width: 'max-content' }}>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              className="flex-shrink-0"
              style={{ width: 'calc((min(100vw, 1152px) - 3rem - 4rem) / 3)' }}
            />
          ))}
        </div>
      </div>
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow duration-300 hover:bg-gray-50"
        aria-label="Scroll right"
      >
        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}


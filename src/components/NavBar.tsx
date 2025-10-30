export function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#hero" className="text-2xl font-bold text-gray-900 hover:text-emerald-600 transition-colors">
            Emily Oudyk
          </a>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Real human
            </a>
            <a href="#projects" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              (Coding) projects
            </a>
            <a href="#skills" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Skills
            </a>
            <a href="#interests" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Interests
            </a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Contact
            </a>
            <a href="mailto:eoudyk@gmail.com" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">
              Hire me!
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center gap-3 mb-3">
            <div className="flex items-center gap-6">
              <a href="https://github.com/eoudyk" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                GitHub
              </a>
              <a href="https://linkedin.com/in/emilyoudyk" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                LinkedIn
              </a>
            </div>
            <p className="text-gray-300">
              <a href="mailto:eoudyk@gmail.com" className="text-emerald-400 hover:text-emerald-300 underline ml-1">
                eoudyk@gmail.com
              </a>
            </p>
          </div>
          <p className="text-gray-400">
            © {new Date().getFullYear()} Emily Oudyk. Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
  )
}
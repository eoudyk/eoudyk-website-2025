export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 pt-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Emily Oudyk</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
        Product-minded full-stack developer who thrives on ownership and ships with intention
        </p>
        <div className="flex gap-4 justify-center">
          <a 
            href="#projects" 
            className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl"
          >
            View My Work
          </a>
          <a 
            href="mailto:eoudyk@gmail.com"
            className="px-8 py-3 bg-white text-emerald-600 border-2 border-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}
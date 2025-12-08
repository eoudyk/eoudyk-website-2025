import profilePicture from '../assets/profile.webp'

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
            Full Stack Engineer specializing in frontend development with React and TypeScript. Previously at North One, where I built MFA systems, migrated auth providers, created E2E test automation, updated fraud detection models, and helped rebuid the entire frontend stack (web + mobile).
           </p>
           <p className="text-lg text-gray-700 leading-relaxed">
            Tech: TypeScript, React, React Native, Python, GraphQL, AWS (Lambda, DynamoDB, EventBridge), RapidAPI
           </p>
            <p className="text-lg text-gray-700 leading-relaxed">
            Location: Remote from NYC, open to Toronto or other tech hubs 
            </p>
            <div className="flex gap-4 pt-4">
              <a href="https://github.com/eoudyk" target="_blank" rel="noopener noreferrer" 
                 className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                GitHub
              </a>
              <a href="https://linkedin.com/in/emilyoudyk" target="_blank" rel="noopener noreferrer"
                 className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 h-96 flex items-center justify-center shadow-2xl">
            <img src={profilePicture} loading="lazy" alt="Emily Oudyk profile picture holding dog" className="w-full h-full object-cover rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
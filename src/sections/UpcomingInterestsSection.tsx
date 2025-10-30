export function UpcomingInterestsSection() {
  const interests = [
    {
      icon: "🤖",
      title: "AI & Machine Learning",
      description: "Exploring the intersection of AI and web development, particularly in creating intelligent user experiences."
    },
    {
      icon: "🌐",
      title: "Web3 & Blockchain",
      description: "Learning about decentralized applications and the future of the web with blockchain technology."
    },
    {
      icon: "📱",
      title: "Mobile Development",
      description: "Expanding into cross-platform mobile development with React Native and Flutter."
    },
    {
      icon: "♿",
      title: "Accessibility",
      description: "Deepening knowledge in web accessibility to create inclusive experiences for all users."
    }
  ]

  return (
    <section id="interests" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
          Upcoming Interests
        </h2>
        <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          Technologies and areas I'm excited to explore and learn more about
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {interests.map((interest, index) => (
            <div key={index} className="bg-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl mb-4">{interest.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{interest.title}</h3>
              <p className="text-gray-600 leading-relaxed">{interest.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
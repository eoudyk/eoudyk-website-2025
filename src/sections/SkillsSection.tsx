export function SkillsSection() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "React Native", "TypeScript", "JavaScript", "HTML/CSS", "Vue", "Tailwind CSS"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Python", "SQL", "GraphQL", "Jest", "WebDriver IO", "RapidAPI", "CircleCI"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "Docker", "AWS (Lambda, DynamoDB, EventBridge, etc.)", "CI/CD", "Storybook","Figma", "Android Studio", "XCode"]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
          Skills & Technologies
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h3>
              <div className="space-y-3">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
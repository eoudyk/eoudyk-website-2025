export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-emerald-600 to-teal-600">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">
          Let's Work Together
        </h2>
        <p className="text-xl text-emerald-100 mb-12 text-center">
          Have a project in mind or just want to chat? I'd love to hear from you!
        </p>
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold py-4 rounded-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              Send Message
            </button>
          </form>
        </div>
        <div className="mt-12 text-center">
          <p className="text-emerald-100 mb-4">Or connect with me on:</p>
          <div className="flex justify-center gap-6">
            <a href="https://github.com/eoudyk" target="_blank" rel="noopener noreferrer" 
               className="text-white hover:text-emerald-200 transition-colors text-lg font-medium">
              GitHub
            </a>
            <a href="https://linkedin.com/in/emilyoudyk" target="_blank" rel="noopener noreferrer"
               className="text-white hover:text-emerald-200 transition-colors text-lg font-medium">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
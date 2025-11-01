import { useRef } from 'react';

export function UpcomingInterestsSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    
    const scrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
        }
    };
    
    const scrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };
    
    const interests = [
      {
          title: "Accessibility & AI",
          height: 340,
          color: "bg-red-200",
          pattern: "stripes"
      },
      {
          title: "How to Train Your Husky",   
          height: 300,
          color: "bg-blue-200",
          pattern: "stripes"
      },
      {
          title: "Mobile Development",
          height: 380,
          color: "bg-green-200",
          pattern: "corner-lines"
        },
      {
          title: "Marathon Training",
          height: 320,
          color: "bg-purple-200",
          pattern: "top-bottom"
      },
      {
          title: "Note-taking Systems",
          height: 360,
          color: "bg-amber-200",
          pattern: "dotted"
      },
      {
          title: "Cooking: 201",
          height: 280,
          color: "bg-indigo-200",
          pattern: "stripes"
      },
      {
        title: "Scaling Startups",
        height: 250,
        color: "bg-orange-200",
        pattern: "stripes"
      },
      {
          title: "How to Keep Plants Alive",
          height: 310,
          color: "bg-teal-200",
          pattern: "top-bottom"
      },
      {
          title: "Testing & Automation",
          height: 340,
          color: "bg-red-200",
          pattern: "stripes"
      },
    ] as const;
  
    return (
      <section id="interests" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Next Up on the Shelf
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          Topics I'm eager to dive into
          </p>
          <div className="relative">
            {/* Scroll buttons - only visible on mobile */}
            <button
              onClick={scrollLeft}
              className="lg:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border-2 border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
              aria-label="Scroll left"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className="lg:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border-2 border-gray-300 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
              aria-label="Scroll right"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            
            <div 
              ref={scrollContainerRef}
              className="flex justify-center items-end gap-2 lg:flex-wrap overflow-x-auto scrollbar-hide pb-4"
            >
              {interests.map((interest, index) => (
                <div 
                  key={`${interest.title}-${index}`} 
                  className={`${interest.color} rounded-t-sm w-20 flex-shrink-0 relative group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden`} 
                  style={{ height: `${interest.height}px` }}
                >
                {/* Decorative bars based on pattern */}
                {interest.pattern === "top-bottom" && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-3 bg-black opacity-20"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-3 bg-black opacity-20"></div>
                  </>
                )}
                {interest.pattern === "stripes" && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-2 bg-black opacity-15"></div>
                    <div className="absolute top-8 left-0 right-0 h-1 bg-black opacity-10"></div>
                    <div className="absolute bottom-8 left-0 right-0 h-1 bg-black opacity-10"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-black opacity-15"></div>
                  </>
                )}
                {interest.pattern === "dotted" && (
                  <>
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black opacity-20"></div>
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black opacity-20"></div>
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black opacity-20"></div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black opacity-20"></div>
                  </>
                )}
                {interest.pattern === "corner-lines" && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-4 border-b-2 border-black opacity-15"></div>
                    <div className="absolute bottom-0 left-0 right-0 h-4 border-t-2 border-black opacity-15"></div>
                  </>
                )}
                
                <div className="absolute inset-0 flex flex-col justify-center items-center p-2 text-black">
                  <p 
                    className="text-base font-bold text-center mb-2" 
                    style={{ writingMode: 'vertical-lr', textOrientation: 'mixed', transform: 'rotate(180deg)' }}
                  >
                    {interest.title}
                  </p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>
    )
  }
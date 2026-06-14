'use client';

export function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">About Me</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With years of experience in educational consulting and corporate training, I&apos;ve helped numerous organizations and individuals achieve their goals through strategic consulting and comprehensive professional development programs.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              At Educlid Consulting Services, I specialize in designing and implementing tailored solutions that drive measurable results. My expertise spans across business strategy, educational development, and organizational transformation.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-accent mb-2">15+</div>
                <p className="text-sm text-gray-600">Years Experience</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-accent mb-2">200+</div>
                <p className="text-sm text-gray-600">Clients Served</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-accent mb-2">50+</div>
                <p className="text-sm text-gray-600">Certifications</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl overflow-hidden shadow-xl h-96">
            <div className="w-full h-full bg-gradient-to-br from-primary/50 via-accent/20 to-primary flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-6xl font-bold mb-4">Ujjal</div>
                <p className="text-xl">Professional Consultant</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

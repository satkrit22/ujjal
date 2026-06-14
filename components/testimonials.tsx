'use client';

import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, Tech Innovations Inc.',
      message: 'Ujjal\'s consulting transformed our business strategy. His insights and professionalism exceeded our expectations.',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Director, Global Education Network',
      message: 'The training program designed by Ujjal significantly improved our team\'s performance and capabilities.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Founder, Digital Solutions Co.',
      message: 'Working with Ujjal was game-changing. His strategic guidance helped us scale our operations efficiently.',
      rating: 5
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'HR Manager, Enterprise Corp.',
      message: 'The organizational development strategies implemented by Ujjal created lasting positive impacts on our culture.',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Client Testimonials</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Feedback from satisfied clients who have experienced measurable results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map(testimonial => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating).fill(0).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                &quot;{testimonial.message}&quot;
              </p>

              <div>
                <h4 className="font-bold text-primary text-lg">{testimonial.name}</h4>
                <p className="text-accent font-semibold text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

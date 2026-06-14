'use client';

import { Briefcase, BookOpen, Users, TrendingUp } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Briefcase,
      title: 'Business Consulting',
      description: 'Strategic business planning and organizational optimization to drive growth and efficiency.'
    },
    {
      icon: BookOpen,
      title: 'Educational Programs',
      description: 'Comprehensive training and development programs tailored to organizational needs.'
    },
    {
      icon: Users,
      title: 'Team Development',
      description: 'Coaching and mentoring programs to enhance team performance and capabilities.'
    },
    {
      icon: TrendingUp,
      title: 'Growth Strategy',
      description: 'Custom strategies designed to accelerate business growth and market expansion.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Services & Expertise</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive consulting services designed to deliver measurable impact and sustainable growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="mb-6 inline-block p-4 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

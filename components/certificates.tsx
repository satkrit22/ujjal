'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

export function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const certificates = [
    {
      id: 1,
      title: 'Business Consulting Excellence',
      image: '/WhatsApp Image 2026-06-15 at 10.59.10.jpeg',
      year: '2023'
    },
    {
      id: 2,
      title: 'Educational Leadership',
      image: '/WhatsApp Image 2026-06-15 at 11.05.42.jpeg',
      year: '2023'
    },
    {
      id: 3,
      title: 'International Consulting Specialist',
      image: '/WhatsApp Image 2026-06-15 at 11.06.34.jpeg',
      year: '2022'
    },
    {
      id: 4,
      title: 'Strategic Management Certification',
      image: '/WhatsApp Image 2026-06-15 at 11.06.53.jpeg',
      year: '2022'
    },
    {
      id: 5,
      title: 'Organizational Development',
      image: '/WhatsApp Image 2026-06-15 at 11.11.06.jpeg',
      year: '2021'
    },
    {
      id: 6,
      title: 'Organizational Development',
      image: '/WhatsApp Image 2026-06-15 at 15.37.28.jpeg',
      year: '2021'
    },
    {
      id: 7,
      title: 'Organizational Development',
      image: '/WhatsApp Image 2026-06-15 at 15.39.00.jpeg',
      year: '2021'
    }    
  ];

  return (
    <section id="certificates" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Certifications & Achievements</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional credentials and achievements demonstrating expertise and commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map(cert => (
            <div
              key={cert.id}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(cert.image)}
            >
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-primary mb-2 group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>
                <span className="text-sm text-gray-500">{cert.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-black" />
          </button>
          <div className="relative w-full max-w-2xl h-96 md:h-auto" onClick={e => e.stopPropagation()}>
            <Image
              src={selectedImage}
              alt="Certificate"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

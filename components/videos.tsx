'use client';

import { Play } from 'lucide-react';
import { useState } from 'react';

export function Videos() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const videos = [
    {
      id: 1,
      title: 'Business Strategy Fundamentals',
      category: 'business',
      thumbnail: 'bg-gradient-to-br from-primary/40 to-accent/40',
      duration: '15:32'
    },
    {
      id: 2,
      title: 'Digital Transformation Guide',
      category: 'training',
      thumbnail: 'bg-gradient-to-br from-accent/40 to-primary/40',
      duration: '22:45'
    },
    {
      id: 3,
      title: 'Team Leadership Excellence',
      category: 'business',
      thumbnail: 'bg-gradient-to-br from-primary/30 to-accent/30',
      duration: '18:20'
    },
    {
      id: 4,
      title: 'Marketing Strategy Workshop',
      category: 'training',
      thumbnail: 'bg-gradient-to-br from-accent/30 to-primary/30',
      duration: '25:15'
    },
    {
      id: 5,
      title: 'Financial Planning Essentials',
      category: 'business',
      thumbnail: 'bg-gradient-to-br from-primary/50 to-accent/50',
      duration: '20:10'
    },
    {
      id: 6,
      title: 'Innovation in Modern Consulting',
      category: 'training',
      thumbnail: 'bg-gradient-to-br from-accent/50 to-primary/50',
      duration: '17:55'
    }
  ];

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(v => v.category === selectedCategory);

  return (
    <section id="videos" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Video Content</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Educational and professional content covering key consulting topics
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            {['all', 'business', 'training'].map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-accent text-primary'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map(video => (
            <div
              key={video.id}
              className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className={`relative h-40 ${video.thumbnail} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <Play className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
                </div>
                <span className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1 rounded text-sm font-semibold">
                  {video.duration}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-primary group-hover:text-accent transition-colors mb-2">
                  {video.title}
                </h3>
                <span className="text-xs font-semibold text-accent uppercase">
                  {video.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

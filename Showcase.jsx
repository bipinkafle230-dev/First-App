import React from 'react';
import { ShowcaseCard } from '../components';

const Showcase = () => {
  const showcaseItems = [
    {
      id: 1,
      title: 'Neon Dreams',
      description: 'Cyberpunk cityscape with vibrant neon lighting and futuristic architecture',
      image: '🌃',
      likes: 423,
      comments: 67,
      views: '12.4K',
      user: { name: 'Maya Chen', avatar: '👩‍🎨' },
      tags: ['cyberpunk', 'neon', 'futuristic', '3d-art'],
      featured: true
    },
    {
      id: 2,
      title: 'Mountain Serenity',
      description: 'Landscape photography capturing the peaceful morning mist in the Himalayas',
      image: '🏔️',
      likes: 289,
      comments: 34,
      views: '8.7K',
      user: { name: 'Sophie Park', avatar: '📷' },
      tags: ['landscape', 'mountains', 'nature', 'photography'],
      featured: false
    },
    {
      id: 3,
      title: 'Urban Rhythm',
      description: 'Street photography series exploring the movement and energy of city life',
      image: '🌆',
      likes: 156,
      comments: 23,
      views: '5.2K',
      user: { name: 'Alex Thompson', avatar: '🎬' },
      tags: ['street', 'urban', 'movement', 'black-white'],
      featured: true
    },
    {
      id: 4,
      title: 'Abstract Emotions',
      description: 'Digital painting series expressing complex emotions through color and form',
      image: '🎨',
      likes: 312,
      comments: 45,
      views: '9.8K',
      user: { name: 'James Rivera', avatar: '🎸' },
      tags: ['abstract', 'emotions', 'color-theory', 'digital'],
      featured: false
    }
  ];

  return (
    <div className="showcase-container">
      <h1>Featured Showcase Items</h1>
      <div className="showcase-grid">
        {showcaseItems.map(item => (
          <ShowcaseCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Showcase;
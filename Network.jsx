import React from 'react';
import { NetworkCard } from '../components';

const Network = () => {
  const networkUsers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: '👩‍💻',
      title: 'UI/UX Designer',
      location: 'New York',
      skills: ['Figma', 'Prototyping', 'User Research', 'Design Systems'],
      projects: 24,
      followers: '8.3K',
      mutual: 12,
      online: true,
      verified: true
    },
    {
      id: 2,
      name: 'Marcus Lee',
      avatar: '🎮',
      title: 'Game Developer',
      location: 'Seattle',
      skills: ['Unity', 'C#', '3D Modeling', 'VR Development'],
      projects: 18,
      followers: '6.7K',
      mutual: 8,
      online: false,
      verified: true
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      avatar: '📱',
      title: 'Product Designer',
      location: 'Miami',
      skills: ['iOS Design', 'Animation', 'Branding', 'Illustration'],
      projects: 31,
      followers: '12.1K',
      mutual: 5,
      online: true,
      verified: false
    },
    {
      id: 4,
      name: 'David Kim',
      avatar: '🎵',
      title: 'Sound Designer',
      location: 'Chicago',
      skills: ['Ableton', 'Foley', 'Audio Engineering', 'Synthesis'],
      projects: 15,
      followers: '4.9K',
      mutual: 3,
      online: true,
      verified: true
    }
  ];

  return (
    <div className="network-page">
      <h1>Network Connections</h1>
      <div className="network-list">
        {networkUsers.map(user => (
          <NetworkCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Network;
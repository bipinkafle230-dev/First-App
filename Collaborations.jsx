import React from 'react';
import CollabCard from '../components/CollabCard';

const collaborationsData = [
  {
    title: 'Environmental Documentary Series',
    description: 'Multi-part documentary exploring climate solutions through the lens of young innovators worldwide. Seeking passionate storytellers.',
    members: 12,
    needed: ['Video Editor', 'Sound Designer', 'Motion Graphics'],
    category: 'film',
    urgent: true,
    budget: '$5,000 - $15,000',
    duration: '3-6 months',
    remote: true
  },
  {
    title: 'Interactive Art Installation',
    description: 'Large-scale interactive piece combining physical sculpture with AR elements for major gallery exhibition.',
    members: 8,
    needed: ['AR Developer', '3D Artist', 'Installation Artist'],
    category: 'art',
    urgent: false,
    budget: '$10,000 - $25,000',
    duration: '6-8 months',
    remote: false
  },
  {
    title: 'Indie Game Soundtrack',
    description: 'Atmospheric soundtrack for upcoming indie puzzle-adventure game. Looking for composers with fantasy/ambient expertise.',
    members: 5,
    needed: ['Composer', 'Sound Engineer', 'Voice Actor'],
    category: 'music',
    urgent: false,
    budget: '$2,000 - $8,000',
    duration: '2-4 months',
    remote: true
  }
];

const Collaborations = () => {
  return (
    <div className="collaborations-page">
      <h1>Collaboration Opportunities</h1>
      <div className="collaboration-list">
        {collaborationsData.map((collab, index) => (
          <CollabCard key={index} collaboration={collab} />
        ))}
      </div>
    </div>
  );
};

export default Collaborations;
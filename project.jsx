import React, { useState, useEffect } from 'react';
import { PostCard, ShowcaseCard, NetworkCard, CollabCard } from './components';
import Navbar from './components/UI/Navbar';
import Sidebar from './components/UI/Sidebar';
import TabBar from './components/UI/TabBar';
import Modal from './components/UI/Modal';

const CreativeConnectApp = () => {
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState(new Set());
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [showcaseView, setShowcaseView] = useState('grid');

  useEffect(() => {
    // Side effects can be handled here
  }, []);

  const categories = [
    { id: 'all', name: 'All', icon: '✨', color: 'from-purple-500 to-pink-500' },
    { id: 'photography', name: 'Photography', icon: '📸', color: 'from-blue-500 to-cyan-500' },
    { id: 'music', name: 'Music', icon: '🎵', color: 'from-green-500 to-emerald-500' },
    { id: 'design', name: 'Design', icon: '🎨', color: 'from-orange-500 to-red-500' },
    { id: 'writing', name: 'Writing', icon: '✍️', color: 'from-violet-500 to-purple-500' },
    { id: 'film', name: 'Film', icon: '🎬', color: 'from-indigo-500 to-blue-500' },
    { id: 'art', name: 'Digital Art', icon: '🖼️', color: 'from-pink-500 to-rose-500' }
  ];

  const posts = [
    {
      id: 1,
      user: { 
        name: 'Maya Chen', 
        avatar: '👩‍🎨', 
        field: 'Digital Artist', 
        location: 'San Francisco',
        verified: true,
        followers: '12.5K'
      },
      content: 'Working on a new sci-fi concept art series! Looking for a 3D modeler to collaborate and bring these to life. This project explores the intersection of organic forms and futuristic architecture.',
      image: '🌌',
      category: 'design',
      likes: 247,
      comments: 38,
      views: '2.1K',
      type: 'collaboration',
      skills: ['Concept Art', '3D Modeling', 'Sci-Fi', 'Blender'],
      timeAgo: '2h',
      trending: true
    },
    {
      id: 2,
      user: { 
        name: 'James Rivera', 
        avatar: '🎸', 
        field: 'Music Producer', 
        location: 'Austin',
        verified: false,
        followers: '8.2K'
      },
      content: 'Created this ambient soundscape for indie films. The perfect blend of organic textures and electronic elements. Available for licensing or custom work!',
      image: '🎼',
      category: 'music',
      likes: 156,
      comments: 24,
      views: '1.8K',
      type: 'showcase',
      skills: ['Composition', 'Sound Design', 'Indie Music', 'Ableton'],
      timeAgo: '4h',
      trending: false
    },
    {
      id: 3,
      user: { 
        name: 'Sophie Park', 
        avatar: '📷', 
        field: 'Street Photographer', 
        location: 'Portland',
        verified: true,
        followers: '23.1K'
      },
      content: 'Captured the soul of the city during golden hour. Starting a collaborative photography zine project focusing on urban stories. Who wants to contribute?',
      image: '🏙️',
      category: 'photography',
      likes: 389,
      comments: 67,
      views: '4.2K',
      type: 'collaboration',
      skills: ['Street Photography', 'Editorial', 'Zine Publishing', 'Lightroom'],
      timeAgo: '1d',
      trending: true
    },
    {
      id: 4,
      user: { 
        name: 'Alex Thompson', 
        avatar: '🎬', 
        field: 'Filmmaker', 
        location: 'Los Angeles',
        verified: true,
        followers: '45.8K'
      },
      content: 'Just wrapped post-production on this experimental short film. The color grading took forever but so worth it! Looking for film festival submission partners.',
      image: '🎭',
      category: 'film',
      likes: 523,
      comments: 89,
      views: '6.7K',
      type: 'showcase',
      skills: ['Directing', 'Color Grading', 'Post-Production', 'DaVinci'],
      timeAgo: '6h',
      trending: true
    }
  ];

  const showcaseItems = [
    {
      id: 1,
      title: 'Neon Dreams',
      description: 'Cyberpunk cityscape with vibrant neon lighting and futuristic architecture',
      image: '🌃',
      category: 'digital-art',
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
      category: 'photography',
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
      category: 'photography',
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
      category: 'digital-art',
      likes: 312,
      comments: 45,
      views: '9.8K',
      user: { name: 'James Rivera', avatar: '🎸' },
      tags: ['abstract', 'emotions', 'color-theory', 'digital'],
      featured: false
    }
  ];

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

  const collaborations = [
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

  const handleLike = (postId) => {
    setLikedPosts((prev) => {
      const newLikedPosts = new Set(prev);
      if (newLikedPosts.has(postId)) {
        newLikedPosts.delete(postId);
      } else {
        newLikedPosts.add(postId);
      }
      return newLikedPosts;
    });
  };

  const handleBookmark = (postId) => {
    setBookmarkedPosts((prev) => {
      const newBookmarkedPosts = new Set(prev);
      if (newBookmarkedPosts.has(postId)) {
        newBookmarkedPosts.delete(postId);
      } else {
        newBookmarkedPosts.add(postId);
      }
      return newBookmarkedPosts;
    });
  };

  return (
    <div>
      <Navbar />
      <Sidebar />
      <TabBar categories={categories} activeTab={activeTab} setActiveTab={setActiveTab} />
      <div>
        {/* Render posts, showcase items, network users, and collaborations based on state */}
        {posts.map(post => (
          <PostCard key={post.id} post={post} onLike={handleLike} onBookmark={handleBookmark} />
        ))}
        {showcaseItems.map(item => (
          <ShowcaseCard key={item.id} item={item} />
        ))}
        {networkUsers.map(user => (
          <NetworkCard key={user.id} user={user} />
        ))}
        {collaborations.map(collab => (
          <CollabCard key={collab.title} collaboration={collab} />
        ))}
      </div>
      <Modal isVisible={isVisible} setIsVisible={setIsVisible} />
    </div>
  );
};

export default CreativeConnectApp;
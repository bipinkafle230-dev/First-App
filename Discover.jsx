import React from 'react';
import { PostCard } from '../components';
import { categories, posts } from '../project';

const Discover = () => {
  return (
    <div className="discover-page">
      <h1>Discover</h1>
      <div className="categories">
        {categories.map(category => (
          <button key={category.id} className={`category-button ${category.color}`}>
            {category.icon} {category.name}
          </button>
        ))}
      </div>
      <div className="posts">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Discover;
import React from 'react';

const PostCard = ({ post, onLike, onBookmark }) => {
  const { user, content, image, likes, comments, views, timeAgo } = post;

  return (
    <div className="post-card">
      <div className="user-info">
        <span className="avatar">{user.avatar}</span>
        <div className="user-details">
          <h3>{user.name}</h3>
          <p>{user.field} - {user.location}</p>
        </div>
      </div>
      <div className="post-content">
        <p>{content}</p>
        <span className="post-image">{image}</span>
      </div>
      <div className="post-interactions">
        <button onClick={() => onLike(post.id)}>Like {likes}</button>
        <button onClick={() => onBookmark(post.id)}>Bookmark</button>
        <div className="post-stats">
          <span>{comments} Comments</span>
          <span>{views} Views</span>
          <span>{timeAgo} ago</span>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
import React from 'react';

const ShowcaseCard = ({ title, description, image, user, likes, comments, views }) => {
  return (
    <div className="showcase-card">
      <img src={image} alt={title} className="showcase-image" />
      <div className="showcase-content">
        <h3 className="showcase-title">{title}</h3>
        <p className="showcase-description">{description}</p>
        <div className="showcase-user">
          <span className="user-name">{user.name}</span>
          <span className="user-avatar">{user.avatar}</span>
        </div>
        <div className="showcase-stats">
          <span className="likes">{likes} Likes</span>
          <span className="comments">{comments} Comments</span>
          <span className="views">{views} Views</span>
        </div>
      </div>
    </div>
  );
};

export default ShowcaseCard;
import React from 'react';

const CollabCard = ({ collaboration }) => {
  return (
    <div className="collab-card">
      <h3 className="collab-title">{collaboration.title}</h3>
      <p className="collab-description">{collaboration.description}</p>
      <div className="collab-details">
        <span className="collab-members">Members: {collaboration.members}</span>
        <span className="collab-needed">Needed: {collaboration.needed.join(', ')}</span>
        <span className="collab-budget">Budget: {collaboration.budget}</span>
        <span className="collab-duration">Duration: {collaboration.duration}</span>
        <span className="collab-remote">Remote: {collaboration.remote ? 'Yes' : 'No'}</span>
      </div>
    </div>
  );
};

export default CollabCard;
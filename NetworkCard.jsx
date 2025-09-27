import React from 'react';

const NetworkCard = ({ user }) => {
  return (
    <div className="network-card">
      <img src={user.avatar} alt={`${user.name}'s avatar`} className="avatar" />
      <div className="user-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-title">{user.title}</p>
        <p className="user-location">{user.location}</p>
        <p className="user-followers">{user.followers} followers</p>
      </div>
      <div className="user-skills">
        {user.skills.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>
      <button className="connect-button">Connect</button>
    </div>
  );
};

export default NetworkCard;
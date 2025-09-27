import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">CreativeConnect</h2>
      <ul className="sidebar-menu">
        <li>
          <Link to="/discover">Discover</Link>
        </li>
        <li>
          <Link to="/showcase">Showcase</Link>
        </li>
        <li>
          <Link to="/network">Network</Link>
        </li>
        <li>
          <Link to="/collaborations">Collaborations</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
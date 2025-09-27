import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">CreativeConnect</Link>
      </div>
      <ul className="navbar-links">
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
    </nav>
  );
};

export default Navbar;
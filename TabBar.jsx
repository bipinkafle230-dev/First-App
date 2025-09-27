import React from 'react';

const TabBar = ({ activeTab, setActiveTab, categories }) => {
  return (
    <div className="tab-bar">
      {categories.map((category) => (
        <button
          key={category.id}
          className={`tab-button ${activeTab === category.id ? 'active' : ''}`}
          onClick={() => setActiveTab(category.id)}
        >
          <span className={`tab-icon ${category.color}`}>{category.icon}</span>
          <span className="tab-name">{category.name}</span>
        </button>
      ))}
    </div>
  );
};

export default TabBar;
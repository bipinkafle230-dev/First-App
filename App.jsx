import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Navbar from './components/UI/Navbar';
import Sidebar from './components/UI/Sidebar';
import TabBar from './components/UI/TabBar';
import Discover from './pages/Discover';
import Showcase from './pages/Showcase';
import Network from './pages/Network';
import Collaborations from './pages/Collaborations';
import './styles/main.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Sidebar />
        <TabBar />
        <Switch>
          <Route path="/" exact component={Discover} />
          <Route path="/showcase" component={Showcase} />
          <Route path="/network" component={Network} />
          <Route path="/collaborations" component={Collaborations} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;
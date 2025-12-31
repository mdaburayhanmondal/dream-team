import React from 'react';
import { Routes, Route, Link } from 'react-router';
import Home from './pages/Home.jsx';
import Team from './pages/Team.jsx';
import Member from './components/Member.jsx';

const App = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white p-10">
      <nav className="flex gap-4 mb-10 border-b border-gray-700 pb-4">
        <Link to="/" className="text-blue-400">
          Home
        </Link>
        <Link to="/team" className="text-blue-400">
          Our Team
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/team" element={<Team />} />
        <Route path="/team/:name" element={<Member />} />
      </Routes>
    </div>
  );
};

export default App;

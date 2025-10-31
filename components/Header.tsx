
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4 py-6 md:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Thai Banking Sector Analysis Dashboard</h1>
        <p className="text-md text-cyan-400 mt-1">An Expert Tool for Financial Variable Discovery</p>
      </div>
    </header>
  );
};

export default Header;


import React from 'react';

interface InfoCardProps {
  title: string;
  children: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, children }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-700 hover:border-cyan-500 transition-colors duration-300">
      <h2 className="text-2xl font-semibold text-white mb-4 border-b-2 border-gray-600 pb-2">{title}</h2>
      <div>{children}</div>
    </div>
  );
};

export default InfoCard;

import React from 'react';

const NebulaLogo = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Nebula principal */}
      <div className="absolute inset-0 nebula-gradient rounded-full opacity-90 animate-pulse-slow"></div>
      
      {/* Anel interno */}
      <div className="absolute inset-2 bg-white rounded-full"></div>
      
      {/* Centro da nebula */}
      <div className="absolute inset-4 nebula-gradient rounded-full animate-spin-slow"></div>
      
      {/* Estrelas ao redor */}
      <div className="absolute -top-1 -right-1 w-2 h-2 bg-nebula-400 rounded-full animate-pulse"></div>
      <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-nebula-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 -left-2 w-1 h-1 bg-nebula-300 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -top-2 left-1/2 w-1 h-1 bg-nebula-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
    </div>
  );
};

export default NebulaLogo;
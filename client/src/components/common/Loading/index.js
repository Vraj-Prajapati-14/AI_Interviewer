import React from 'react';
import './Loading.css';

const Loading = ({ 
  size = 'medium', 
  color = 'blue', 
  text = 'Loading...', 
  fullScreen = false,
  className = '' 
}) => {
  const sizeClass = `loading--${size}`;
  const colorClass = `loading--${color}`;
  const fullScreenClass = fullScreen ? 'loading--fullscreen' : '';
  
  const loadingClass = `loading ${sizeClass} ${colorClass} ${fullScreenClass} ${className}`.trim();

  return (
    <div className={loadingClass}>
      <div className="loading__spinner">
        <div className="loading__circle"></div>
        <div className="loading__circle"></div>
        <div className="loading__circle"></div>
        <div className="loading__circle"></div>
      </div>
      {text && <p className="loading__text">{text}</p>}
    </div>
  );
};

export default Loading;

import { useEffect, useState } from 'react';
import './MainBeaker.css';

export default function MainBeaker({ color, effect, volume }) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (effect) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [effect, color, volume]);

  const fillPercentage = Math.min(volume * 15, 80); // cap at 80% full

  return (
    <div className="beaker-container">
      <div className={`beaker-glass ${effect === 'explode' && isAnimating ? 'shake' : ''}`}>
        <div 
          className="liquid" 
          style={{ 
            backgroundColor: color,
            height: `${fillPercentage}%`,
            transition: 'all 0.5s ease-in-out'
          }}
        >
          {fillPercentage > 0 && (
            <div className={`surface ${isAnimating ? 'active' : ''}`}></div>
          )}
          {effect === 'bubble' && isAnimating && (
             <div className="bubbles">
               <span style={{'--i': 1}}></span>
               <span style={{'--i': 3}}></span>
               <span style={{'--i': 2}}></span>
               <span style={{'--i': 5}}></span>
               <span style={{'--i': 4}}></span>
             </div>
          )}
        </div>
        {/* Beaker markings */}
        <div className="markings">
           <div className="mark"></div>
           <div className="mark"></div>
           <div className="mark"></div>
           <div className="mark"></div>
        </div>
      </div>
      {effect === 'explode' && isAnimating && (
        <div className="explosion-smoke"></div>
      )}
    </div>
  );
}

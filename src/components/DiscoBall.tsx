import React, { useEffect, useState } from 'react';
import discoBallMain from "@/assets/discoballimage1.png"; // Updated path

interface DiscoBallProps {
  size?: number;
  className?: string;
  variant?: 'main' | 'small';
  blinkSpeed?: 'slow' | 'medium' | 'fast'; // Control blink speed
}

const DiscoBall: React.FC<DiscoBallProps> = ({ 
  size = 40, 
  className = '',
  variant = 'main',
  blinkSpeed = 'medium'
}) => {
  const [sparkleIntensity, setSparkleIntensity] = useState(1);

  // Sparkle effect timing based on speed
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const getRandomInterval = () => {
      switch(blinkSpeed) {
        case 'slow': return Math.random() * 400 + 300; // 300-700ms
        case 'fast': return Math.random() * 100 + 50;  // 50-150ms
        default: return Math.random() * 200 + 150;     // 150-350ms
      }
    };

    const sparkle = () => {
      // Random intensity between 0.6 and 1.2
      setSparkleIntensity(0.6 + Math.random() * 0.6);
      timeout = setTimeout(sparkle, getRandomInterval());
    };

    sparkle();
    return () => clearTimeout(timeout);
  }, [blinkSpeed]);

  // Additional random sparkles for more disco effect
  const [randomSparkles, setRandomSparkles] = useState<Array<{top: string, left: string, delay: string}>>([]);

  useEffect(() => {
    // Create 8 random sparkle positions
    const sparkles = Array.from({ length: 8 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`
    }));
    setRandomSparkles(sparkles);
  }, []);

  return (
    <div 
      className={`relative ${className}`}
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
      }}
    >
      {/* Main disco ball image */}
      <img 
        src={discoBallMain}
        alt="Disco Ball" 
        className="w-full h-full object-contain relative z-10"
        style={{
          filter: `brightness(${sparkleIntensity}) contrast(${1 + (sparkleIntensity - 0.8) * 0.5})`,
          transition: 'filter 0.05s ease-out'
        }}
      />
      
      {/* Sparkle overlay effects */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {/* Random sparkle flashes */}
        {randomSparkles.map((sparkle, i) => (
          <div
            key={i}
            className="absolute w-1/4 h-1/4 bg-white rounded-full opacity-0"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              animation: `discoSparkle ${Math.random() * 1.5 + 0.8}s ease-in-out infinite`,
              animationDelay: sparkle.delay,
              filter: 'blur(1px)',
              boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.8), 0 0 20px 4px rgba(255, 215, 0, 0.4)'
            }}
          />
        ))}
      </div>

      {/* Light rays effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          background: `radial-gradient(circle at ${50 + (Math.random() * 10 - 5)}% ${50 + (Math.random() * 10 - 5)}%, 
                      rgba(255, 255, 255, ${0.1 + Math.random() * 0.1}) 0%, 
                      transparent 60%)`,
          mixBlendMode: 'overlay',
          animation: 'lightShift 0.3s infinite alternate'
        }}
      />
    </div>
  );
};

export default DiscoBall;
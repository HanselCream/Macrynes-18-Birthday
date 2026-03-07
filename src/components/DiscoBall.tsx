import React, { useEffect, useState } from "react";
import discoBallMain from "@/assets/discoballimage1.png";

interface DiscoBallProps {
  size?: number;
  className?: string;
  variant?: "main" | "small";
  blinkSpeed?: "slow" | "medium" | "fast";
}

interface Sparkle {
  top: string;
  left: string;
  delay: string;
  duration: string;
}

const DiscoBall: React.FC<DiscoBallProps> = ({
  size = 40,
  className = "",
  variant = "main",
  blinkSpeed = "medium",
}) => {
  const [sparkleIntensity, setSparkleIntensity] = useState(1);
  const [randomSparkles, setRandomSparkles] = useState<Sparkle[]>([]);

  // Stable light ray position (prevents zoom glitch)
  const [lightRay] = useState(() => ({
    x: 50 + (Math.random() * 10 - 5),
    y: 50 + (Math.random() * 10 - 5),
    opacity: 0.1 + Math.random() * 0.1,
  }));

  // Sparkle brightness flicker
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const getRandomInterval = () => {
      switch (blinkSpeed) {
        case "slow":
          return Math.random() * 400 + 300;
        case "fast":
          return Math.random() * 100 + 50;
        default:
          return Math.random() * 200 + 150;
      }
    };

    const sparkle = () => {
      setSparkleIntensity(0.6 + Math.random() * 0.6);
      timeout = setTimeout(sparkle, getRandomInterval());
    };

    sparkle();
    return () => clearTimeout(timeout);
  }, [blinkSpeed]);

  // Generate sparkle positions once
  useEffect(() => {
    const sparkles: Sparkle[] = Array.from({ length: 8 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${Math.random() * 1.5 + 0.8}s`,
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
      {/* Disco Ball */}
      <img
        src={discoBallMain}
        alt="Disco Ball"
        className="w-full h-full object-contain relative z-10"
        style={{
          filter: `brightness(${sparkleIntensity}) contrast(${
            1 + (sparkleIntensity - 0.8) * 0.5
          })`,
          transition: "filter 0.3s ease-out",
        }}
      />

      {/* Sparkle Effects */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {randomSparkles.map((sparkle, i) => (
          <div
            key={i}
            className="absolute w-1/4 h-1/4 bg-white rounded-full opacity-0"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              animation: `discoSparkle ${sparkle.duration} ease-in-out infinite`,
              animationDelay: sparkle.delay,
              filter: "blur(1px)",
              boxShadow:
                "0 0 10px 2px rgba(255,255,255,0.8), 0 0 20px 4px rgba(255,215,0,0.4)",
            }}
          />
        ))}
      </div>

      {/* Light Reflection */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${lightRay.x}% ${lightRay.y}%,
                      rgba(255,255,255,${lightRay.opacity}) 0%,
                      transparent 60%)`,
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
};

export default DiscoBall;
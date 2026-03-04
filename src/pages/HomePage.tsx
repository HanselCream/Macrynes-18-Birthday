import purpleGlitterBg from "@/assets/bg.jpg";
import discoBall1 from "@/assets/discoballimage.png";
import discoBall2 from "@/assets/discoballimage1.png";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Purple Glitter Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={purpleGlitterBg} 
            alt="Purple Glitter Background" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* DISCO BALLS - UPPER RIGHT */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <img 
            src={discoBall1}
            alt="Disco Ball"
            className="absolute w-40 md:w-56 lg:w-72"
            style={{ 
              top: '2%',
              right: '2%',
              filter: 'drop-shadow(0 0 30px rgba(255, 105, 180, 0.8))',
              animation: 'spin 8s linear infinite'
            }}
          />
          <img 
            src={discoBall2}
            alt="Disco Ball"
            className="absolute w-28 md:w-40 lg:w-48"
            style={{ 
              top: '12%',
              right: '15%',
              filter: 'drop-shadow(0 0 25px rgba(255, 182, 193, 0.7))',
              animation: 'float 4s ease-in-out infinite'
            }}
          />
        </div>

        {/* Sparkle overlays */}
        <div className="absolute inset-0 z-15 pointer-events-none">
          <div className="absolute inset-0 sparkle-bg"></div>
          <div className="absolute inset-0 glitter-overlay"></div>
        </div>

        {/* TEXT - EXACT MATCH OF Macryne.jpg */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4">
          {/* "Let's" - EXTRA THICK, all lowercase as shown */}
          <h1 className="text-center"
              style={{ 
                fontFamily: "'Russo One', sans-serif",
                fontSize: 'clamp(4rem, 12vw, 7rem)',
                color: '#F5E6D3', /* Warm cream/off-white */
                textShadow: '8px 8px 0 #000000',
                letterSpacing: '2px',
                lineHeight: '0.9',
                fontWeight: '900',
                marginBottom: '0.25rem'
              }}>
            Let's
          </h1>

          {/* "Groove" - same style */}
          <h1 className="text-center"
              style={{ 
                fontFamily: "'Russo One', sans-serif",
                fontSize: 'clamp(4rem, 12vw, 7rem)',
                color: '#F5E6D3',
                textShadow: '8px 8px 0 #000000',
                letterSpacing: '2px',
                lineHeight: '0.9',
                fontWeight: '900',
                marginBottom: '0.25rem'
              }}>
            Groove
          </h1>

          {/* "Tonight" - same style */}
          <h1 className="text-center"
              style={{ 
                fontFamily: "'Russo One', sans-serif",
                fontSize: 'clamp(4rem, 12vw, 7rem)',
                color: '#F5E6D3',
                textShadow: '8px 8px 0 #000000',
                letterSpacing: '2px',
                lineHeight: '0.9',
                fontWeight: '900',
                marginBottom: '1.5rem'
              }}>
            Tonight
          </h1>

          {/* "Macryne" - slightly smaller but same thick style */}
          <p className="text-center"
             style={{ 
               fontFamily: "'Russo One', sans-serif",
               fontSize: 'clamp(3rem, 8vw, 5rem)',
               color: '#F5E6D3',
               textShadow: '6px 6px 0 #000000',
               letterSpacing: '2px',
               fontWeight: '900',
               marginBottom: '0.5rem'
             }}>
            Macryne
          </p>

          {/* "CARMONA5PM" - all caps, no space, same thick style */}
          <p className="text-center"
             style={{ 
               fontFamily: "'Russo One', sans-serif",
               fontSize: 'clamp(2rem, 5vw, 3rem)',
               color: '#F5E6D3',
               textShadow: '4px 4px 0 #000000',
               letterSpacing: '2px',
               fontWeight: '900'
             }}>
            CARMONA5PM
          </p>
        </div>

        {/* CTA Button */}
        <div className="relative z-30 mt-auto mb-12 text-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Link
            to="/rsvp"
            className="inline-block px-10 py-4 rounded-full bg-primary text-primary-foreground font-display text-lg tracking-wider glow-pink shimmer transition-transform hover:scale-105"
          >
            RSVP NOW ✨
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
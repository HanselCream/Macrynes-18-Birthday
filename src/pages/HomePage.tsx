import purpleGlitterBg from "@/assets/bg.jpg";
import discoBall1 from "@/assets/discoballimage.png";
import discoBall2 from "@/assets/discoballimage1.png";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={purpleGlitterBg}
            alt="Purple Glitter"
            className="w-full h-full object-cover"
          />
        </div>

        {/* BIG DISCO BALL */}
        <img
          src={discoBall1}
          alt="Disco Ball"
          className="absolute z-10 pointer-events-none
                     w-40 md:w-56 lg:w-72
                     top-[3%] right-[4%]"
          style={{
            filter: "drop-shadow(0 0 40px rgba(255,105,180,0.8))",
            transformStyle: "preserve-3d",
            animation: "discoSpin3D 16s linear infinite",
            perspective: "900px"
          }}
        />

        {/* SMALL DISCO BALL */}
        <img
          src={discoBall2}
          alt="Disco Ball"
          className="absolute z-10 pointer-events-none
                     w-24 md:w-32 lg:w-40
                     top-[14%] right-[18%]"
          style={{
            filter: "drop-shadow(0 0 30px rgba(255,182,193,0.8))",
            transformStyle: "preserve-3d",
            animation: "discoSpin3D 10s linear infinite"
          }}
        />

        {/* Disco Light Reflections */}
        <div className="absolute inset-0 z-5 pointer-events-none disco-light"></div>

        {/* TEXT */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4">
          <h1 className="text-center" style={{
            fontFamily: "'Russo One', sans-serif",
            fontSize: "clamp(4rem,12vw,7rem)",
            color: "#F5E6D3",
            textShadow: "8px 8px 0 #000",
            lineHeight: "0.9"
          }}>Let's</h1>

          <h1 className="text-center" style={{
            fontFamily: "'Russo One', sans-serif",
            fontSize: "clamp(4rem,12vw,7rem)",
            color: "#F5E6D3",
            textShadow: "8px 8px 0 #000",
            lineHeight: "0.9"
          }}>Groove</h1>

          <h1 className="text-center" style={{
            fontFamily: "'Russo One', sans-serif",
            fontSize: "clamp(4rem,12vw,7rem)",
            color: "#F5E6D3",
            textShadow: "8px 8px 0 #000",
            marginBottom: "1.5rem"
          }}>Tonight</h1>

          <p className="text-center" style={{
            fontFamily: "'Russo One', sans-serif",
            fontSize: "clamp(3rem,8vw,5rem)",
            color: "#F5E6D3",
            textShadow: "6px 6px 0 #000"
          }}>Macryne @18</p>

          <p className="text-center" style={{
            fontFamily: "'Russo One', sans-serif",
            fontSize: "clamp(2rem,5vw,3rem)",
            color: "#F5E6D3",
            textShadow: "4px 4px 0 #000"
          }}>CARMONA | 5:00PM
          APRIL 1, 2026</p>
        </div>

        {/* CTA */}
        <div className="relative z-30 mt-auto mb-12 text-center">
          <Link
            to="/rsvp"
            className="inline-block px-10 py-4 rounded-full bg-primary text-white font-display text-lg tracking-wider transition-transform hover:scale-105"
          >
            RSVP NOW ✨
          </Link>
        </div>

      </section>
    </div>
  );
};

export default HomePage;
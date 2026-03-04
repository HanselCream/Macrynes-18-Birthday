import discoBallImg from "@/assets/discoballimage.png"; // Changed from DiscoBall.jpg
import retroBoy1 from "@/assets/retro-boy-1.jpg";
import retroBoy2 from "@/assets/retro-boy-2.jpg";
import retroGirl1 from "@/assets/retro-girl-1.jpg";
import retroGirl2 from "@/assets/retro-girl-2.jpg";
import retroGirl3 from "@/assets/retro-girl-3.jpg";
import retroGirl4 from "@/assets/retro-girl-4.jpg";

const outfits = [
  { label: "Retro Boy 1", src: retroBoy1, rotate: "-3deg", caption: "Disco glam suits with sequins ✨" },
  { label: "Retro Boy 2", src: retroBoy2, rotate: "2deg", caption: "70s bell-bottoms & bold colors 🕺" },
  { label: "Retro Girl 1", src: retroGirl1, rotate: "3deg", caption: "80s neon collage vibes 💖" },
  { label: "Retro Girl 2", src: retroGirl2, rotate: "-2deg", caption: "Groovy prints & go-go boots 💃" },
  { label: "Retro Girl 3", src: retroGirl3, rotate: "4deg", caption: "Denim & gold 70s chic 🌟" },
  { label: "Retro Girl 4", src: retroGirl4, rotate: "-4deg", caption: "Neon color-block 80s queen 👑" },
];

const OutfitsPage = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-disco-gradient sparkle-bg relative overflow-hidden">
        {/* Decorative Disco Balls - using your new disco ball image */}
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute top-20 right-8 animate-float opacity-50"
          style={{ width: '40px', height: '40px' }}
        />
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute bottom-32 left-8 animate-float-slow opacity-40"
          style={{ width: '25px', height: '25px' }}
        />
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute top-40 left-[15%] animate-float opacity-30 hidden md:block"
          style={{ width: '55px', height: '55px' }}
        />
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute bottom-20 right-[20%] animate-float-slow opacity-35"
          style={{ width: '30px', height: '30px' }}
        />

        <div className="container px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="font-display text-3xl md:text-5xl text-gradient-neon mb-4">
              RETRO 90'S OUTFIT INSPIRATION
            </h1>
            <p className="font-body text-muted-foreground text-lg">
              Dress to impress — pick your retro look! 🪩
            </p>
          </div>

          {/* Scrapbook Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {outfits.map((outfit, i) => (
              <div
                key={outfit.label}
                className="animate-fade-in-up"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  transform: `rotate(${outfit.rotate})`,
                }}
              >
                <div className="bg-foreground/90 p-3 pb-4 shadow-xl hover:scale-105 transition-transform duration-300">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={outfit.src} alt={outfit.label} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-background text-center font-body text-sm mt-2 px-2">
                    {outfit.caption}
                  </p>
                </div>
                {/* Tape decoration */}
                <div className="flex justify-center -mt-1">
                  <div className="w-16 h-4 bg-primary/40 rotate-[-2deg] rounded-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OutfitsPage;
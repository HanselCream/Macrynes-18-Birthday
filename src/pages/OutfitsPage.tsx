import { useState } from "react";
import discoBallImg from "@/assets/discoballimage.png";
import retroBoy1 from "@/assets/retro-boy-1.jpg";
import retroBoy2 from "@/assets/retro-boy-2.jpg";
import retroGirl1 from "@/assets/retro-girl-1.jpg";
import retroGirl2 from "@/assets/retro-girl-2.jpg";
import retroGirl3 from "@/assets/retro-girl-3.jpg";
import retroGirl4 from "@/assets/retro-girl-4.jpg";

const outfits = [
  { label: "Retro Boy 1", src: retroBoy1, caption: "Disco glam suits ✨" },
  { label: "Retro Boy 2", src: retroBoy2, caption: "70s bell-bottoms & bold colors 🕺" },
  { label: "Retro Girl 1", src: retroGirl1, caption: "80s neon vibes 💖" },
  { label: "Retro Girl 2", src: retroGirl2, caption: "Groovy prints & boots 💃" },
  { label: "Retro Girl 3", src: retroGirl3, caption: "Denim & gold 70s chic 🌟" },
  { label: "Retro Girl 4", src: retroGirl4, caption: "Neon color-block 80s queen 👑" },
];

const OutfitsPage = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-disco-gradient sparkle-bg relative overflow-hidden">
        {/* Decorative Disco Balls */}
        <img src={discoBallImg} alt="Disco Ball" className="absolute bottom-32 left-8 animate-float-slow opacity-40 w-6 h-6" />
        <img src={discoBallImg} alt="Disco Ball" className="absolute top-40 left-[15%] animate-float opacity-30 hidden md:block w-14 h-14" />
        <img src={discoBallImg} alt="Disco Ball" className="absolute bottom-20 right-[20%] animate-float-slow opacity-35 w-8 h-8" />

        <div className="container px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="font-display text-3xl md:text-5xl text-gradient-neon mb-4">
              RETRO 90'S OUTFIT INSPIRATION
            </h1>
            <p className="font-body text-muted-foreground text-lg">
              Dress to impress — tap/click to see full outfit! 🪩
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {outfits.map((outfit, i) => (
              <div
                key={outfit.label}
                className="animate-fade-in-up transform hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="bg-foreground/90 p-2 pb-3 shadow-xl cursor-pointer"
                  onClick={() => setSelected(outfit.src)}
                  onTouchStart={() => setSelected(outfit.src)}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-md">
                    <img
                      src={outfit.src}
                      alt={outfit.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-background text-center font-body text-sm mt-2 px-1">
                    {outfit.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal / Lightbox */}
        {selected && (
          <div
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <img src={selected} alt="Selected Outfit" className="max-h-[80vh] max-w-full rounded-lg shadow-2xl" />
          </div>
        )}
      </section>
    </div>
  );
};

export default OutfitsPage;
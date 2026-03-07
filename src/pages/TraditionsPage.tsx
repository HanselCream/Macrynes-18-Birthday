import discoBallImg from "@/assets/discoballimage.png"; // Changed from DiscoBall.jpg
import { Gift, Flower2, DollarSign } from "lucide-react";

const sections = [
  {
    title: "18 Treasures",
    icon: Gift,
    description: "Precious gifts from the most important people in Macryne's life.",
    color: "text-primary",
    glowClass: "glow-pink",
    borderColor: "border-primary/30",
    names: [
      "Lyka",
      "Euan Lo",
      "Janelle Denaga",
      "Destine",
      "Sofia Moran",
      "Janelle Duque",
      "Daniella",
      "Jude",
      "Shani",
      "Ola",
      "Tinni",
      "Aleina",
      "Aliyah",
      "Ate Pia",
      "Ate Andrei",
      "Ate Martha",
      "Ate Gab",
      "Ate Eloise",
    ],
  },
  {
    title: "18 Roses",
    icon: Flower2,
    description: "A dance with 18 special gentlemen, each offering a rose.",
    color: "text-secondary",
    glowClass: "glow-blue",
    borderColor: "border-secondary/30",
    names: [
      "Yuan De Guzman",
      "Paul Cobain",
      "Ayo",
      "Georj",
      "Adrian",
      "Tito Mike Galvez",
      "Tito Jojit",
      "Tito Gines",
      "Tito Mok",
      "Kuya CJ",
      "Kyle",
      "Kuya Hans",
      "Tito Mike Lafuente",
      "Tito PJ",
      "Kuya EJ",
      "Tito Marty",
      "Tito Leo",
      "Daddy Irwin",
    ],
  },
  {
    title: "18 Bills",
    icon: DollarSign,
    description: "Blessings wrapped in bills to send Macryne off into adulthood.",
    color: "text-gold",
    glowClass: "glow-purple",
    borderColor: "border-accent/30",
    names: [
      "Tita May",
      "Tita Janice",
      "Tita Laila",
      "--",
      "Tita Inna",
      "Tita Binky",
      "Tita Emily",
      "Ninang Cris",
      "Tita Joye",
      "Tita Mayet",
      "Tita Anna",
      "Tita Arlene",
      "Tita Mavic",
      "Tita Annie",
      "Tita Chie",
      "Auntie Babee",
      "Tita Milyn",
      "Tita Minnie",
    ],
  },
];

const TraditionsPage = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-disco-gradient sparkle-bg relative overflow-hidden">
        {/* Disco balls */}
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute top-20 left-6 animate-float opacity-40 hidden md:block"
          style={{ width: '50px', height: '50px' }}
        />
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute bottom-20 right-10 animate-float-slow opacity-30"
          style={{ width: '30px', height: '30px' }}
        />

        <div className="container px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="font-display text-3xl md:text-5xl text-gradient-neon mb-4">
              18 TREASURES | 18 ROSES | 18 BILLS
            </h1>
            <p className="font-body text-muted-foreground text-lg">
              The most cherished debut traditions 🌹
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {sections.map((section, sIdx) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.title}
                  className={`bg-card/60 backdrop-blur rounded-xl border ${section.borderColor} p-6 ${section.glowClass} animate-fade-in-up`}
                  style={{ animationDelay: `${sIdx * 0.15}s` }}
                >
                  <div className="text-center mb-6">
                    <Icon className={`w-10 h-10 mx-auto mb-3 ${section.color}`} />
                    <h2 className={`font-display text-xl ${section.color}`}>{section.title}</h2>
                    <p className="font-body text-sm text-muted-foreground mt-2">
                      {section.description}
                    </p>
                  </div>

                  <ol className="space-y-2">
                    {section.names.map((name, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className={`font-display text-sm w-6 text-right ${section.color}`}>
                          {i + 1}.
                        </span>
                        <span className="flex-1 bg-muted/50 border border-border rounded-md px-3 py-1.5 text-sm font-body text-foreground min-h-[32px]">
                          {name}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TraditionsPage;
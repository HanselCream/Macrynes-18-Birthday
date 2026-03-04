import discoBallImg from "@/assets/discoballimage.png"; // Changed from DiscoBall.jpg
import { MapPin, Copy, Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import qrCode from "@/assets/qr-code.png";

// ===== EDIT THESE VALUES =====
const GOOGLE_MAPS_LINK = "https://share.google/hnE3bvLxGYLf4Anea";
const RSVP_LINK = "https://your-rsvp-link-here.com";
const QR_CODE_SRC = qrCode;
// =============================

const RSVPPage = () => {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(RSVP_LINK);
    setCopied(true);
    toast.success("RSVP link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-disco-gradient sparkle-bg relative overflow-hidden min-h-screen">
        {/* Disco balls - using your new disco ball image */}
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute top-24 right-10 animate-float opacity-50"
          style={{ width: '60px', height: '60px' }}
        />
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute top-40 left-6 animate-float-slow opacity-40 hidden md:block"
          style={{ width: '35px', height: '35px' }}
        />
        <img 
          src={discoBallImg} 
          alt="Disco Ball" 
          className="absolute bottom-40 right-[20%] animate-float opacity-30"
          style={{ width: '25px', height: '25px' }}
        />

        <div className="container px-4 max-w-3xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="font-display text-3xl md:text-5xl text-gradient-neon mb-4">
              THE DANCE FLOOR AWAITS
            </h1>
            <p className="font-body text-muted-foreground text-lg">
              Don't miss the groove! 🪩
            </p>
          </div>

          {/* Location */}
          <div className="bg-card/60 backdrop-blur rounded-xl border border-border p-6 mb-8 glow-purple animate-fade-in-up">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-6 h-6 text-primary" />
              <h2 className="font-display text-xl text-foreground">Event Location</h2>
            </div>
            <p className="font-body text-muted-foreground mb-4">Carmona — 5:00 PM</p>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-display text-sm tracking-wider hover:scale-105 transition-transform glow-blue"
            >
              <MapPin className="w-4 h-4" />
              View on Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* QR Code & RSVP Link */}
          <div className="bg-card/60 backdrop-blur rounded-xl border border-border p-6 md:p-8 text-center glow-pink animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            <h2 className="font-display text-2xl text-gradient-neon mb-6">RSVP</h2>
            <p className="font-body text-muted-foreground mb-6">
              Scan the QR code or click the link below to RSVP 💃
            </p>

            {/* QR Code */}
            <div className="max-w-[220px] mx-auto mb-8">
              <div className="aspect-square rounded-lg overflow-hidden border-2 border-primary/30 glow-pink">
                <img src={QR_CODE_SRC} alt="RSVP QR Code" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* RSVP Link Button */}
            <a
              href={RSVP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 rounded-full bg-primary text-primary-foreground font-display text-lg tracking-wider glow-pink shimmer transition-transform hover:scale-105 mb-6"
            >
              CLICK TO RSVP 🪩
            </a>
          </div>

          {/* Copy RSVP Link */}
          <div className="mt-6 bg-card/60 backdrop-blur rounded-xl border border-border p-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-muted/50 rounded-lg px-4 py-2.5 font-body text-sm text-muted-foreground truncate border border-border">
                {RSVP_LINK}
              </div>
              <button
                onClick={copyLink}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-secondary-foreground font-body text-sm font-medium hover:scale-105 transition-transform"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RSVPPage;
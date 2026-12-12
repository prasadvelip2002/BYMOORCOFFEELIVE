import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import singlePack1 from "@/assets/customer/single-pack1.png";

export function Hero() {
  const [muted, setMuted] = useState(true);
  const [videoPaused, setVideoPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const togglePlayPause = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted && videoRef.current.paused) {
        void videoRef.current.play();
        setVideoPaused(false);
      }
    }
  };

  return (
    <section
      id="home"
      className="relative mt-[98px] sm:mt-[106px] overflow-hidden bg-blush border-b border-border"
    >
      <div className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex items-end lg:items-center bg-cream dark:bg-espresso">
        {/* Continuous Crystal-Clear Hero Video Positioned Clearly on Right */}
        <video
          ref={videoRef}
          autoPlay
          muted={muted}
          loop
          playsInline
          poster={singlePack1}
          className="absolute inset-y-0 right-0 w-full lg:w-[62%] h-full object-cover"
        >
          <source src="/videos/bymoor-live.mp4" type="video/mp4" />
        </video>

        {/* Crisp Feathered Left Scrim Only (Leaves Video Right Half 100% Clear) */}
        <div className="hidden lg:block absolute inset-0 bg-hero-overlay pointer-events-none" />
        <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent pointer-events-none" />

        {/* Subtle Botanical Coffee Branch Watermark on Left Edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 320"
          className="pointer-events-none hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-[82%] w-auto text-coffee/18 dark:text-gold/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M18 300 C42 220, 48 140, 26 20" />
          <path d="M36 220 C85 200, 122 220, 134 252 C92 256, 56 244, 36 220 Z" />
          <path d="M40 155 C94 128, 138 146, 152 178 C108 186, 66 176, 40 155 Z" />
          <path d="M35 90 C84 62, 122 76, 132 108 C92 114, 56 106, 35 90 Z" />
          <circle cx="52" cy="184" r="6" fill="currentColor" fillOpacity="0.25" />
          <circle cx="48" cy="122" r="5" fill="currentColor" fillOpacity="0.25" />
        </svg>

        {/* Crisp Editorial Content Matching Design Reference */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 pt-20 pb-10 sm:py-20 lg:px-14">
          <div className="max-w-xl">
            <span className="eyebrow block text-coffee dark:text-rose tracking-[0.22em]">
              ESTATE GROWN · SMALL BATCH ROASTED
            </span>

            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-foreground">
              Premium Coffee from Chikkamagaluru
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-md">
              Single-estate Arabica with a rich aroma, bold flavour and a truly authentic taste.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-primary-foreground hover:opacity-95 transition-all shadow-md"
              >
                Explore Our Coffees
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Video Playback & Sound Controls (Top-Right Clear of Floating WhatsApp Button) */}
        <div className="absolute top-4 right-4 sm:top-5 sm:right-6 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={videoPaused ? "Play video" : "Pause video"}
            className="inline-flex items-center gap-1.5 rounded-full bg-card/85 px-3 py-1.5 text-[0.7rem] font-semibold text-foreground backdrop-blur-md border border-border hover:border-primary transition-colors shadow-sm"
          >
            {videoPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            <span className="hidden sm:inline">{videoPaused ? "Play" : "Pause"}</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="inline-flex items-center gap-1.5 rounded-full bg-card/85 px-3 py-1.5 text-[0.7rem] font-semibold text-foreground backdrop-blur-md border border-border hover:border-primary transition-colors shadow-sm"
          >
            {muted ? (
              <VolumeX className="size-3.5 text-accent" />
            ) : (
              <Volume2 className="size-3.5 text-accent" />
            )}
            <span className="hidden sm:inline">{muted ? "Sound Off" : "Sound On"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

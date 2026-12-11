import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Pause,
  Play,
  ShoppingBag,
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
      className="relative mt-[82px] sm:mt-[92px] overflow-hidden bg-[#0E382E]"
    >
      <div className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Single Continuous Hero Video */}
        <video
          ref={videoRef}
          autoPlay
          muted={muted}
          loop
          playsInline
          poster={singlePack1}
          className="absolute inset-0 size-full object-cover"
        >
          <source src="/videos/bymoor-live.mp4" type="video/mp4" />
        </video>

        {/* Gradient Scrim for Crisp Headline Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E382E]/92 via-[#0E382E]/68 to-[#6B3E26]/25" />

        {/* Levista-Style Crisp Summary Overlay & CTAs */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 py-14 sm:py-20 lg:px-10">
          <div className="max-w-2xl text-[#FBF5EC]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#6B3E26] border border-[#D4B483]/40 px-3 py-1 text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-[#FBF5EC]">
                Free Shipping Above ₹499
              </span>
              <span className="rounded-full bg-[#D9A441] px-3 py-1 text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-[#0E382E]">
                ROASTED FRESH IN SMALL BATCHES
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              Strong. Smooth. Soulful Filter Kaapi
            </h1>

            <p className="mt-3 text-xs sm:text-base leading-relaxed text-[#FBF5EC]/90 max-w-xl">
              Slow-roasted for a thick golden decoction and velvety crema. Delivered fresh in aroma-lock zipper pouches.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <Link
                to="/shop"
                search={{}}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-bold text-[#0E382E] hover:brightness-105 transition-all shadow-lg"
              >
                <ShoppingBag className="size-3.5 sm:size-4" />
                Explore All Blends
                <ArrowRight className="size-3.5 sm:size-4" />
              </Link>
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E382E]/85 border border-[#D4B483]/60 px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-[#FBF5EC] hover:bg-[#1F5E46] transition-colors shadow-md backdrop-blur-sm"
              >
                Brewing Guides
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Playback & Sound Controls */}
        <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-6 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={videoPaused ? "Play video" : "Pause video"}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0E382E]/75 px-3 py-1.5 text-[0.7rem] font-semibold text-[#FBF5EC] backdrop-blur-md border border-[#D4B483]/35 hover:bg-[#0E382E] transition-colors"
          >
            {videoPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            <span className="hidden sm:inline">{videoPaused ? "Play" : "Pause"}</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0E382E]/75 px-3 py-1.5 text-[0.7rem] font-semibold text-[#FBF5EC] backdrop-blur-md border border-[#D4B483]/35 hover:bg-[#0E382E] transition-colors"
          >
            {muted ? (
              <VolumeX className="size-3.5 text-[#D9A441]" />
            ) : (
              <Volume2 className="size-3.5 text-[#D9A441]" />
            )}
            <span className="hidden sm:inline">{muted ? "Sound Off" : "Sound On"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

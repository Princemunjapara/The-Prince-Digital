"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { DemoBadge } from "@/components/ui/demo-badge";

export function Showreel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section id="showreel" className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Showreel"
              title="Motion that earns attention."
              description="A placeholder frame for the studio showreel. Replace the source with your final cut when ready."
            />
            <DemoBadge />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative aspect-[16/9] overflow-hidden bg-surface">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              playsInline
              preload="none"
              controls={playing}
              poster=""
              aria-label="Studio showreel placeholder"
            >
              {/* Intentionally empty until a real showreel asset is provided */}
            </video>

            {!playing ? (
              <button
                type="button"
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(180deg,rgba(0,0,0,0.15),rgba(0,0,0,0.45))] text-white transition-opacity hover:opacity-95"
                aria-label="Play showreel"
              >
                <span className="flex h-16 w-16 items-center justify-center border border-white/40 bg-black/30 backdrop-blur-sm">
                  <Play className="h-5 w-5 fill-current" aria-hidden />
                </span>
                <span className="sr-only">Play showreel</span>
              </button>
            ) : null}

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <p className="font-display text-xs uppercase tracking-[0.28em] text-white/70 mix-blend-difference">
                Showreel coming soon
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

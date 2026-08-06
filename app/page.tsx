"use client";

import { useCallback, useState } from "react";
import CoordinatesTracker from "@/components/CoordinatesTracker";
import FluidCursor from "@/components/FluidCursor";
import GlassCard from "@/components/GlassCard";
import Header from "@/components/Header";
import { MouseProvider } from "@/components/MouseProvider";
import NextControl from "@/components/NextControl";
import Oscilloscope from "@/components/Oscilloscope";
import StarTrailsBackground from "@/components/StarTrailsBackground";
import MintCorner from "@/components/MintCorner";
import SlideContent from "@/components/SlideContent";
import { contentSlides } from "@/lib/content";

export default function Home() {
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = contentSlides[slideIndex];

  const handleNext = useCallback(() => {
    setSlideIndex((prev) => (prev + 1) % contentSlides.length);
  }, []);

  return (
    <MouseProvider>
      <MintCorner />
      <main className="relative flex min-h-screen items-center justify-start overflow-hidden pl-6 sm:pl-10 md:pl-14 lg:pl-20">
        <StarTrailsBackground />
        <FluidCursor />
        <CoordinatesTracker />

        <div className="relative z-10">
          <GlassCard>
            <Header />

            <div className="flex flex-1 items-center justify-center px-2 py-8">
              <SlideContent key={slide.id} slide={slide} />
            </div>

            <Oscilloscope slideIndex={slideIndex} />
          </GlassCard>

          <NextControl onNext={handleNext} />
        </div>
      </main>
    </MouseProvider>
  );
}

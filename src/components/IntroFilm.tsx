"use client";

import { useEffect, useRef } from "react";

// Original 3-second boot film shown before the home page.
// Same structure as the reference intro: a tall 9:16 black frame in the
// centre of the screen with a looping muted video clip. The parent fades the
// layer out over 0.8s after 3 seconds.

export default function IntroFilm({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[99999] flex items-center justify-center bg-black ${className}`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        className="h-full w-full object-contain opacity-95"
        src="/intro.mp4"
      />
    </div>
  );
}

"use client";

import React from "react";

export default function MarkusWeddingAisleBg({ className }: { className?: string }) {
  return (
    <div className={"absolute inset-0 w-full h-full pointer-events-none " + (className || "")}>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      >
        <source
          src="https://cdn.jiro.build/videos/background/markus-wedding-aisle-bg.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 bg-black/15" />
    </div>
  );
}

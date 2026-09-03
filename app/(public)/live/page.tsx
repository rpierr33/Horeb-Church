// app/(public)/live/page.tsx
import React from "react";
import type { Metadata } from "next";
import LiveStreamPlayer from "@/components/public/LiveStreamPlayer";

export const metadata: Metadata = {
  title: "Watch Live | Horeb Seventh-Day Church",
  description: "Watch Horeb Seventh-Day Church services live online.",
};

export const dynamic = "force-dynamic";

export default function LivePage(): React.ReactElement {
  const streamUrl =
    process.env.LIVE_STREAM_URL || process.env.NEXT_PUBLIC_LIVE_STREAM_URL || "";
  const playerUrl = streamUrl.trim() ? "/api/live/proxy" : "";

  return (
    <>
      <section className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 bg-[#0d0507] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(139,26,26,0.32)_0%,_transparent_62%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="section-label mb-6">
            <span>Live Worship</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white animate-fade-in-up">
            Watch Live
          </h1>
          <p className="text-white/55 text-base sm:text-lg font-light mt-5 max-w-2xl mx-auto leading-relaxed animate-fade-in-up-delay-1">
            Join Horeb Seventh-Day Church online for worship, teaching, and fellowship.
          </p>
        </div>
      </section>

      <section className="bg-[#1a0a0e] py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <LiveStreamPlayer streamUrl={playerUrl} />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {[
              ["Sabbath School", "Saturday 9:30 AM"],
              ["Divine Worship", "Saturday 11:00 AM"],
              ["Prayer Meeting", "Wednesday 7:00 PM"],
            ].map(([label, time]) => (
              <div key={label} className="border border-white/[0.06] bg-white/[0.025] px-5 py-5">
                <p className="text-white/45 text-[11px] tracking-[0.2em] uppercase font-medium font-[family-name:var(--font-inter)]">
                  {label}
                </p>
                <p className="mt-2 text-[#D4AF37] text-lg font-light">{time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

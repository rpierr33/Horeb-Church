"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type HlsInstance = {
  loadSource: (source: string) => void;
  attachMedia: (media: HTMLVideoElement) => void;
  destroy: () => void;
  on: (event: string, handler: (_event: string, data?: { fatal?: boolean }) => void) => void;
};

type HlsConstructor = {
  new (): HlsInstance;
  isSupported: () => boolean;
  Events?: {
    MANIFEST_PARSED?: string;
    ERROR?: string;
  };
};

declare global {
  interface Window {
    Hls?: HlsConstructor;
  }
}

type LiveStreamPlayerProps = {
  streamUrl?: string;
};

const HLS_SCRIPT_SRC = "https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js";

function loadHlsScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Hls) {
      resolve();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${HLS_SCRIPT_SRC}"]`
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Could not load the live video player.")), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = HLS_SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load the live video player."));
    document.head.appendChild(script);
  });
}

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com") {
      const videoId = parsed.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      if (parsed.pathname.startsWith("/embed/")) return url;
      if (parsed.pathname.startsWith("/live/")) {
        return `https://www.youtube.com/embed${parsed.pathname.replace("/live", "")}`;
      }
    }

    if (host === "youtu.be") {
      const videoId = parsed.pathname.replace("/", "");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    if (host === "player.vimeo.com") return url;
    if (host === "vimeo.com") {
      const videoId = parsed.pathname.split("/").filter(Boolean)[0];
      if (videoId) return `https://player.vimeo.com/video/${videoId}`;
    }
  } catch {
    return null;
  }

  return null;
}

export default function LiveStreamPlayer({ streamUrl }: LiveStreamPlayerProps): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "offline" | "unsupported">(
    streamUrl ? "loading" : "offline"
  );
  const cleanStreamUrl = streamUrl?.trim() || "";
  const embedUrl = useMemo(
    () => (cleanStreamUrl ? getEmbedUrl(cleanStreamUrl) : null),
    [cleanStreamUrl]
  );

  useEffect(() => {
    if (!cleanStreamUrl || embedUrl) return;

    const video = videoRef.current;
    if (!video) return;
    const media = video;

    let hls: HlsInstance | null = null;
    let cancelled = false;

    async function attachStream() {
      setStatus("loading");

      if (media.canPlayType("application/vnd.apple.mpegurl")) {
        media.src = cleanStreamUrl;
        setStatus("ready");
        return;
      }

      try {
        await loadHlsScript();
        if (cancelled || !window.Hls?.isSupported()) {
          setStatus("unsupported");
          return;
        }

        hls = new window.Hls();
        hls.on(window.Hls.Events?.MANIFEST_PARSED || "hlsManifestParsed", () => {
          setStatus("ready");
        });
        hls.on(window.Hls.Events?.ERROR || "hlsError", (_event, data) => {
          if (data?.fatal) setStatus("offline");
        });
        hls.loadSource(cleanStreamUrl);
        hls.attachMedia(media);
      } catch {
        setStatus("unsupported");
      }
    }

    attachStream();

    return () => {
      cancelled = true;
      hls?.destroy();
      media.removeAttribute("src");
      media.load();
    };
  }, [cleanStreamUrl, embedUrl]);

  if (!cleanStreamUrl) {
    return (
      <div className="aspect-video bg-[#0d0507] border border-white/[0.08] flex items-center justify-center px-6 text-center">
        <div>
          <p className="text-[#D4AF37] text-xs tracking-[0.25em] uppercase font-[family-name:var(--font-inter)]">
            Stream Not Configured
          </p>
          <p className="mt-3 text-white/55 text-sm sm:text-base max-w-md">
            Add a browser-playable live stream URL in the deployment settings to show services here.
          </p>
        </div>
      </div>
    );
  }

  if (embedUrl) {
    return (
      <div className="aspect-video bg-black border border-white/[0.08] overflow-hidden">
        <iframe
          src={embedUrl}
          title="Horeb Seventh-Day Church live stream"
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video bg-black border border-white/[0.08] overflow-hidden">
      <video
        ref={videoRef}
        className="h-full w-full"
        controls
        playsInline
        preload="metadata"
      />

      {status !== "ready" && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0d0507]/88 px-6 text-center">
          <div>
            <div className="mx-auto mb-5 h-10 w-10 rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37] animate-spin" />
            <p className="text-[#D4AF37] text-xs tracking-[0.25em] uppercase font-[family-name:var(--font-inter)]">
              {status === "loading" ? "Loading Live Stream" : "Stream Offline"}
            </p>
            <p className="mt-3 text-white/55 text-sm sm:text-base max-w-md">
              {status === "unsupported"
                ? "This browser cannot play the current stream format."
                : "If service has not started yet, this area will begin playing once the live feed is available."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

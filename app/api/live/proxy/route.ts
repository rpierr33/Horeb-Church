// app/api/live/proxy/route.ts
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function getConfiguredStreamUrl(): URL | null {
  const rawUrl =
    process.env.LIVE_STREAM_URL || process.env.NEXT_PUBLIC_LIVE_STREAM_URL || "";

  if (!rawUrl.trim()) return null;

  try {
    return new URL(rawUrl.trim());
  } catch {
    return null;
  }
}

function getTargetUrl(request: Request): URL | null {
  const configuredUrl = getConfiguredStreamUrl();
  if (!configuredUrl) return null;

  const requestUrl = new URL(request.url);
  const proxiedUrl = requestUrl.searchParams.get("url");
  if (!proxiedUrl) return configuredUrl;

  try {
    const targetUrl = new URL(proxiedUrl);
    const samePlaybackServer =
      targetUrl.protocol === configuredUrl.protocol &&
      targetUrl.host === configuredUrl.host;

    return samePlaybackServer ? targetUrl : null;
  } catch {
    return null;
  }
}

function isPlaylist(url: URL, contentType: string | null): boolean {
  return (
    url.pathname.endsWith(".m3u8") ||
    contentType?.includes("mpegurl") ||
    contentType?.includes("vnd.apple.mpegurl") ||
    false
  );
}

function rewritePlaylist(playlist: string, sourceUrl: URL): string {
  return playlist
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return line;

      const childUrl = new URL(trimmed, sourceUrl);
      return `/api/live/proxy?url=${encodeURIComponent(childUrl.toString())}`;
    })
    .join("\n");
}

export async function GET(request: Request): Promise<Response> {
  const targetUrl = getTargetUrl(request);
  if (!targetUrl) {
    return NextResponse.json(
      { error: "Live stream playback is not configured." },
      { status: 503 }
    );
  }

  const upstream = await fetch(targetUrl, {
    cache: "no-store",
    headers: {
      "User-Agent": "HorebChurchLivePlayer/1.0",
    },
  });

  if (!upstream.ok) {
    return new Response(null, {
      status: upstream.status,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }

  const contentType = upstream.headers.get("content-type");
  if (isPlaylist(targetUrl, contentType)) {
    const playlist = await upstream.text();
    return new Response(rewritePlaylist(playlist, targetUrl), {
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "application/vnd.apple.mpegurl",
      },
    });
  }

  return new Response(upstream.body, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": contentType || "application/octet-stream",
    },
  });
}

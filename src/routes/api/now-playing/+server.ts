import type { RequestHandler } from "./$types";
import { env } from "$env/dynamic/private";

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_URL =
  "https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode";
const POLL_MS = 5000;
const HEARTBEAT_MS = 25000;
const TIMEOUT_MS = 5000;

type NowPlaying = {
  name: string;
  artist: string;
  album: string;
  image: string | null;
};
type Send = (chunk: string) => void;

let accessToken = "";
let tokenExpiresAt = 0;
let rotatedRefreshToken = "";

const clients = new Set<Send>();
let polling = false;
let lastMessage: string | null = null;

async function getAccessToken(): Promise<string> {
  if (accessToken && Date.now() < tokenExpiresAt) return accessToken;

  const credentials = Buffer.from(
    `${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`,
  ).toString("base64");

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${credentials}` },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: rotatedRefreshToken || env.SPOTIFY_REFRESH_TOKEN || "",
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Spotify token request failed: ${res.status}`);

  const data = await res.json();
  accessToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;
  if (data.refresh_token) rotatedRefreshToken = data.refresh_token;
  return accessToken;
}

async function poll(): Promise<number> {
  const token = await getAccessToken();
  const res = await fetch(NOW_PLAYING_URL, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (res.status === 429) {
    const retryAfter = Number(res.headers.get("retry-after")) || 30;
    return Math.max(retryAfter * 1000, POLL_MS);
  }
  if (res.status === 401) accessToken = "";
  if (!res.ok)
    throw new Error(`Spotify now playing request failed: ${res.status}`);

  const data = res.status === 204 ? null : await res.json();
  const item = data?.is_playing ? data.item : null;

  const track: NowPlaying | null = item
    ? {
        name: item.name,
        artist:
          item.artists?.map((a: { name: string }) => a.name).join(", ") ??
          item.show?.name ??
          "",
        album: item.album?.name ?? item.show?.name ?? "",
        image: (item.album?.images ?? item.images)?.[0]?.url ?? null,
      }
    : null;

  const message = `data: ${JSON.stringify(track)}\n\n`;
  if (message !== lastMessage) {
    lastMessage = message;
    for (const send of clients) send(message);
  }
  return POLL_MS;
}

async function startPolling() {
  if (polling) return;
  polling = true;

  while (clients.size > 0) {
    let delay = POLL_MS;
    try {
      delay = await poll();
    } catch (err) {
      console.error("Spotify now playing error:", err);
    }
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  lastMessage = null;
  polling = false;
}

export const GET: RequestHandler = () => {
  if (
    !env.SPOTIFY_CLIENT_ID ||
    !env.SPOTIFY_CLIENT_SECRET ||
    !env.SPOTIFY_REFRESH_TOKEN
  ) {
    return new Response("Spotify is not configured", { status: 503 });
  }

  const encoder = new TextEncoder();
  let send: Send;
  let heartbeat: ReturnType<typeof setInterval>;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      send = (chunk) => controller.enqueue(encoder.encode(chunk));
      clients.add(send);

      send(lastMessage ?? ": connected\n\n");

      heartbeat = setInterval(() => send(": ping\n\n"), HEARTBEAT_MS);
      startPolling();
    },
    cancel() {
      clearInterval(heartbeat);
      clients.delete(send);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
};

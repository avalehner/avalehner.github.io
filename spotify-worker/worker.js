import { requestTokens } from "./spotify.js";

export default {
  async fetch(request, env) {
    if (request.method !== "GET" || new URL(request.url).pathname !== "/playing") {
      return new Response(null, { status: 404 });
    }
    const player = env.PLAYER.get(env.PLAYER.idFromName("ava"));
    const result = await player.fetch("https://internal/playing");
    return new Response(result.body, {
      status: result.status,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  },
};

// One instance shares the Spotify session and polling limit across visitors.
export class Player {
  constructor(ctx, env) {
    this.storage = ctx.storage;
    this.env = env;
    this.nextCheck = 0;
  }

  async fetch() {
    if (!this.env.SPOTIFY_REFRESH_TOKEN) return Response.json(null, { status: 503 });
    if (Date.now() >= this.nextCheck) {
      this.pending ??= this.update().catch(() => {
        this.track = undefined;
        this.nextCheck = Math.max(this.nextCheck, Date.now() + 60000);
      }).finally(() => { this.pending = undefined; });
      await this.pending;
    }
    return this.track === undefined
      ? Response.json(null, { status: 503 })
      : Response.json(this.track);
  }

  async update() {
    if (!this.access || Date.now() >= this.expires) {
      const initial = this.env.SPOTIFY_REFRESH_TOKEN;
      const saved = await this.storage.get("session");
      const tokens = await requestTokens({
        grant_type: "refresh_token",
        refresh_token: saved?.initial === initial ? saved.current : initial,
      });
      // Spotify can rotate refresh tokens. A fresh setup supersedes the old session.
      if (tokens.refresh_token) {
        await this.storage.put("session", { initial, current: tokens.refresh_token });
      }
      this.access = tokens.access_token;
      this.expires = Date.now() + (tokens.expires_in - 60) * 1000;
    }

    const playback = await this.readPlayer("currently-playing");
    const current = playback?.is_playing && publicTrack(playback.item);
    if (current) {
      this.track = current;
    } else {
      const history = await this.readPlayer("recently-played?limit=1");
      this.track = publicTrack(history?.items?.[0]?.track);
    }
    this.nextCheck = Date.now() + 30000;
  }

  async readPlayer(path) {
    const response = await fetch(`https://api.spotify.com/v1/me/player/${path}`, {
      headers: { Authorization: `Bearer ${this.access}` },
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 401) this.access = null;
    if (response.status === 429) {
      this.nextCheck = Date.now() + Math.max(30, Number(response.headers.get("Retry-After")) || 60) * 1000;
    }
    if (!response.ok) throw new Error("Playback unavailable");
    return response.status === 204 ? null : response.json();
  }
}

function publicTrack(item) {
  if (item?.type !== "track" || item.is_local || !/^[a-zA-Z0-9]{22}$/.test(item.id)) {
    return null;
  }
  return { id: item.id, title: item.name, artist: item.artists.map(a => a.name).join(", ") };
}

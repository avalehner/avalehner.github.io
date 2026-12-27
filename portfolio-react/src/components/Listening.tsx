import { useEffect, useState } from "react";
import { endpoint } from "../spotify.json";

type Track = { id: string; title: string; artist: string };

export default function Listening() {
  const [track, setTrack] = useState<Track | null | undefined>();

  useEffect(() => {
    if (!endpoint) return;
    const controller = new AbortController();

    async function refresh() {
      if (document.hidden) return;
      try {
        const response = await fetch(endpoint, {
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(15000),
          ]),
        });
        if (!response.ok) throw new Error("Playback unavailable");
        const current: Track | null = await response.json();
        if (!controller.signal.aborted) setTrack(current);
      } catch {
        if (!controller.signal.aborted) setTrack(undefined);
      }
    }

    void refresh();
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  if (track === undefined) return "—";
  if (track === null) return "nothing right now";
  return (
    <div>
      {track.title}, {track.artist}
    </div>
  );
}

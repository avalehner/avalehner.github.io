const deploymentsUrl =
  "https://api.github.com/repos/avalehner/avalehner.github.io/deployments";
const cacheKey = "avalehner:github-pages";
const cacheLifetime = 5 * 60 * 1000;

const brooklynDateTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  month: "2-digit",
  day: "2-digit",
  year: "2-digit",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function formatDeployment(timestamp: string) {
  return brooklynDateTime.format(new Date(timestamp))
    .replace(",", "")
    .replace(/\s+(AM|PM)/, "$1");
}

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) ?? "null");
    if (typeof cached?.timestamp === "string" && Number.isFinite(Date.parse(cached.timestamp))) {
      return cached as { timestamp: string; checkedAt: number };
    }
  } catch {
    // Storage may be disabled or contain invalid JSON.
  }
}

async function fetchList<T>(url: string, signal: AbortSignal): Promise<T[]> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  return response.json();
}

export async function getLastDeployment(signal: AbortSignal) {
  const cached = readCache();
  if (cached && Date.now() - cached.checkedAt < cacheLifetime) {
    return cached.timestamp;
  }

  try {
    const timeout = AbortSignal.any([signal, AbortSignal.timeout(10000)]);
    // Bound requests when recent builds have failed or are still running.
    const deployments = await fetchList<{ id: number }>(
      `${deploymentsUrl}?environment=github-pages&per_page=10`, timeout,
    );
    for (const { id } of deployments) {
      const statuses = await fetchList<{ state: string; created_at: string }>(
        `${deploymentsUrl}/${id}/statuses`, timeout,
      );
      const success = statuses.find((status) => status.state === "success");
      if (!success || !Number.isFinite(Date.parse(success.created_at))) continue;

      const timestamp = success.created_at;
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ timestamp, checkedAt: Date.now() }));
      } catch {
        // The live result is still usable without storage.
      }
      return timestamp;
    }
  } catch {
    // Keep the last verified publication time when GitHub is unreachable.
  }
  return cached?.timestamp ?? null;
}

export const clientId = "fc9a73e1ed4f40d4bdf55d3a76b947c4";

export async function requestTokens(params) {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    body: new URLSearchParams({ client_id: clientId, ...params }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`Spotify authorization failed (${response.status})`);
  return response.json();
}

import { test } from "node:test";
import assert from "node:assert/strict";
import { Player } from "./worker.js";

function player(t, playback) {
  const db = new Map();
  const storage = { get: k => db.get(k), put: (k, v) => db.set(k, v) };
  const instance = new Player({ storage }, { SPOTIFY_REFRESH_TOKEN: "initial" });
  const calls = t.mock.method(globalThis, "fetch", async (url, options) => {
    if (url.includes("/api/token")) {
      return Response.json({ access_token: "private", refresh_token: "rotated", expires_in: 3600 });
    }
    assert.equal(options.headers.Authorization, "Bearer private");
    return playback(url);
  });
  return { instance, calls };
}

test("share concurrent playback requests and return only public track fields", async t => {
  const item = { id: "x".repeat(22), name: "Test", type: "track", artists: [{name:"A"}, {name:"B"}] };
  const { instance, calls } = player(t, () => Response.json({ is_playing: true, item, device: "private" }));
  const results = await Promise.all([instance.fetch(), instance.fetch()]);
  for (const response of results) {
    assert.deepEqual(await response.json(), { id: item.id, title: "Test", artist: "A, B" });
  }
  await instance.fetch();
  assert.equal(calls.mock.callCount(), 2);
  instance.nextCheck = instance.expires = 0;
  await instance.fetch();
  assert.equal(calls.mock.calls[2].arguments[1].body.get("refresh_token"), "rotated");
});

for (const [label, response] of [
  ["idle", () => new Response(null, {status: 204})],
  ["paused", () => Response.json({is_playing:false, item:{type:"track"}})],
  ["podcast", () => Response.json({is_playing:true, item:{type:"episode"}})],
]) {
  test(label, async t => {
    const track = { id: "y".repeat(22), type: "track", name: "Recent", artists: [{name:"Artist"}] };
    const { instance } = player(t, url => {
      if (url.endsWith("/currently-playing")) return response();
      assert.ok(url.endsWith("/recently-played?limit=1"));
      return Response.json({ items: [{ track, played_at: "private", context: "private" }] });
    });
    const result = await instance.fetch();
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), {id: track.id, title: "Recent", artist: "Artist"});
  });
}

test("back off when rate limited", async t => {
  const { instance, calls } = player(t, () => new Response(null, {status:429, headers:{"Retry-After":"120"}}));
  assert.equal((await instance.fetch()).status, 503);
  assert.equal((await instance.fetch()).status, 503);
  assert.equal(calls.mock.callCount(), 2);
  assert.ok(instance.nextCheck > Date.now() + 110000);
});

test("empty history returns no track", async t => {
  const { instance } = player(t, url => url.endsWith("/currently-playing")
    ? new Response(null, { status: 204 })
    : Response.json({ items: [] }));
  const response = await instance.fetch();
  assert.equal(response.status, 200);
  assert.equal(await response.json(), null);
});

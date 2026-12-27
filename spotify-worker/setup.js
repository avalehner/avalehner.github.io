import { createHash, randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { clientId, requestTokens } from "./spotify.js";

const redirect = "http://127.0.0.1:8000/callback";
const state = randomBytes(32).toString("base64url");
const verifier = randomBytes(64).toString("base64url");
const params = new URLSearchParams({
  client_id: clientId,
  response_type: "code",
  redirect_uri: redirect,
  state,
  scope: "user-read-currently-playing user-read-recently-played",
  code_challenge_method: "S256",
  code_challenge: createHash("sha256").update(verifier).digest("base64url"),
});

function authorize() {
  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url, redirect);
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Referrer-Policy", "no-referrer");
      if (req.headers.host !== "127.0.0.1:8000" || url.pathname !== "/callback" ||
          url.searchParams.get("state") !== state) {
        res.writeHead(400).end("Invalid callback.");
        return;
      }
      const code = url.searchParams.get("code");
      res.end("Return to your terminal to check the setup result.");
      server.close();
      clearTimeout(timer);
      if (code) resolve(code);
      else reject(new Error("Spotify access was declined."));
    });
    const timer = setTimeout(() => {
      server.close();
      reject(new Error("Sign-in timed out. Run npm run setup again."));
    }, 300000);
    server.on("error", error => { clearTimeout(timer); reject(error); });
    server.listen(8000, "127.0.0.1", () => {
      console.log("Open this link on this computer and approve Spotify access within five minutes:");
      console.log("https://accounts.spotify.com/authorize?" + params);
    });
  });
}

const cli = "./node_modules/.bin/wrangler";
const deploy = spawnSync(cli, ["deploy"], {
  encoding: "utf8", stdio: ["inherit", "pipe", "inherit"],
  env: { ...process.env, NO_COLOR: "1" },
});
console.log(deploy.stdout);
const url = deploy.stdout?.match(/https:\/\/ava-spotify\.[a-z0-9-]+\.workers\.dev/i)?.[0];
if (deploy.status !== 0 || !url) {
  throw new Error("Check your Cloudflare login and workers.dev subdomain, then retry.");
}

const tokens = await requestTokens({
  grant_type: "authorization_code",
  code: await authorize(),
  redirect_uri: redirect,
  code_verifier: verifier,
});
if (!tokens.refresh_token) throw new Error("Spotify did not issue a refresh token.");
const secret = spawnSync(cli, ["secret", "put", "SPOTIFY_REFRESH_TOKEN"], {
  input: tokens.refresh_token, stdio: ["pipe", "inherit", "inherit"],
});
if (secret.status !== 0) throw new Error("Cloudflare secret upload failed. Retry setup.");

const config = new URL("../portfolio-react/src/spotify.json", import.meta.url);
writeFileSync(config, JSON.stringify({ endpoint: url + "/playing" }, null, 2) + "\n");
console.log("Connected. Rebuild your portfolio with the updated src/spotify.json.");

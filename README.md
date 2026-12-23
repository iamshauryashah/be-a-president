# The Oval Office

A browser-based presidential governing simulator. Serve `index.html` and `game.js` together using any static host.

For local play, run `python3 -m http.server 8000` in the repository and open http://localhost:8000.

Each month offers three actions. Respond to crises, propose bills, sign or veto legislation, nominate cabinet officials, and manage public affairs. Midterms occur during the four-year term. Progress is saved in browser local storage.

The simulation simplifies congressional procedures and elections for gameplay. The game works without AI or any API keys.

## Cloudflare Workers and optional AI adviser

Deploy the repository with `npx wrangler deploy` (no build command is required). The included configuration uses the Worker name `be-a-president`; if your existing Worker has another name, set `name` in `wrangler.jsonc` to that exact name. Do not use a static-only deploy command.

After the first successful Worker deployment, open Workers & Pages → your Worker → Settings → Variables and Secrets → Add. Select Secret, name it `Gemini-API-Key`, paste your Google AI Studio API key as its value, and deploy. Never commit the key to GitHub. The earlier `GEMINI_API_KEY` name remains supported as a fallback. Optionally set the plaintext variable `GEMINI_MODEL` to a supported Gemini model ID (default `gemini-3.1-flash-lite`).

The game's Consult adviser button sends only numeric fictional game state to the same-origin Worker. The Worker supplies curated scenarios and calls Gemini server-side. It limits adviser request rates per IP and per Cloudflare location, caps the request and output, and uses a deadline. This is not a global billing limit; configure provider quota/billing controls for a publicly available game. On missing configuration, rate limit, timeout, or upstream errors, the game computes a local assessment instead. Gameplay is unaffected.

# Bhavanand Jupalli Portfolio

A Next.js portfolio with a handheld console and five cartridges.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production check, run `npm run build` and `npm start`.

## Console controls

- Use the on-screen D-pad or arrow keys to select a cartridge.
- Press A or Enter to open the selection. Press B or Escape to return to the menu.
- Select a cartridge directly from the tray with a mouse, keyboard, or touch.
- Sound is muted until you turn it on. The power button switches the display on or off.
- Open a project or role to read its details on the console screen. The research cartridge includes the systems graph, and the TapSynk cartridge includes the NFC simulator.

## Portfolio content

- Edit project, role, and contact details in `lib/content.ts`.
- Edit the no-key agent's replies and action links in `lib/agent.ts`.
- The downloadable, text-based resume is `public/Bhavanand_Jupalli_Resume.pdf`.
- The agent opens with Command+K or Control+K. A tap on the virtual NFC card opens the same drawer. Meeting requests compose an email.
- The simulator starts with the CSS card. The desktop WebGL scene loads as the demo approaches the viewport on supported devices. The CSS card covers mobile, reduced-motion preferences, or WebGL failure.

## Optional model endpoint

The default agent uses local, deterministic answers grounded in the portfolio and needs no credentials. To enable generated replies, copy `.env.example` to `.env.local` and supply a server-side `OPENAI_API_KEY`. The route keeps local answers available when the model request fails. Add platform rate limiting and an API budget before enabling paid model calls on a public deployment.

## Project sources

- [TapSynk product](https://www.tapsynk.com) and [source](https://github.com/JupalliBhavanand/TapSynk)
- [AstroMesh source](https://github.com/JupalliBhavanand/Astromesh)
- Experience, traction, education, and the remaining project descriptions use Bhavanand's supplied information.

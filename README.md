# Arcane Workshop — 3-Day Web Demo

A free web demo of **Arcane Workshop**, an incremental idle crafting game. Start as a struggling noble apprentice stitching Spellwoven Hats, hire staff, fulfill Royal Contracts, prestige for Arcane Tomes, and ascend to **Aether** — the end of Act I and the end of the demo.

Zero build tools, zero dependencies: just static files (index.html, style.css, game.js).

- **itch.io page:** https://wizard-elid.itch.io/arcane-workshop-demo
- **GitHub repo:** https://github.com/wizardelid/Arcane-Workshop-Demo

## What's in the Demo
- Full **Act I** loop: 8 crafting stations, Arcane Shop & Wizard Power, Staff & 12 Researches, Arcane Spells, Tomes Prestige, 8 Mainline Discoveries & Station Gilding, 15 Mortal Secret Discoveries, and the Act I Story Journal.
- **12 playable Royal Contracts** (6 Early + 6 Mid). The 6 Late contracts appear in the Contract Ledger with a **Full Version** badge.
- Your **1st Aether Ascension** opens the **End of Demo** screen with your stats, a preview of the Full Version, and an **Export Save for Full Game** button. You can keep playing the Demo Sandbox afterwards (Aether upgrades included).
- The **Masterwork Forge**, **Divine Plane**, **Grimoire**, and **4 Celestial Trials** are shown as Full Version teasers.
- Saves use their own key (arcane_workshop_demo_v1) and **export cleanly into the full Arcane Workshop v1.0**.

## Changing the Playtest / Feedback Link
Edit the DEMO_CTA_URL constant at the very top of game.js (currently 'https://wizard-elid.itch.io/arcane-workshop-demo'). Swap in a Google Form, Discord invite, etc. The End-of-Demo button picks it up automatically.

## Deploy

### itch.io
1. Upload arcane-workshop-demo.zip (index.html, style.css and game.js at the zip root) on the project **Edit game** page.
2. Under **Kind of project**, choose **HTML**.
3. Check **This file will be played in the browser**.
4. Embed options: viewport about **450 × 800** (portrait 9:16), and optionally enable the fullscreen button / mobile friendly. On desktop the game centers itself in a 9:16 phone frame.
5. Save & view the page.

### GitHub Pages
1. Push index.html, style.css, game.js (and this README) to https://github.com/wizardelid/Arcane-Workshop-Demo on the main branch.
2. Repo **Settings → Pages → Build and deployment**: Source **Deploy from a branch**, Branch **main**, folder **/ (root)** → Save.
3. After a minute the demo is live at https://wizardelid.github.io/Arcane-Workshop-Demo/ .

### Cloudflare Pages
1. Cloudflare dashboard → **Workers & Pages → Create → Pages**.
2. Either **Connect to Git** (pick the Arcane-Workshop-Demo repo) or **Direct Upload** (upload the zip or the folder).
3. Framework preset: **None**. Build command: leave empty. Output directory: / (root).
4. Deploy — you get a https://PROJECT.pages.dev URL.

## Ready-to-Paste itch.io Description

> **Arcane Workshop — Demo**
>
> You're a broke young noble with a cracked workbench, a pile of wool, and a Royal Auditor counting every coin. Stitch Spellwoven Hats, grow your workshop into a magical institution, hire artisans and scholars, and fulfill **Royal Contracts** to earn permanent Wizard Power.
>
> This free demo covers **all of Act I** — from your first hat to your **1st Aether Ascension**. Expect a few hours of active play, or a relaxed weekend of checking in.
>
> **Features**
> - 8 crafting stations with satisfying milestone multipliers
> - Timer-free Royal Contracts: pick 1 of 3 randomized offers, switch anytime
> - Staff, Arcane Research, equippable Spells, and Tomes Prestige
> - A Discovery Codex full of cryptic **Secret Discoveries** to hunt
> - A story Journal following your rise from debtor to rising star
> - Works on mobile and desktop, autosaves locally, and your demo save **carries into the full game**
>
> Enjoyed it? **Follow this page** to hear when the full game comes to Google Play — and to join the playtest! The full game continues into the Masterwork Forge, the Divine Plane, the Grimoire, the 4 Celestial Trials, and igniting your very own **First Star**.

**Tags:** idle, incremental, magic, text-based, singleplayer

## Run Locally
Open index.html in any modern browser, or serve it with: python3 -m http.server 8080

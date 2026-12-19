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



**Tags:** idle, incremental, magic, text-based, singleplayer

## Run Locally
Open index.html in any modern browser, or serve it with: python3 -m http.server 8080

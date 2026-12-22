# Dolce Vita

An illustrated life simulator for desktop Chromium browsers. Begin at eighteen in Naples, Bologna or Turin in 2025. A week repeats for thirteen weeks, and the city changes around you. Decide how to pay the bills, what to learn, who to make time for and what to leave behind.

**[Download the game](https://github.com/Apeixx/Dolce-Vita/raw/refs/heads/downloads/v0.2.0/Dolce-Vita.zip)** · [Windows with optional shortcut](https://github.com/Apeixx/Dolce-Vita/raw/refs/heads/downloads/v0.2.0/Dolce-Vita-Windows.zip) · [All builds](https://github.com/Apeixx/Dolce-Vita/tree/downloads)

Extract the ZIP and double-click **Dolce Vita.html**. Open with Chrome, Edge, Brave or Chromium. All illustrations, code, fonts and sound are local. On Windows, **Install shortcut.cmd** beside the game creates a desktop link. Keep the HTML file in place after making the link.

![The beginning of a new life in Naples](docs/first-life.png)

## Your first year

- Answer the opening call. Take a job or enrol in a course. Each quarter you have two commitments in addition to your regular week. Managing your accounts and buying goods do not consume them.
- Click the weekly routine to change the days. Study earns credits and work pays wages. A permanent job demands at least two weekly shifts. In Finances, check the outlook before taking on rent or a mortgage.
- Time can pass by a quarter, a year or four years. Long advances pause for decisions, new qualifications, financial trouble and other important changes. Every intervening quarter still runs.
- Try an apprenticeship, a medical degree or a career behind a camera. With seniority and savings you can start a business. Price your work, hire, watch expenses and sell your firm. Three consecutive operating losses close it.
- Own equipment, vehicles, a home and a studio. Creative works earn royalties. Friends can become partners. Adopt with or without a partner and continue as a child after death. Family history stays in the journal.
- Settings includes save export, import, larger type, sound and a confirmed restart. **The Costa story** opens the original v0.1 campaign with its own saves. Switch back in Settings. Import files in the mode that created them.

Progress saves in the current browser. Export a save before moving the file, updating, changing browsers or clearing browser data. Private browsing may discard progress.

## Build

Use Node 22 or later. Run `npm ci` and `npm run build`. Open **dist/Dolce Vita.html**. Run `npm test` for the small engine suite.

On Linux with Python 3 and Chromium installed, `./scripts/desktop.sh` installs a launcher for the build. It serves only the game at the loopback address 127.0.0.1 on port 38527 for browsers that restrict file URLs. The launcher reuses that address for saves. To run in a terminal, use `python3 scripts/launch.py` and visit [the local game](http://127.0.0.1:38527/). Stop the process with Ctrl+C.

See the [architecture guide](docs/architecture.md) and [art direction](docs/art-direction.md). STIX Two Text and Open Sans are distributed under the SIL Open Font License. Lucide icons use the ISC licence with included upstream notices. The standalone file includes their licence texts.

# Dolce Vita

A short, illustrated life sim for desktop Chromium browsers. Florence, January 2025. Lia Costa is 44. Her mother has just slid the keys to the family trattoria across the table.

## Play

Save **Dolce Vita.html** on the desktop and double-click it. Open with Chrome, Edge, Brave or Chromium. All illustrations, code, fonts and sound are local. On Windows, an optional **Install shortcut.cmd** beside the game creates a desktop link. Keep the game in place after making the link.

Choose a response, then advance a quarter. The week repeats until changed. Routine shows the financial outlook, People follows the family, and Journal holds decisions and memories. Between chapters, continue a quarter at a time or carry your routine forward. A new warning can interrupt the passage of time.

The first life has three principal chapters and a final year. After the retrospective, continue as Alma or Elio for a second story. There are 32 authored scenes across both generations. Some endings arrive earlier than others.

One campaign autosaves in the current browser. Settings includes save export, import, larger type, sound and a confirmed restart. Export before moving the file, changing browsers or clearing browser data. Private browsing may discard progress.

## Build from source

Use Node 22 or later. Run `npm ci` and `npm run build`. Open **dist/Dolce Vita.html**. Run `npm test` for the small engine suite.

On Linux with Python 3 and Chromium installed, `./scripts/desktop.sh` installs a launcher for the build. It serves only the game at the loopback address 127.0.0.1 on port 38527 for browsers that restrict file URLs. The launcher reuses that address for saves. To run in a terminal, use `python3 scripts/launch.py` and visit [the local game](http://127.0.0.1:38527/). Stop the process with Ctrl+C.

See the [architecture guide](docs/architecture.md) and [art direction](docs/art-direction.md). STIX Two Text and Open Sans are distributed under the SIL Open Font License. Lucide icons use the ISC licence with included upstream notices. The standalone file includes their licence texts. Artwork is intended for personal use.

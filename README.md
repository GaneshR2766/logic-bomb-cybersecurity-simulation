# NEXORA — Logic Bomb / Insider Threat Simulation

A cinematic, browser-only classroom demonstration for a Cyber Security seminar. It tells a fictional insider-threat story: a junior employee abuses legitimate access, records a hidden conditional change, leaves the organisation, and a two-part trigger causes a simulated incident.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Click **Begin Simulation**.
4. Use the on-screen controls or keyboard shortcuts.

No build tools, server, packages or API keys are required.

## Publish with GitHub Pages
1. Create a public GitHub repository named `NEXORA-LOGIC-BOMB`.
2. Upload all files and folders from this project (keep the folder structure).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for the Pages URL to appear. Open it in Chrome and press `F` or use Presenter → Enter Full Screen.

## Presenter controls
- `P` — open/close presenter console
- `←` / `→` — previous/next scene
- `F` — enter/exit browser fullscreen
- `Esc` — close presenter console
- Presenter console includes force-trigger, restore and restart controls.

## Demo flow
1. Introduction
2. Fictional employee and manager
3. Mock employee portal
4. Visual representation of a hidden conditional workflow modification
5. Timeline: termination arms the fictional payload
6. Manager login completes the second condition
7. Browser-side incident impact
8. Investigation and backup restoration

The timeline can be advanced manually or played automatically. The presenter can also force the trigger if time is short.

## Safety and technical accuracy
- This is a **simulation**, not malware.
- The login is a visual prop. It does not authenticate anyone or collect credentials.
- The displayed workflow snippet is non-executable pseudocode.
- The "file deletion" changes only in-memory demo records rendered by the webpage. It does not delete, encrypt, modify or access files on the computer.
- No real employee/manager account, password, authentication system, network, server or external service is accessed.
- GitHub Pages is static hosting; it cannot run server-side code or delete files on the viewer's device.
- The simulation resets its demo data on restart or page reload.

## Customisation
- Edit fictional company/character text in `index.html`.
- Edit styling in `css/`.
- Edit scene navigation and keyboard shortcuts in `js/app.js`.
- Edit the in-browser simulation logic in `js/simulation.js`.
- Supporting sample data is in `data/*.json`.

## Suggested seminar disclaimer
"All names, accounts, company records and events in this demonstration are fictional. The browser simulates the impact of a logic bomb without compromising a real system."

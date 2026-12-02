# Role Radar

A job and side-work tracker that a daily AI scan keeps up to date. Each morning the scan checks that saved postings are still live, finds and scores new full-time roles and fractional gigs, and prepares tailored materials for the ones you approve. You review everything on one page: approve, pass, or mark a posting as missed.

![status: personal tool](https://img.shields.io/badge/status-personal%20tool-c8102e)

## What's in the repo

| Path | What it is |
|---|---|
| `index.html` | The app: one self-contained page (HTML, CSS, JS, no build step). |
| `dev/mock-runtime.js` | Stand-in for Claude's artifact runtime so the page runs locally with sample data. |
| `data/sample-roles.json` | Fictional sample data covering every card state (new, approved, needs info, missed, passed, flagged, gigs). |
| `agent/daily-scan.md` | Instructions for the daily scan scheduled task (sweep, scan, gigs, materials). |
| `agent/config.example.yaml` | Your profile, targets, sources and templates for the scan. Copy to `config.yaml`. |
| `docs/data-model.md` | Database collections, fields and the status lifecycle. |
| `FEATURES.md` | Feature catalog. |
| `CHANGELOG.md` | What changed and when. |

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Outside Claude, the page loads `dev/mock-runtime.js`, which serves the sample data from `data/sample-roles.json` and saves your clicks in the browser's localStorage. A banner says you're in demo mode. To reset, run `localStorage.removeItem("rr-demo-db")` in the console and reload. (Opening the file directly with `file://` works too, but starts empty because browsers block the sample-data fetch.)

## Run it for real

1. **Publish the page.** Create a Claude artifact from `index.html` with the database capability turned on. Inside Claude the page uses `window.claude.use("db")`, and the demo runtime stays inactive.
2. **Configure the scan.** Copy `agent/config.example.yaml` to `agent/config.yaml` (git-ignored) and fill it in: your experience, target roles, pay floor, sources and Drive template IDs.
3. **Schedule it.** Create a daily Claude scheduled task. Paste in `agent/daily-scan.md` with your `config.yaml` below it, and give it Google Drive and Docs access if you want materials prepared.
4. **Fill in the page's forms.** Add your *Application answers* and *Side-work preferences*. The scan reads both.

## How scoring works

Priority = 35% match + 35% appeal + 20% response odds + 10% logistics. See `docs/data-model.md`.

## Privacy

This repo is public. Keep anything personal, like your real `config.yaml`, résumé facts, pay targets and Drive IDs, out of it. `.gitignore` already excludes `agent/config.yaml`.

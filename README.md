# Prime Energy Transport Reservation Tool

Static website (plain HTML, CSS, JavaScript). No Vite, no npm, no build step.

## Pages
- `index.html` : public request form (no login) plus the reminders and cut-off table
- `admin.html` : scheduler Plan Board (demo PIN: `admin123`). Pending queue sorted Crew Change > Missed Crew Change > Regular (first come, first served), assign vehicle + driver with double-booking check, release/cancel with change-deadline rule
- `assets/app.js` : shared data (16 vehicles, 32 drivers), cut-off and deadline rules
- `assets/styles.css` : styling

## Put it on GitHub Pages
1. Create a repository and upload everything in this folder to the **root** of the `main` branch (`index.html` must be at the top level).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick **main** and **/ (root)**, then Save.
4. Wait 1 to 2 minutes. Your site is at `https://<username>.github.io/<repo-name>/`.

All links are relative, so the repository name does not matter.

## Run locally
Double-click `index.html`, or run `python -m http.server` in this folder and open http://localhost:8000.

## Demo limits
- Requests are saved in the browser (`localStorage`), so the form and the Plan Board only see requests made in the same browser. Use "Load demo requests" on the scheduler page to present it.
- The PIN gate and SMS preview are placeholders. Real login, shared database, SMS and GPS tracking come in Phases 2 to 4.
- The 2:00 PM day-before change deadline is a proposal. Change `CUTOFF_HOUR` or `deadline()` in `assets/app.js` once the client decides.

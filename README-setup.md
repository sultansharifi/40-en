# 40-Day Challenge — setup

English version of the 40-day challenge app (the Persian original is at https://sultansharifi.github.io/40/).
A web app you install on your phone's home screen. It has no database or server; everything is saved on that phone only.

## The rules

- 40 nights in 8 stages (camps): 10, 5, 3, 2, 2, 3, 5 and 10 nights.
- Every night between 10 pm and midnight you report: "Did you give in to your nafs today?" Yes or no, and one of three levels for each.
- From 10 pm on, opening the app shows the report screen, and it does not close until you answer.
- If no report is saved by midnight, that night is logged as "no report" and the current stage starts again from its own first night. Camps already reached stay safe.
- The notes section (+ button, three reward levels, chart) works as before, and notes are kept separately for each stage.

## Installing on a phone

The app is on GitHub Pages (branch `main`, root folder):
`https://sultansharifi.github.io/40-en/`

- **iPhone:** open the address in Safari, tap the Share button (square with an arrow), then **Add to Home Screen**. From then on, open the app from the home-screen icon.
- **Android:** open the address in Chrome, tap the ⋮ menu, then **Install app** or **Add to Home screen**.
- After installing, tap "Turn on" in the app (or Settings ⚙ → "Turn on reminders") so it can ask for notification permission.

## Notification limits of the web version

A web app with no server cannot guarantee the reminder arrives exactly at 10 pm:

- **Android (Chrome):** the installed app sometimes sends the reminder by itself, but the browser decides when. If the app is open in the background, a reminder comes every half hour from 10 pm.
- **iPhone:** timed notifications are not possible without a server. Only the badge on the app icon shows that tonight's report is still due.

For a fully reliable reminder at exactly 10 pm, one of these is needed: an Android app version (APK), or a small server that sends the notification every night.

## Files

- `index.html` — the whole app
- `sw.js` — offline use and the nightly reminder
- `manifest.webmanifest`, `icons/` — home-screen install
- `fonts/Vazirmatn.woff2` — font

Data is stored in the phone browser's `localStorage`, under its own key, so it never mixes with the Persian app on the same site. If the site data is cleared in the browser settings, the challenge is cleared too.

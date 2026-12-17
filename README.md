# Good HQ

**Tick off your daily habits and keep your streaks alive.**

Good HQ is a habit tracker for the things you want to do more often. Put your habits on
the board, pick the days each one counts on, and tick them off every day. The sibling of
[Bad HQ](https://github.com/Andoryu07/Bad_HQ), with the same paper-and-ink look.

- Tick a habit with one tap; hold the tick to **skip** a day (sick, travelling) without
  breaking the streak
- **Per-habit schedules**: every day, weekdays, weekends, or any set of weekdays
  (e.g. gym on Mon / Wed / Fri). Days outside the schedule are *off days*: they are not
  tracked and never count for or against your streak or success rate
- Week strip to jump to any past day and fix ticks you forgot
- Success rate %, current and best streak, total ticks, last 30 days per habit
- Month calendar per habit (tap a day: done → skipped → cleared), success by weekday,
  last 12 weeks chart
- Stats screen by week, month, year or all time: swipe left / right (or use the arrows)
  to go back and forth between periods. Each period shows its success rate, ticks,
  perfect days, a tick grid of every habit (day by day for a week or month, month by
  month plus a whole-year heatmap for a year) and a leaderboard
- 17 ready-made habits with icons, colours and suggested days, plus fully custom ones
- Reminders at a time you choose, only on the habit's days and not once it's ticked
  (Android app)
- Archive, reorder, day and night themes, Monday or Sunday week start
- No account, no tracking: all data stays on the phone, with backup / restore to a file

## Install on Android (APK)

1. Open the [latest release](https://github.com/Andoryu07/HabitTracker/releases/latest) on your phone.
2. Download **Good-HQ.apk** and open it.
3. If Android asks, allow installing apps from your browser / file manager, then tap **Install**.

Direct link: <https://github.com/Andoryu07/HabitTracker/releases/latest/download/Good-HQ.apk>

The app runs entirely offline; everything it needs is inside the APK.

## Use it on the web / install from the browser

<https://andoryu07.github.io/HabitTracker/>

The web version caches itself on the first visit and then works with no connection.
Use the browser menu's **Install app** / **Add to Home screen** to get it as an app icon.
Data is stored separately in the app and in the browser; move it between them with
*Setup → Your data* (backup file or backup code).

## How the numbers work

- A habit is **due** on the weekdays it is scheduled for, from its start date on.
- **Success rate** = ticked due days ÷ (ticked + missed due days). Off days and skipped
  days are left out. Today only counts once it is ticked, so an unticked today never
  lowers the rate.
- **Streak** = due days ticked in a row. Off days and skipped days don't break it; a
  missed due day does.

## Development

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
npm run icons      # re-render icons from assets/icon.svg
```

Android (needs Android Studio / the Android SDK and JDK 21):

```bash
npm run android:sync   # build the web app and copy it into android/
npm run android:open   # open the project in Android Studio
```

Every push to `main` builds a new APK with GitHub Actions and publishes it as a release,
and redeploys the web version to the `gh-pages` branch (GitHub Pages).

### APK signing

Android only installs an update over an existing app when both are signed with the same
key. The build uses a key from these repository secrets
(*Settings → Secrets and variables → Actions*):

| Secret | Value |
| --- | --- |
| `GOODHQ_KEYSTORE_BASE64` | the keystore file, base64 encoded |
| `GOODHQ_KEYSTORE_PASSWORD` | keystore / key password |
| `GOODHQ_KEY_ALIAS` | key alias |

Without them the APK is still built, but signed with a throwaway debug key, so a new
version has to replace the old one by uninstalling first (export a backup before that).

## Tech

Vanilla JavaScript + Vite, a service worker (vite-plugin-pwa) for offline use, and
Capacitor to package the same app as a native Android APK. Fonts: Bricolage Grotesque and
JetBrains Mono, bundled locally.

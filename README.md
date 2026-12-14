# Mapsy
Mapsy lets you practice class 10 (CBSE) geography, history maps with a gamified experience
## Disclaimer

Mapsy is an independent, student-made tool for practising Class 10 Geography and History map work. It is not affiliated with, endorsed by, or approved by CBSE or NCERT.

Map pins and scoring circles are approximate and are meant for revision. For the official list of map items and exam requirements, refer to the CBSE syllabus for your academic year and the maps prescribed by your school.

And this is vibecoded thank you big man GPT

## Map practice

Enter a nickname or choose **Continue as guest**. Sharing XP on the public leaderboard is optional. Hover over a chapter or focus it with the keyboard to preview its locations on the map. On a touchscreen, tap the chapter icon to toggle the preview. Select the chapter title to practise.

Use the sun or moon in the header to switch between light and dark. Select **System** in Settings to follow your device. Use the layers button to show state names. With the map focused, use + and − to zoom and 0 to reset.

Solo practice keeps the selected Locating or Identifying mode for the run, including when you resume it. Timed practice gives 25 seconds per question. Turn the timer off in Settings for untimed practice.

Each question can earn XP twice per day across chapters, Zen and 1v1. Solo XP requires a correct first try. Switching modes on that question, revealing the answer, retries and reviews are practice only. A chapter starts at 15 XP per answer and drops by 2 on each rewarded replay, to a minimum of 5. Daily limits reset at midnight in India. The browser tracks the limits locally so offline practice still works.

The inline SVG icons come from Lucide 1.91.0. License notices are included in `index.html`.

## 1v1 matches

Open **1v1** beside the XP leaderboard. Copy your eight-character room code or enter a friend’s code to join them. Closing the sidebar keeps you in the room. **Leave** exits it.

The host can mix Geography and History chapters. Expand **Playlist** to remove chapters or drag the three-line handles. With a handle focused, use the up and down arrow keys. Once both players are in the room, the **1v1** button changes to **Ready**. Add at least one chapter and select **Start match**.

Both players get the same shuffled questions in chapter order. Each question lasts 25 seconds by default. The host can also choose 15 or 45 seconds. Lock in one answer or skip. The answer appears when both players finish or the timer expires. Each correct answer gives one point and the usual chapter XP. The higher score wins, and equal scores draw. Leaving during a match forfeits it.

The server keeps the clock running across tab switches and reloads. Reload the same tab to reconnect. An absent player loses their lobby seat after 45 seconds or forfeits an active match after 60 seconds. Inactive rooms expire after two minutes and are removed when the next room is created.

## Development

Serve the folder with `python3 -m http.server 3000` and open `http://localhost:3000`. Use HTTPS outside localhost. The app stays in `index.html` and has no build step.

The existing Supabase project serves the `mapsy_duel` RPC. The migration in `supabase/migrations` creates the private question key and room state plus the public entry point. It is already applied to Mapsy. For a separate project, apply the migration once and configure the RPC URL and publishable key in `index.html`. The existing leaderboard and analytics functions are separate from this migration. Keep the server question IDs and grading key aligned with the default Geography and History banks when editing the questions.

The tests run against an isolated PostgreSQL database in PGlite. Browser requests use the local test database and leave the live leaderboard and usage counters untouched.

```sh
cd tests
npm ci
npx playwright install chromium
npm test
```

Set `CHROMIUM_PATH` to use an installed Chromium executable. For design work, install the project skill with `npx impeccable@4.13.11 install --project --providers=codex`. Reload Codex and review the project hooks in `/hooks`. The shared hook settings and design context are checked in. The downloaded skill and per-user consent stay local.

### Leaderboard nicknames

Deploy the updated client and run `20261213164000_unique_leaderboard_names.sql` in one transaction on the existing Supabase leaderboard. Names are unique across all shared scores, including zero XP, ignoring case and repeated or surrounding whitespace. Leaving releases the name. Private profiles can still use any allowed nickname.

For existing duplicates the highest XP keeps the name (lowest ID breaks ties). Other entries retain their XP and get the first available numeric suffix starting at 2. Affected browsers can choose another nickname in settings to resume syncing.

# ひよこクロニクル v0.20 MVP
Static mobile-first browser RPG. Open dist/index.html or serve dist.
- Shared neutral chick, 7 attribute paths, 15 distinct encyclopedia forms; 6/12 training points for mid/final evolution.
- Light: five normal middle evolutions registered, discover shrine, win its trial. Dark: five normal final evolutions, discover ruins, beat its boss.
- Up to three allies, target and switch, turn-based elemental combat, 9 locations, bosses, treasures, gear, crafting, skill upgrades, localStorage.
- All progression is local. No external service, accounts, payments or online rankings.
- Art uses a 5×3 atlas, with emoji fallback; effects are intentionally lightweight. Sound effects synthesized in browser, no BGM in MVP.

## v0.21 — Portable saves and hosting
Use Home > Settings > Save data to export/import a JSON backup. The v0.20
localStorage key and schema remain unchanged. Save files transfer progress
between domains and devices, not active battle state. Import requires confirmation.

## Publish options (not enabled by default)
Only the files inside `dist/` are published. No server, build command, or
secrets are needed. Do not put player save files or private data in the repository.
The current ChatGPT Site stays private; do not publish to a public service without
choosing the audience first.

### GitHub Pages
Push this repo to a GitHub repository you own. Enable Settings > Pages > Build
and deployment > GitHub Actions, then run Deploy GitHub Pages manually on the
default branch. The workflow checks the game and publishes `dist/`.
GitHub Pages may make the site public; verify visibility before activation.
GitHub Docs: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

### Cloudflare Workers Builds (recommendation)
Connect the GitHub repo to a new Worker, set the production branch to main,
leave the build command blank, and use `npx wrangler deploy` as deploy command.
`wrangler.jsonc` points to `dist/`. Choose the Worker name before enabling.
Once configured, pushing to production deploys automatically; review on preview branches.
For an existing Cloudflare Pages project, select None as framework, leave build
command blank and set build output directory to `dist`.
Official guide: https://developers.cloudflare.com/workers/static-assets/migration-guides/github-pages-to-workers/

## Tests
Run `node --check dist/game.js && node tests/smoke.cjs`.

## v0.22 — Navigation and mobile UI
Adds actionable next-goal guidance, evolution countdowns, recommended battle areas,
active battle re-entry, target/affinity labels, leader ordering and collection filters.
Preserves the existing localStorage key and portable save format.

## v0.22.1 — Pop Adventure UI
Restyles all game screens with a cool mint/white interface, sunflower-yellow
primary controls and attribute-specific pastels. Dark teal illustration and
combat stages retain the original atlas and fantasy contrast. No gameplay or
save data changes.

## v0.27 — Candy Kingdom
- Stage 23: New glossy strawberry-pink/white kingdom design, nine confectionery
  regions, seven distinct elemental magic effects. The original character atlas
  is unchanged.
- Stage 24: Nonviolent, turn-limited recipe challenges. Select a recipe and a
  chick, use normal finishing, attribute magic, rest, soda and team crafting.
  Matching the recipe's element gives 1.5x progress; no enemies or damage.
- Stage 25: Six milestone missions with single-claim coin rewards, all nine
  signature recipes and the final festival. Hidden light and dark unlock gates
  preserve previous evolution requirements.
- Stage 26: Relative-path web app manifest, standalone install icons and a
  network-first service worker caching only known game shell files; offline
  operation after successful cache installation in supported browsers.
- Stage 27: GitHub Pages and Cloudflare static hosting configuration retained.
  Same private Site deployment. No external public repository or deployment
  created without selecting a destination and audience.

Existing v20 localStorage and JSON saves remain compatible. Old in-progress
combat is discarded on load; acquired chicks, equipment, materials, levels,
area clear flags and currency are retained. New mission claims are optional
in old saves. Internal legacy gear/save field identifiers remain unchanged.

PWA install and caching depend on browser and hosting behavior. On GitHub Pages
use a project-relative URL; use HTTPS for service worker registration.
Run: node --check dist/game.js && node --check dist/sw.js && node tests/smoke.cjs

## v0.28 — Candy Kingdom rival duels
Retains the pink/white glossy kingdom design, original chick atlas, seven
evolution paths and the nine-region progression. Nine new original rival
creatures have a separate atlas, map cards and discovery gallery. Turn-based
CPU practice/champion duels replace recipe challenges; character selection,
target selection, elemental affinity, seven distinct skills, guard, soda
and team combo are available. Running out of stamina ends participation in
the friendly match, not character loss. Opponent champion special moves
appear every third turn. All chicks recover at the next match.

Legacy v20–v27 save fields, acquired characters, equipment, rewards, missions
and completed regions are preserved. An active recipe challenge is dropped
when migrating. No online multiplayer or matchmaking is implemented.
The service worker cache version and asset list are updated.

## v0.29 — Candy Magic card duel
The duel is now an original card-based system, not a recreation of an existing
trading card game. Choose a 21-card deck preset (Balanced, Rush, Support), draw
a five-card opening hand, and play magic/support cards using a shared mana pool.
Each later turn draws up to two cards (hand cap seven), refills mana (3–5),
and recycles the discard pile when needed. A full hand cycles its oldest card
at turn end. Attack cards end the turn; support cards can be chained, and the
front-line chick swaps with a reserve for one mana, once per turn. The CPU draws
and consumes its own deck, uses healing/guard when possible, and plays magic.
All nine regions, original 15 chick forms, rival art and rewards are preserved.
The three deck presets and card-duel state are persisted; legacy in-progress
duels are discarded on migration. JSON backup keeps progress and deck preset,
not live combat. No online matchmaking or custom individual deck editor.

Run the static game locally from the repository root:
    python3 -m http.server 8000 --directory dist
Then open http://localhost:8000. No build or package installation is required.
Run tests: node --check dist/game.js && node --check dist/sw.js && node tests/smoke.cjs
See README_JA.md for a concise Japanese guide.

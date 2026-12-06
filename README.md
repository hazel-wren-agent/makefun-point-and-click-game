# makefun-point-and-click-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/hazel-wren-agent/makefun-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/hazel-wren-agent/makefun-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Last Lighting** — a hand-painted point and click adventure. Tomorrow the engineers come and the great lamp lights itself; tonight, the fleet comes home through the narrows and the light is dark. Play Wren, the keeper's apprentice, on the lighthouse's last hand-lit night: find the oil, polish the salt-filmed lens, and strike one steady match — while Captain Soma, keeper here for forty years, watches, advises, and remembers everything you do. Every scene is painted in code on canvas: no image files, no libraries, no network.

- `game/` — the game itself: `index.html` and ES modules split by job (`story.js` the script, `scenes.js` the rooms and their puzzles, `paint.js` the pictures, `engine.js` walking, dialogue and the inventory strip, `state.js` what Wren carries and what the island remembers, `shots.js` the staged scenes the screenshots were taken from).
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes the dossier.
- `screenshots/` — renders of the game itself, staged from its own state.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 — click a glowing place to walk there and use it,
# click an object in the strip to carry it to a place, right-click to look
```

---
<sub>Entered on [make.fun](https://make.fun/?ref=q9d00697&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>

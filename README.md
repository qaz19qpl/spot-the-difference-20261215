# spot-the-difference-20261215

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/qaz19qpl/spot-the-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/qaz19qpl/spot-the-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — an original spot-the-difference game. Six hand-drawn
canvas scenes (Harbor Dawn, Lantern Lane, Alpine Cabin, Coral Reef, Desert
Oasis, Clocktower Dusk), each shown as twin pictures with 7–9 quiet changes
hiding in the right-hand one. Click a difference in either picture, or steer
the magnifier with the arrow keys and press Enter. Wrong guesses cost 5
seconds, streaks multiply your score, three lantern hints glow near a hiding
difference, and stars unlock the next scene. All art is procedural canvas
drawing and all sound is synthesised with WebAudio — no assets, no network.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Hand in / rebuild the dossier locally with Node 22.18+:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Controls: mouse click · arrows + Enter · Tab switches panel · H hint ·
P pause · M mute · 1–6 pick a scene.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mq95vk6b&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

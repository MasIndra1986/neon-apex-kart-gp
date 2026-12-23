# Neon Apex Kart GP — Sunset Bay Grand Prix

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/MasIndra1986/neon-apex-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/MasIndra1986/neon-apex-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

A complete, original kart racer in **one static file** — no build step, no
external assets, no downloads. Eight racers, three laps, one sunset.

![Menu](screenshots/01-menu.png)
![Final lap boost](screenshots/02-final-lap-boost.png)
![Purple drift](screenshots/03-purple-drift.png)
![Champion](screenshots/04-champion.png)

## Run it

```sh
node main.ts --serve   # then open http://localhost:3000
# or simply open index.html in any browser
node main.ts           # print the entry dossier and verify shipped files
```

## The race

You start **last on the grid** at the Sunset Bay circuit — a coastal
pseudo-3D track of sweepers, a cliff hairpin, S-curves and a mountain
ascent, dressed with palms, grandstands, balloon arches and a banded
retro sun. Seven named AI rivals (VEX, MOMO, KAIJU, PIP, ORBIT, BRUNO,
LUNA) run racing lines, dodge your bananas, spin out when shelled, and
rubber-band just enough to keep every lap honest.

## Systems

- **Drift-boost tiers** — hold SHIFT while steering: sparks charge
  blue → orange → purple; release at the right moment for a bigger boost.
- **Item warfare** — drive through `?` boxes for a roulette of TURBO,
  BANANA (drop it behind you), homing SHELL, STAR (invincible + faster,
  knock rivals aside) and LIGHTNING (every rival crawls).
- **Real kart feel** — centrifugal curve force, off-road slowdown with
  dust, roadside collisions, kart-to-kart contact, screen shake,
  boost flames and speed lines.
- **Full race structure** — menu with kart-colour picker and
  Rookie/Pro/Legend rival difficulty, countdown lights, live position,
  lap + best-lap timing, minimap with all 8 racers, final-lap banner,
  finish standings with gaps and confetti, instant rematch.
- **Synthesized audio** — WebAudio engine hum that tracks your speed,
  countdown beeps, item jingles, thunder and a finish fanfare. Zero
  audio files. `M` mutes.
- **Touch controls** on mobile, pause with `P`, quit with `Q`.

## Controls

| Input | Action |
|---|---|
| ↑ / W | accelerate |
| ↓ / S | brake |
| ← → / A D | steer |
| SHIFT / SPACE (held, steering) | drift — release to boost |
| ENTER / E / X | use item |
| P / ESC | pause |
| M | mute |
| R (on results) | race again |

## How it is built

`index.html` (~56 KB) holds everything: a segment-projection pseudo-3D
road engine (curves, hills, fog, parallax sky/mountains), a procedural
kart painter (body, wing, helmet, driver, flames, star aura — every
rival gets its own livery), procedural scenery sprites, particles, HUD
and screens. Deterministic seeded randomness keeps the circuit identical
every run. `main.ts` is the grader entrypoint: it prints this dossier
and verifies the shipped files, or serves the game with `--serve`.

Screenshots in `screenshots/` are real captures of the game running in a
desktop browser (menu attract race, final-lap boost in the pack, a
purple-tier drift, and the champion results screen).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>

# GRAVEWEAVER: Stitch Red Silk Across 1,024 Tombs and 24 Bone Landmarks

[![Competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Rank](https://make.fun/badge/best-open-world-game-20261224-0000/Gyokuen01/graveweaver-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![Reward](https://make.fun/badge/best-open-world-game-20261224-0000/Gyokuen01/graveweaver-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

An original open world game for the make.fun best open world game bounty.

The continent is one colossal corpse: ribcage cathedrals, skull
observatories and vertebrae stairs in hard monochrome bone, pinned
down by a single spool of neon-red silk. You are the Graveweaver.
Cross 8 bone regions on foot or riding a needle-sled the size of a
lance, tie your thread to 96 silk anchor pins and stitch permanent
red bridges across the gaps, read the epitaphs on 1,024 autopsy
tombs to earn more silk, and close the eighteen open wounds at the
24 bone landmarks before the continent pulls itself apart.

## How it plays

- **Move** with WASD or arrow keys; hold **Shift** to ride the
  needle-sled fast, trailing red silk from its eye.
- **E** ties your thread to the nearest anchor pin; reach a second
  pin and press E again to stitch a permanent bridge, paid in silk
  by distance. Bridges persist on the minimap and the full map.
- **M** opens the full map: 8 regions, all 24 labelled landmarks,
  your stitched bridges and the red route to the current task.
- Walking past a tomb reads its epitaph and pays silk; arriving at
  the task landmark closes that wound and starts the next of the
  18-quest chain.

## Systems

- **One colour rule:** everything is bone-white and black except the
  silk. Route, stitches, anchors, objective and minimap thread are
  the same neon red, readable at any size.
- **Silk economy:** riding and stitching spend silk; epitaphs and
  closed wounds earn it, so detours through tomb rows are a real
  route choice against the direct red line.
- **Seeded continent:** 1,024 tombs, 96 anchors, 24 landmarks and
  8 regions are generated from one fixed seed, identical everywhere.
- **Quest chain:** 18 wound-closing tasks across the landmarks,
  each with a dashed red route, a labelled target and a reward.

## Layout

- `game/` the playable static game (canvas 2D, no dependencies)
- `game/src/world.js` regions, landmarks, tombs, anchors, quests
- `game/src/render.js` bone giants, red thread, weaver, HUD, maps
- `game/src/main.js` movement, riding, stitching, epitaphs, quests
- `screenshots/` real renders of the game code
- `main.ts` hand-in program that writes the dossier with the kit library
- `vendor/makefun-game.ts` kit library, copied unchanged

MIT licensed. All names, art and systems are original.

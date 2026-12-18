# DSH Official Homepage Theme

English | [中文](README.md)

`dsh-fish-ecosystem-theme` brings the [official DeepSeek Harness homepage](https://www.deepseek.com/harness/en/) look to DSH Web without changing the page structure or interactions. It includes a fluid background, a pointer-reactive elastic grid, and a small school of animated fish with a predator.

> **Origin**: This project is a modified fork of **[JohnnyTing/dsh-official-homepage-theme](https://github.com/JohnnyTing/dsh-official-homepage-theme)** by [JohnnyTing](https://github.com/JohnnyTing) (MIT License). The base theme styling and fluid/grid effects come from the original author; this fork redesigns the fish into a level-based ecosystem (predation, growth, starvation, spawners, carrying feedback) and adds per-level skins.

![Theme preview](https://raw.githubusercontent.com/MG-Xuan/TEST-DSH-PLUGIN/main/static/preview.gif)
![Theme screenshot](https://raw.githubusercontent.com/MG-Xuan/TEST-DSH-PLUGIN/main/static/preview.png)
![Settings screenshot](https://raw.githubusercontent.com/MG-Xuan/TEST-DSH-PLUGIN/main/static/settings.png)

## Credits & Origin

- **Original author**: [JohnnyTing](https://github.com/JohnnyTing)
- **Original project**: [JohnnyTing/dsh-official-homepage-theme](https://github.com/JohnnyTing/dsh-official-homepage-theme) (this fork is based on v1.0.14)
- **Original npm package**: `dsh-official-homepage-theme`
- **This repository**: [MG-Xuan/TEST-DSH-PLUGIN](https://github.com/MG-Xuan/TEST-DSH-PLUGIN)
- **License**: [MIT](./LICENSE), retaining the original copyright notice `Copyright (c) 2026 JohnnyTing`
- **Changes in this fork**: level-based fish ecosystem (L1–L6+, higher levels eat lower levels, L1 eats shrimp only, starvation after 60 s without food, shrimp/L1 spawners, carrying feedback), per-level Canvas2D skins with upgrade reskinning, frame-time budget and Q0–Q3 adaptive quality, Windows build fixes — see [docs/fish-ecosystem-prd.md](./docs/fish-ecosystem-prd.md).

## Features

- Deep-blue gradients, translucent glass surfaces, and theme tokens.
- A procedural fluid background that responds to pointer movement.
- A Canvas2D elastic grid.
- A level-based fish ecosystem (L1–L6+, no growth cap): higher levels prey on any lower level, same-level fish never eat each other; L1 only eats shrimp, L2+ eat lower-level fish and carcasses. Eating evolves fish without limit; 60 s without a meal means starvation and a corpse.
- Shrimp (6–10) and L1 (6–10) are maintained by spawners; L2+ fish have a 25 s post-meal handling period and carrying feedback, settling around 4–8 fish with multiple same-level individuals possible. A nearby mouse scatters the school.
- Per-level skins (Lantern Tetra / Silver Dart / Copper Perch / Jade Arowana / Abyssal Kun / Taixu Kun) with colour variants, switching skin the moment a fish levels up.
- Controls for enabling effects and adjusting their intensity, a frame-time budget, and Q0–Q3 adaptive quality.
- Support for `prefers-reduced-motion`, coarse pointers, and page visibility changes.
- Cleanup of animations, event listeners, DOM nodes, and graphic resources on unload.

## Requirements

- DSH `>=0.1.0-rc.1`.
- The DSH Web profile.

## Install

Install the published package:

```bash
dsh plugin --profile web add dsh-fish-ecosystem-theme
```

### Install from GitHub

Install the latest repository version directly from GitHub:

```bash
dsh plugin --profile web add github:MG-Xuan/TEST-DSH-PLUGIN
```

After installation, refresh or restart DSH Web to load the theme. The package includes the built `lib/` files required by DSH.

## Local development

Use an absolute path when installing a local checkout:

```bash
dsh plugin --profile web add /absolute/path/to/dsh-fish-ecosystem-theme
```

Build and run the tests:

```bash
npm run check
```

Or run the commands separately:

```bash
npm run build
npm run test
```

`lib/` contains generated files and should not be edited directly.

## Uninstall

```bash
dsh plugin --profile web remove dsh-fish-ecosystem-theme
```

## Project layout

```text
src/       # Plugin source code
scripts/   # Build scripts
lib/       # Generated build output
tests/     # Automated tests
```

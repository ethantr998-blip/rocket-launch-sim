# Launch Pad K20 · 3D rocket launch simulator

Launch Starship or Falcon 9 from a 3D launch pad, reach orbit and bring the booster back. Runs in the browser with WebGL; English and Vietnamese.

### [Play it in the browser](https://ethantr998-blip.github.io/rocket-launch-sim/)

[![Starship lifts off, returns and is caught by the launch tower](docs/images/flight.webp)](https://ethantr998-blip.github.io/rocket-launch-sim/)

## What is simulated

- **Every engine on its own:** all 33 Raptors of Super Heavy and 9 Merlins of Falcon 9 have a serial number, flight count, health, throttle, gimbal angle and flame. Each one can fail.
- **The whole flight:** standard atmosphere, Max-Q, hot staging, boostback, entry and landing burn, orbit insertion. The booster lands on a drone ship, returns to the landing zone or is caught by the tower.
- **A flight computer** that plans the trajectory for your payload, orbit and recovery before launch, and says when a mission cannot work.
- **Pictures and sound:** atmospheric scattering, clouds, exhaust that expands in thin air, sound that arrives late over distance. The render resolution adapts to hold 30 frames per second on weaker computers.

## How to play

1. **Rocket:** choose vehicle and version.
2. **Engines:** click an engine to inspect it. A static fire finds the weak ones, so you can replace them.
3. **Mission:** choose recovery, payload, orbit, time of day and weather.
4. **Launch:** get a GO from every station, then count down.

| Key | Action |
| :---: | :--- |
| `Space` | launch, fast forward |
| `C` | next camera |
| `B` / `U` | follow booster / upper stage |
| `W` `S` `A` `D` | manual landing |
| `T` / `F` / `M` | trajectory lines, full screen, mute |

## Source code

`index.html` is assembled from the modules in `src3d/js`:

```bash
node src3d/build.mjs
```

| Module | Content |
| :--- | :--- |
| `00-core`, `00-a-i18n` | helpers, physical constants, language |
| `01-render`, `02-textures`, `03-world` | renderer, procedural textures, sky, ground, launch sites |
| `04-engines`, `05-vehicles` | engine data and flames, rocket geometry and masses |
| `06-physics` | atmosphere, orbit, guidance, landing |
| `07-fx`, `08-audio` | particles, spatial sound |
| `09-ui`, `10-main` | panels, telemetry display, cameras, main loop |

Three.js is loaded from a CDN, so the first start needs a network connection. `classic.html` is the older 2D version in Vietnamese.

Vehicle data comes from public SpaceX and Wikipedia pages. Built with AI assistance (Claude Code). A hobby project, not affiliated with SpaceX.

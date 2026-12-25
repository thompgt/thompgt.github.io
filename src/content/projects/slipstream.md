---
title: Slipstream
summary: A Formula 1 simulator that runs in the browser. You drive a 2026 Ferrari around Marina Bay at night from inside the helmet, on a vehicle model written from scratch in TypeScript and rendered with Three.js.
tags: [Claude Code, Spec-Driven Development, Agent Skills, TypeScript, Three.js, Physics Simulation, Vitest]
order: 11
repo: https://github.com/thompgt/slipstream
demo: https://thompgt.github.io/slipstream/
cover: /images/projects/slipstream-cockpit.jpg
highlights:
  - '**Hand-written vehicle model:** four tyres that each have their own load, slip and surface, an eight-speed gearbox, a hybrid battery that runs flat if you let it, and wings that open on the straights, all in plain **TypeScript** with no physics engine.'
  - '**Checked against the real car:** a scripted driver laps the circuit headlessly and has to land within **3% of the 2026 pole time** of 1:31.373 with traction control and ABS on, so a physics change that breaks the car fails the test suite.'
  - '**Fixed-timestep simulation:** physics advances only in **60 Hz** steps, separate from rendering, which interpolates between the last two states. The car behaves the same on a 60 Hz laptop and a 144 Hz monitor, and the whole simulation runs in **Node** under test.'
  - '**Surveyed circuit:** the 4.927 km, 19-corner Marina Bay layout is built from a real centreline, with a pit lane traced from **OpenStreetMap**. One sample table feeds the road you see, the walls you hit, the grip under each tyre and the lap timing.'
  - '**Damage that changes the handling:** hitting a wall costs aerodynamic performance. Lose the front wing and the car understeers; lose the rear and it is faster in a straight line but much harder to hold in a corner.'
  - '**Spec-driven with Claude Code:** a product requirements document sets measurable targets and phases, architecture and stack documents record the decisions, and a **CLAUDE.md** holds the working rules. **ESLint** enforces the module boundaries, so physics can never depend on the renderer.'
screenshots:
  - src: /images/projects/slipstream-cockpit.jpg
    alt: View from inside the driver's helmet in Slipstream, with the halo, gloves and a steering wheel dash showing 115 km/h in second gear on the floodlit Marina Bay straight
    caption: The helmet view, with a live dash on the steering wheel for speed, gear, revs and battery.
  - src: /images/projects/slipstream-chase.jpg
    alt: Chase camera view of the red and white car at 163 km/h between a grandstand and lit city buildings at night
    caption: The chase camera on the start straight at Marina Bay.
stack:
  - { name: TypeScript, color: '#3178C6', logo: typescript }
  - { name: Three.js, color: '#000000', logo: threedotjs }
  - { name: WebGL, color: '#990000', logo: webgl }
  - { name: Vite, color: '#646CFF', logo: vite }
  - { name: Vitest, color: '#6E9F18', logo: vitest }
  - { name: ESLint, color: '#4B32C3', logo: eslint }
  - { name: Claude Code, color: '#D97757', logo: claude }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
stackLayers:
  - { layer: Simulation, tools: 'Fixed 60 Hz loop and a pure TypeScript vehicle model: tyres, suspension, gearbox, hybrid system, collisions and damage' }
  - { layer: Circuit, tools: 'Surveyed Marina Bay centreline and OpenStreetMap outlines, sampled once for road, walls, grip and laps' }
  - { layer: Rendering, tools: 'Three.js on WebGL with helmet, chase, T-cam and halo cameras' }
  - { layer: Input, tools: 'Keyboard and gamepad, manual or automatic gears, switchable traction control and ABS' }
  - { layer: Testing, tools: 'Vitest for physics, track and lap logic, plus a scripted lap measured against the real pole time' }
  - { layer: Workflow, tools: 'Claude Code working from a PRD, plan, architecture and stack documents, and CLAUDE.md conventions' }
  - { layer: Delivery, tools: 'Vite static build hosted on GitHub Pages, with GitHub Actions running lint and tests on every pull request' }
---

Slipstream is a Formula 1 simulator you can play from a link, with nothing to install. It focuses on one car and one circuit: Charles Leclerc's 2026 Ferrari at Marina Bay, at night, seen from behind the visor. The handling comes from a vehicle model I built from scratch with Claude Code, working from written specs and checking the result against real lap times. The driving is in place, with timed laps, energy deployment and crash damage; sound, tyre wear and other cars are still to come. It is an unofficial fan project, not affiliated with Formula 1, Ferrari or Charles Leclerc.

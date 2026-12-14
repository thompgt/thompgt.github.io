---
title: Wolf3D Arcade
summary: A Wolfenstein 3D-style first-person shooter vibe coded in C++ from scratch, with a software raycaster, enemy AI, and every texture and sprite generated in code.
tags: [C++, Raycasting, Win32, Claude Code]
order: 5
repo: https://github.com/thompgt/wolf3d-arcade
cover: /images/projects/wolf3d-cover.png
highlights:
  - Renders the 3D view with a **DDA** raycaster written from scratch in **C++17**, one ray per screen column, with perpendicular-distance correction so walls stay flat, a per-column depth buffer, and billboard sprites clipped against it so a guard can stand half-hidden in a doorway.
  - Generates every wall texture, enemy frame, weapon and font glyph in code at startup (seeded value noise, parametric guard poses, an 8x8 bitmap font), so the repo ships no copyrighted art and no asset files at all.
  - Runs the game on a fixed 60Hz timestep separate from rendering, with enemy AI as a state machine (stand, patrol, chase, shoot) using view cones, line-of-sight rays, noise from gunfire, and four weapons tuned from data tables.
  - Builds with **CMake** (plus Make and a batch script) on raw **Win32** and GDI, with a headless self-test of 183 checks over doors, AI, hitscans, the HUD and the renderer, run by **GitHub Actions** on every push.
screenshots:
  - src: https://raw.githubusercontent.com/thompgt/wolf3d-arcade/main/docs/hud.png
    alt: In-game view down a brick corridor with the pistol raised and the green status bar showing floor, score, lives, face, health and ammo
    caption: Level 1 in play, with the status bar along the bottom.
  - src: https://raw.githubusercontent.com/thompgt/wolf3d-arcade/main/docs/phase3.png
    alt: A steel door set into a recess in a brick wall, rendered by the raycaster
    caption: A doorway in level 1. Doors are drawn at the cell midline, which opens the recess around them.
  - src: https://raw.githubusercontent.com/thompgt/wolf3d-arcade/main/docs/weapons.png
    alt: The four weapon view models, knife, pistol, machine gun and chaingun, held by the same gloved hand
    caption: The four weapons, all generated in code.
stack:
  - { name: Claude Code, color: '#D97757', logo: claude }
  - { name: C++17, color: '#00599C', logo: cplusplus }
  - { name: CMake, color: '#064F8C', logo: cmake }
  - { name: GitHub Actions, color: '#2088FF', logo: githubactions }
---

Wolf3D Arcade started as an attempt to vibe code a game with Claude Code while building games with AI was going viral. The goal was a playable Wolfenstein 3D-style shooter with no game engine, no libraries, and no asset files: every pixel is computed by code in the repo and written into a plain 320x200 buffer. Level 1 plays from start to finish, with doors, locked doors, secret pushwalls, pickups, guards and SS to fight with four weapons, and a tally screen at the exit.

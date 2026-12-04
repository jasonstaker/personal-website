---
# Draft copy, sourced from info-doc entries/physics-engine-2d.md. Claim IDs live in docs/claims-map.md.
# No tests are recorded, so no Testing section. The demo video was converted from the repo GIF (30 fps),
# trimmed to 3.3-32.7 s (help overlay shows outside that); full recorded window including the in-app FPS/entities readout, minus the last 2 pixel rows (a white capture line); scaled to 1080x602.
title: 2D Physics Engine
summary: A real-time C++17 rigid-body engine with quadtree collision detection that handles about 1,000 entities at 60 FPS.
status: done
updated: 2025-06-30
started: "2025-05"
order: 50
repo: https://github.com/jasonstaker/2d-physics-demo
media:
  type: video
  src: /projects/2d-physics-demo.mp4
  poster: ../../assets/work/physics-poster.png
  alt: The 2D physics engine running about 1,000 circular bodies with the quadtree overlay.
visual: video
stack: [C++17, SFML]
---

## Overview

A real-time C++17 2D rigid-body engine for circular bodies with mass, gravity, friction and elastic collisions, rendered with SFML.

## How it's built

- Quadtree broad-phase collision detection, with a toggleable quadtree overlay.
- Gravity, friction and spawn rates load from JSON at runtime.
- On-screen readouts for FPS, entity count and keybindings. Keys for pause, slow motion, clearing and spawning.
- Handles about 1,000 entities at 60 FPS.

## Status

Done.

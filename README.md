# Vantara Arena

Concept ticketing website for an arena (formerly "Halden Arena"): pick your seats in a 3D walk-through.

This copy matches the live page at https://halden.ascentastudio.com line for line: the same HTML, the same scripts, and every image, video and font the page loads, under the same paths (`esc/`, `fuentes/`, `butacas.json`).

## Run it

```
npm start
```

Then open http://localhost:3001 (set `PORT` to change it). The server has no dependencies and supports the range requests the videos use.

## Notes

- Desktop assets only (`esc/`). The live site serves a separate `mov/` set to phones, which is not included, so phone layouts will not load their media.
- About 450 MB of assets are committed.

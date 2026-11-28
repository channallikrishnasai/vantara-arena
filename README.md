# Vantara Arena

A ticketing website concept for a basketball arena. Fly from the tunnel into the bowl, pick a section, then pick a seat and look around from it in 360°.

## Features

- **Scroll-driven fly-in** from the tunnel into the arena, with pre-rendered video.
- **Section view:** hover a section to see its name, price and free seats; click to fly in.
- **Seat view:** click a free seat to sit in it and drag to look around.
- **Live summary:** section name, row, seat and price, with a "Get this seat" action (demo only).
- **Prices in rupees (₹).**

## Run it

Requires Node.js 18 or newer. No dependencies to install.

```
npm start
```

Then open http://localhost:3001. Set `PORT` to use another port.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: markup, styles and script. |
| `esc/` | Desktop media: intro frames, section images, fly-in and return videos, seat videos. |
| `pano/` | 360° seat panoramas. |
| `fuentes/` | Fonts. |
| `butacas.json` | Seat map and prices. |
| `server.js` | Small static server with range-request support for video. |

## Notes

- Phone-sized media (the live site's `mov/` folder) is not included, so phone layouts will miss some pictures and video.
- The stadium signage and scoreboard in the images are baked into the pictures. They still show the original text until the images are re-rendered.
- Checkout is not implemented. The page is a concept.
- The repository is about 1.3 GB because the media is included in full.

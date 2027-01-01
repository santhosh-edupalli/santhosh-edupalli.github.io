# Portfolio

Twenty-one interactive websites on one domain. The home page is `/`, and each site has its own address: `/noon/`, `/geode/`, `/orbit/` and so on.
`/?site=noon` also works and goes to `/noon/`.

It is plain files. There is no server, database or build step to run on the host.

## Look at it here

    python3 -m http.server 8770

Then open http://localhost:8770

## Put it online

It is live at https://santhosh-edupalli.github.io/ (GitHub Pages, from the `main` branch of `santhosh-edupalli.github.io`).
Any other host works too, as long as this folder is the root of the domain.
Fenwake and Tarnhold are built for `/fenwake/` and `/tarnhold/`, so they will not work under a longer address such as `name.github.io/portfolio/`.

## Change it

- `sites.json`: names, descriptions, colours, groups and order.
- To add a site, put its files in a folder here, add it to `sites.json`, and save a 1280 x 800 picture as `home/shots/<folder>.webp`.
- Then run `node tools/build.mjs`. It rewrites `index.html` and puts the "All sites" tab (`nav.js`) on every page.

Noon, Lull, Aphelion, Overshoot, Mordant, Fenwake and Tarnhold are finished builds. Their source projects are not in this repository.

Some sites load typefaces from Google Fonts, and Neon Harbor and Sunlit Atrium load three.js from a public CDN.

# Personal site

Astro site with four sections: About, Experience, Projects, Content & Film.

## Edit your content

Almost everything lives in `src/data/site.ts`. Search for `TODO` to find the placeholders.

- **Photo:** add `public/me.jpg`, then swap the placeholder in `src/components/About.astro`.
- **Resume:** add `public/resume.pdf`.
- **Project screenshots:** add images to `public/projects/` and set `image: '/projects/name.png'`.
- **Videos:** upload to YouTube, then paste each video ID into `films` in `site.ts`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Deploy (Cloudflare Workers)

The site is hosted as a Cloudflare Worker connected to this GitHub repo. Every push to `main`
rebuilds and redeploys it. Settings live in `wrangler.jsonc`: the Worker name, the build command,
the built files folder (`dist`), and `workers_dev: true`, which keeps the `*.workers.dev` address on.

To use a custom domain, add it in the Worker's **Settings → Domains & Routes**, then update `site`
in `astro.config.mjs`.

### Deploy from your laptop instead

`npm run build && npm run deploy` uses Wrangler, which needs Node 22.19 or newer (`node -v`).

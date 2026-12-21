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

## Deploy to Cloudflare Pages (recommended: through GitHub)

1. Push this folder to a new GitHub repo.
2. In the Cloudflare dashboard: Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset: **Astro**. Build command `npm run build`, output directory `dist`.
4. Deploy. Every push to `main` redeploys automatically.
5. Add your custom domain under the project's **Custom domains** tab, then update `site` in
   `astro.config.mjs`.

### Deploy from your laptop instead

`npm run deploy` uses Wrangler, which needs Node 22.19 or newer (`node -v` to check).

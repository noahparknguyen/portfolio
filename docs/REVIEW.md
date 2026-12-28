# Review

The checks to run before a deployment. Fix anything broken first; anything left for later gets written down.

## The code

- [ ] **Build:** `pnpm build` runs `astro check` and builds with no errors.
- [ ] **Docs:** the README and every file in `docs/` match the site.
- [ ] **Credits:** every font, icon, logo, image, and inspiration is on the colophon.

## The site

Run `pnpm preview`, which serves the built site. Stop the dev server before building, since a build breaks its fonts.

- [ ] **Pages:** every page loads with its fonts and images, and an unknown address returns the 404 page with that address on it.
- [ ] **Widgets:** the clock, weather, song, and game load.
- [ ] **Keyboard:** the skip link works, and everything can be reached with a visible focus.
- [ ] **Phone:** every page works on a narrow screen, with nothing scrolling sideways.

## Deploy

- [ ] **Live:** push to `main`, and [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) builds and deploys the site. Check that the build finished and the live site loads. If it's broken, `pnpm exec wrangler rollback` restores the version before it.
- [ ] **Profiles:** if the change is worth mentioning, every place in [UPDATING.md](UPDATING.md) is updated.

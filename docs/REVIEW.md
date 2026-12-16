# Review

The checks to run before a deployment.

A large deployment adds or changes a page, a component, or a widget, and needs all four stages. A small one, such as new wording, needs stages 2 and 4.

List the findings before fixing any of them, in this order:

1. **Broken:** something does not work, is inaccessible, or is unsafe.
2. **Weak:** it works, but could fail or confuse someone.
3. **Polish:** everything else.

Fix every finding before deploying, polish included. One that cannot be fixed is written down with the reason.

## 1. Read the code and docs

- [ ] **Code:** no logic errors, and no input left unhandled.
- [ ] **Clean-up:** no unused code, files, or images, no repeated code, and no unneeded comments. Formatting is each tool's default.
- [ ] **Consistency:** the same thing has the same name, markup, spacing, and colour on every page.
- [ ] **Docs:** the README and every file in `docs/` match the site.
- [ ] **Writing:** Canadian spelling, and the site's casual voice.
- [ ] **Credits:** every font, icon, logo, image, and inspiration is on the colophon.
- [ ] **Private information:** no secrets, and no personal details beyond the contact details already on the site, in the files or in the commits to be pushed.

## 2. Run the automated checks

- [ ] **Types:** `pnpm astro check` reports nothing.
- [ ] **Dependencies:** `pnpm audit` reports nothing that the site uses. The `css-what` warnings come from `svgo`, which Astro only runs when SVG optimization is turned on. The site does not turn it on.
- [ ] **HTML:** every built page passes the [Nu HTML Checker](https://validator.w3.org/nu/). Pages from the dev server include local file paths.
- [ ] **Links:** every link and anchor leads somewhere, including those on the colophon.

## 3. Use the site

- [ ] **Sizes:** every page works at 320, 375, 768, 1024, 1280, and 1920 pixels wide, with nothing overlapping and nothing scrolling sideways.
- [ ] **Layout shift:** nothing moves as a page loads, including the widgets as their data arrives.
- [ ] **States:** the song and game widgets with data, and with their fallback when Spotify or Steam fails. The weather widget when Open-Meteo fails. Every page with scripting turned off.
- [ ] **Keyboard:** a skip link leads past the header, and everything can be reached and used, in a sensible order, with a visible focus.
- [ ] **Screen readers:** headings, landmarks, labels, and link names make sense on their own.
- [ ] **Vision:** contrast, 400% zoom, and forced colours.
- [ ] **Motion:** with reduced motion turned on, nothing moves on its own, the ball pit and animated images included. There is no button to pause the motion, which fails [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). This is on purpose: the moving badges and titles give this personal site the fun of old-school websites.
- [ ] **Touch:** targets are [at least 24 by 24 pixels](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), or spaced apart.
- [ ] **Browsers:** Firefox, Edge, and a phone.

The W3C's [easy checks](https://www.w3.org/WAI/test-evaluate/easy-checks/) explain the accessibility checks.

## 4. Deploy

Test the built site, with `pnpm build` and `pnpm preview`. Stop the dev server first, since a build breaks its fonts.

- [ ] **Pages:** every page loads, with its fonts and images.
- [ ] **Not found:** an unknown address and `/exports/full-resume` return the 404 page, with a 404 status.
- [ ] **Widgets:** the clock, weather, song, and game load.
- [ ] **Headers:** the security headers are sent, and the browser console shows no errors.
- [ ] **Speed:** page sizes and response times have not jumped.
- [ ] **Sharing:** each page has the right title, description, canonical link, and share image.
- [ ] **Git:** everything is committed.

Then push to `main`. [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) builds the site and deploys it. Check the live site:

- [ ] **Build:** the build finished in the Cloudflare dashboard.
- [ ] **Pages:** the same checks as above, on the live address.
- [ ] **Headers:** the [HTTP Observatory](https://developer.mozilla.org/en-US/observatory) grades the site A+.
- [ ] **Console:** no errors.
- [ ] **Profiles:** if the change is worth mentioning, every place in [UPDATING.md](UPDATING.md) is updated.

If the live site is broken, `pnpm exec wrangler rollback` restores the version before it ([rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)).

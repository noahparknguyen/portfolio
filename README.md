# My personal website

Take a look at **[noahpn.dev](https://noahpn.dev)**.

![The home page, laid out like the start of a video game. My greeting is in a dialogue box beside my photo, above my stats, the clock and weather, a ball pit of tool logos, the last played song and game, and an intro.](.github/screenshot.png)

Thanks for checking out my site's source code. I tried to keep things as simple as possible, only adding new dependencies if absolutely necessary.

It's built with Astro and Tailwind CSS, and deployed on Cloudflare Workers.

I kept the JavaScript to a minimum. The only client-side scripts I wrote are the ball pit on the home page, which uses Matter.js for its physics, the clock and weather widget, and one line that puts the link you typed on the 404 page. Almost everything else is built ahead of time to stay lightweight, and the Spotify and Steam widgets are rendered on the server.

Feel free to look around and take inspiration. Just please don't copy the code or pages. Where's the fun in that? There's no licence, and I'm not taking contributions.

Anyway, thanks for stopping by.

— Noah

## Building

| Command        | Result                                             |
| -------------- | -------------------------------------------------- |
| `pnpm install` | Installs the dependencies.                         |
| `pnpm dev`     | Serves the site at `http://localhost:4321`.        |
| `pnpm build`   | Checks the types, then builds the site in `dist/`. |
| `pnpm preview` | Serves the built site.                             |

Building needs Node, at the version in `.node-version`, and pnpm. A push to `main` deploys the site through Cloudflare Workers Builds.

## Credits

Every font, icon, logo, image, and inspiration is credited on the [colophon](https://noahpn.dev/colophon/).

All animated images featured on this website remain the intellectual property of their respective copyright holders, including HAL Laboratory & Nintendo (_Kirby 64: The Crystal Shards_), Maddy Makes Games (_Celeste_), Edmund McMillen (_The Binding of Isaac_), and Team Cherry (_Hollow Knight: Silksong_, fan animation by [KTholeStudios](https://www.youtube.com/@KTholeStudios)). All media is used strictly for non-commercial tribute.

The screenshot above shows the cover art of the _Skeleton Boomerang_ soundtrack by +TEK (Skeleboom Project) and _Slay the Spire_ (Mega Crit), which belong to their owners.

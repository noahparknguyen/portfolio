# Updating

Where each kind of change appears, so that the site and every profile say the same thing.

## A project is finished

- **Projects page:** add it, with its two screenshots and something to put on its table, like `HexKeypad.astro`. Credit anything the screenshots show on the colophon.
- **Now page:** take it out of Building, and change the date.
- **Resume:** add it to the projects in `src/lib/resume.ts`, then [export the PDF](#exporting) again.
- **GitHub:** set the repository's description, website, topics, and social preview, and pin it.
- **LinkedIn:** add it to Projects.

## A project gains a feature

- **The project:** the features in its README, and its screenshots if they no longer match.
- **Projects page:** "What I made", and the screenshots.
- **Resume:** the project's bullets in `src/lib/resume.ts`, then [export the PDF](#exporting) again.
- **GitHub:** the repository's description, if the feature changes what the project is.
- **LinkedIn:** the project's description.

## An unfinished project changes direction

- **The project:** what its README says it is.
- **Now page:** its line under Building, and the date.
- **GitHub:** the repository's description and topics.
- **Projects page, resume, and LinkedIn:** its description, if it's already on them. If the resume changes, [export the PDF](#exporting) again.

## A tool is added or dropped

- **Uses page:** only tools used in more than one place. A tool that only one project uses stays off. On a wide screen, its section has to fill every row of the grid, or the gap shows up dark.
- **Terminal page:** if the tool runs in the terminal. Each tool is an entry in `src/pages/terminal.astro`. A new shortcut's keys need a colour in `colours`, and light up on the keyboard if they're written the same way in `src/components/Keyboard.astro`.
- **Home page:** the ball pit, if the tool is part of the current stack.
- **Resume:** if the tool is a skill to list, the full list in `src/lib/resume.ts`, which the PDF shows, and the resume page's short groups if it belongs there. Then [export the PDF](#exporting) again.
- **Colophon:** the logo's credit, if the tool's logo is shown.

## The terminal's look changes

- **Terminal page:** the welcome card, in `src/components/WelcomeCard.astro`, and "Customizations". A new theme also changes the `frappe` colours in `src/styles/global.css`, and the drink in `src/assets/frappe.svg`.
- **Style page:** the font sample, if the font changes.
- **Colophon:** the font's name in the intro, and the credits for the font, the theme, and the logo on the card.

## A page is added

- **Explore page:** its stop on the map, in `src/pages/explore.astro`, since the header doesn't link to every page.
- **Colophon:** a credit for everything on it that isn't mine, inspirations included.

## What I'm doing changes

- **Now page:** the item, and the date.

## Work, education, or contact details change

- **Resume:** `src/lib/resume.ts`, which also gives the footer its contact links and the home page its location. Then [export the PDF](#exporting) again.
- **Home page:** the other stats.
- **GitHub:** the bio, location, and website.
- **LinkedIn:** the headline, the About section, and the matching entry.

## The title changes

The title, "Software Developer", is set in `src/lib/resume.ts` for the resume page, the PDF, and the GitHub profile banner. The GitHub bio and the LinkedIn headline repeat it, and the home page's stats use "Software / Web Developer". Change every one of them together, then [export](#exporting) the PDF and the banner again.

## Exporting

The pages in `src/exports` make the PDF and the images. Only `pnpm dev` serves them, so the built site doesn't have them.

- **Resume PDF:** open `/exports/full-resume` in Firefox and print it to PDF, on letter paper, with headers and footers off. Save it over `public/noah-park-nguyen-resume.pdf`. It has to fit on one page.
- **Share images:** `/exports/share-images` holds the share image, `public/og.png`, at 1200×630, and the GitHub preview, `.github/social-preview.png`, at 1280×640. Screenshot each at its exact size. The GitHub preview is uploaded by hand, in the repository's settings under "Social preview".
- **GitHub profile banner:** `/exports/banner` is drawn at twice its size. Screenshot it at 1692×400, and save it over `banner.png` in the profile repository.
- **README screenshot:** `.github/screenshot.png` is the home page at 1280 pixels wide, without the footer. Retake it when the home page's look changes, then update its description and the cover art's credit in the README.
- **Icons:** `src/assets/mark.svg` is the browser tab's icon. `public/favicon.ico`, at 32×32, and `public/apple-touch-icon.png`, at 180×180 on white, are drawn from it. When it changes, make both again, then the share images and the banner.

// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// The pages in src/exports are for making the PDF and images by hand. They're
// only served by the dev server, so the built site doesn't have them.
/** @type {import("astro").AstroIntegration} */
const exportPages = {
    name: "export-pages",
    hooks: {
        "astro:config:setup": ({ command, injectRoute }) => {
            if (command !== "dev") return;
            for (const page of ["full-resume", "share-images", "banner"]) {
                injectRoute({
                    pattern: `/exports/${page}`,
                    entrypoint: new URL(
                        `./src/exports/${page}.astro`,
                        import.meta.url,
                    ),
                });
            }
        },
    },
};

const secret = envField.string({
    context: "server",
    access: "secret",
    optional: true,
});

// https://astro.build/config
export default defineConfig({
    site: "https://noahpn.dev",
    adapter: cloudflare({ imageService: "compile" }),
    integrations: [sitemap(), exportPages],
    session: false,
    // Astro writes this policy into each page, with hashes for its own scripts
    // and styles. frame-ancestors only works as a header, so it's in public/_headers.
    security: {
        csp: {
            directives: [
                "default-src 'none'",
                "img-src 'self' https://i.scdn.co https://shared.akamai.steamstatic.com",
                "font-src 'self'",
                "connect-src 'self' https://api.open-meteo.com",
                "base-uri 'none'",
                "form-action 'none'",
            ],
            styleDirective: {
                resources: [
                    { resource: "'self'", kind: "element" },
                    // For the style attributes, such as each page's colour.
                    { resource: "'unsafe-inline'", kind: "attribute" },
                ],
            },
        },
    },
    // The site has no Markdown code blocks, and Shiki's inline styles would break the policy.
    markdown: { syntaxHighlight: false },
    env: {
        schema: {
            SPOTIFY_CLIENT_ID: secret,
            SPOTIFY_CLIENT_SECRET: secret,
            SPOTIFY_REFRESH_TOKEN: secret,
            STEAM_API_KEY: secret,
            STEAM_ID: secret,
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
    fonts: [
        {
            name: "Shantell Sans",
            cssVariable: "--font-shantell-sans",
            provider: fontProviders.google(),
            weights: ["300 800"],
            styles: ["normal"],
            subsets: ["latin"],
            display: "optional",
            fallbacks: ["sans-serif"],
        },
        {
            name: "Nunito",
            cssVariable: "--font-nunito",
            provider: fontProviders.google(),
            weights: ["200 1000"],
            styles: ["normal"],
            subsets: ["latin"],
            display: "optional",
            fallbacks: ["sans-serif"],
        },
        {
            name: "Silkscreen",
            cssVariable: "--font-silkscreen",
            provider: fontProviders.google(),
            weights: [400],
            styles: ["normal"],
            subsets: ["latin"],
            display: "optional",
            fallbacks: ["monospace"],
        },
    ],
});

// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const secret = envField.string({
    context: "server",
    access: "secret",
    optional: true,
});

// https://astro.build/config
export default defineConfig({
    site: "https://noahpn.dev",
    adapter: cloudflare({ imageService: "compile" }),
    integrations: [sitemap()],
    session: false,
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

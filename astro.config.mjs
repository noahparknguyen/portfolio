// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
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
            fallbacks: ["sans-serif"],
        },
        {
            name: "Nunito",
            cssVariable: "--font-nunito",
            provider: fontProviders.google(),
            weights: ["200 1000"],
            styles: ["normal", "italic"],
            subsets: ["latin"],
            fallbacks: ["sans-serif"],
        },
        {
            name: "Silkscreen",
            cssVariable: "--font-silkscreen",
            provider: fontProviders.google(),
            weights: [400],
            styles: ["normal"],
            subsets: ["latin"],
            fallbacks: ["monospace"],
        },
    ],
});

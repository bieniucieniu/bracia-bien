import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

// Fully static site: `astro build` writes plain files to dist/, which
// wrangler serves as Workers Static Assets (see wrangler.jsonc).
export default defineConfig({
	output: "static",
	trailingSlash: "never",
	build: { format: "file" },
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Roboto Slab",
			cssVariable: "--font-roboto-slab",
			weights: [300, 400, 500, 700],
			subsets: ["latin", "latin-ext"],
			fallbacks: ["serif"],
		},
		{
			provider: fontProviders.google(),
			name: "Playfair Display",
			cssVariable: "--font-playfair",
			weights: [400, 500, 700],
			subsets: ["latin", "latin-ext"],
			fallbacks: ["serif"],
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
	devToolbar: { enabled: false },
});

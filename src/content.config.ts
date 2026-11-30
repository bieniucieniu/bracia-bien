/**
 * All site content lives in src/content/ (YAML + Markdown) and is checked
 * against these schemas at build time. Edit the files, commit, redeploy.
 */
import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const company = defineCollection({
	loader: file("src/content/company.yaml"),
	schema: z.object({
		name: z.string(),
		address: z.string(),
		mapsUrl: z.url(),
		phone: z.string(),
		email: z.email(),
		nip: z.string(),
		regon: z.string(),
		krs: z.string(),
		instagram: z.url().optional(),
		facebook: z.url().optional(),
	}),
});

const slides = defineCollection({
	loader: file("src/content/slides.yaml"),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			text: z.string().optional(),
			image: image(),
		}),
});

const brands = defineCollection({
	loader: file("src/content/brands.yaml"),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			logo: image().optional(),
		}),
});

const shops = defineCollection({
	loader: file("src/content/shops.yaml"),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			address: z.string(),
			mapsUrl: z.url().optional(),
			note: z.string().optional(),
			photo: image().optional(),
		}),
});

const documents = defineCollection({
	loader: file("src/content/documents.yaml"),
	schema: z.object({
		title: z.string(),
		file: z.string().startsWith("/"),
	}),
});

const categories = defineCollection({
	loader: file("src/content/categories.yaml"),
	schema: z.object({ label: z.string() }),
});

const pages = defineCollection({
	loader: glob({ pattern: "*.md", base: "src/content" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			image: image().optional(),
		}),
});

export const collections = { company, slides, brands, shops, documents, categories, pages };
